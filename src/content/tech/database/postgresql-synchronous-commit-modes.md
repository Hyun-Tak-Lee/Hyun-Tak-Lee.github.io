---
title: "PostgreSQL·TimescaleDB 동기 복제의 응답(ACK) 단계와 트레이드오프"
pubDate: 2026-12-02
kind: "Tech"
category: "Database"
sub_category: ["PostgreSQL", "TimescaleDB", "Replication"]
description: "PostgreSQL 및 TimescaleDB 동기 복제 환경에서 Standby의 WAL 처리 단계에 따른 응답(ACK) 기준(remote_write, on, remote_apply)과 내구성·지연 시간 트레이드오프"
tags: ["PostgreSQL", "TimescaleDB", "Replication", "WAL", "Synchronous Commit", "High Availability"]
tested: false
---

PostgreSQL 및 이를 기반으로 동작하는 TimescaleDB는 스트리밍 복제(Streaming Replication) 환경에서 `synchronous_commit` 설정을 통해 Primary 노드가 클라이언트에 커밋 성공을 반환하기 전, Standby 노드가 WAL(Write-Ahead Log)을 어느 단계까지 처리하고 응답(ACK)할지 제어할 수 있다.

## 1. `synchronous_commit` 단계별 동작 비교

동기 복제가 활성화된 상태에서 주요 설정값에 따른 Standby의 ACK 시점, 장애 시 데이터 유실 여부(RPO), 지연 시간 특성은 다음과 같다.

| 설정값 | Standby의 ACK 반환 시점 | Primary 단독 전원 차단 시 | 지연 시간 |
| :--- | :--- | :--- | :--- |
| **`remote_write`** | WAL을 수신해 OS 메모리 버퍼에 기록(`write`)한 직후 (디스크 `fsync` 대기 안 함) | 유실 없음 (`RPO = 0`) | 가장 빠름 (네트워크 RTT 수준) |
| **`on`** (기본값) | WAL을 로컬 디스크에 `fsync` 완료한 뒤 | 유실 없음 (`RPO = 0`) | `remote_write` 대비 로컬 NVMe 기준 수백 µs 추가 |
| **`remote_apply`** | WAL을 실제 DB 페이지에 적용(Replay) 완료한 뒤 | 유실 없음 (`RPO = 0`) | 가장 느림 |

### `remote_write`
- **동작 방식**: Standby가 WAL을 수신하여 OS 커널의 페이지 캐시(메모리 버퍼)에 기록(`write`)하자마자 디스크 플러시를 기다리지 않고 Primary에 ACK를 반환한다.
- **내구성 특성**: Standby 프로세스가 비정상 종료되거나 Primary 노드의 전원이 차단되더라도 Standby의 OS 메모리에 WAL이 남아 있으므로 **단일 노드 장애에서는 데이터 유실이 발생하지 않는다**. 단, Primary와 Standby 양쪽 노드의 전원이 동시에 차단되는 동시 정전 상황에서는 아직 디스크에 플러시되지 않은 WAL이 유실될 수 있다.

### `on` (기본값)
- **동작 방식**: Standby가 수신한 WAL을 로컬 디스크에 `fsync`하여 비휘발성 저장소에 영구 기록한 뒤 ACK를 반환한다.
- **내구성 특성**: 단일 노드 장애뿐만 아니라 양쪽 노드의 동시 정전 상황에서도 디스크에 기록된 WAL을 기준으로 복구가 가능하므로 가장 보수적인 내구성을 제공한다.

### `remote_apply`
- **동작 방식**: Standby가 WAL을 디스크에 기록하는 데서 그치지 않고, 실제 데이터베이스 페이지에 재적용(Replay)까지 완료한 뒤 ACK를 반환한다.
- **읽기 일관성 보장**: Primary에서 커밋이 완료된 직후 Standby(Read Replica)에서도 해당 변경 사항을 즉시 조회할 수 있다. 쓰기 직후 읽기(Read-your-writes) 일관성이 요구되는 읽기 부하 분산 환경에 적합하지만, WAL 적용 완료까지 대기해야 하므로 쓰기 지연 시간이 가장 길다.

## 2. 운영 환경 적용 시 고려사항

- **스토리지 성능과 체감 지연**: 로컬 NVMe SSD처럼 `fsync` 지연이 매우 짧은 스토리지를 사용하는 환경에서는 `remote_write`와 `on` 간의 실제 지연 시간 차이가 수백 µs 수준으로 미미할 수 있다. 반면 I/O 대역폭이 제한적이거나 원격 네트워크 스토리지를 사용하는 경우에는 `remote_write`의 성능 이점이 두드러진다.
- **Standby 역할에 따른 선택**: Standby를 고가용성 장애 조치(Failover) 대기 노드로만 활용한다면 `on` 또는 `remote_write`로 충분하다. 읽기 전용 쿼리를 Standby로 분산하면서 커밋 직후 즉각적인 조회 정합성이 필요한 경우에만 `remote_apply`를 선택한다.
- **클러스터 설정 예시**: Kubernetes 기반 PostgreSQL 오퍼레이터(예: CloudNativePG) 환경에서는 동기 복제 정책과 함께 `synchronous_commit` 파라미터를 명시하여 원하는 일관성·지연 시간 수준을 구성할 수 있다.

```yaml
spec:
  postgresql:
    synchronous:
      method: any
      number: 1
      dataDurability: preferred
    parameters:
      synchronous_commit: "remote_write" # 또는 기본값 "on", "remote_apply"
```
