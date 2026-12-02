# Hyun-Tak-Lee.github.io

기술 정리용 포트폴리오 웹사이트입니다.

## fnm 환경 설정 (cmd.exe)

### 1. fnm 설치

[fnm 공식 문서](https://github.com/Schniz/fnm#installation)를 참고하여 설치합니다.

### 2. cmd 자동 실행 스크립트 생성

```cmd
(echo @echo off & echo if not defined FNM_AUTORUN_GUARD ( & echo   set "FNM_AUTORUN_GUARD=AutorunGuard" & echo   FOR /f "tokens=*" %%%%z IN ('fnm env --use-on-cd'^) DO CALL %%%%z & echo ^)) > "%USERPROFILE%\fnm_init.cmd"
```

### 3. 레지스트리(AutoRun) 등록

```cmd
reg add "HKCU\Software\Microsoft\Command Processor" /v AutoRun /t REG_EXPAND_SZ /d "%USERPROFILE%\fnm_init.cmd" /f
```

## 실행 방법

`npm install` 후 `F1` → `Tasks: Run Task`에서 [.vscode/tasks.json](.vscode/tasks.json)에 정의된 태스크(`Dev Server`, `Build`)를 실행합니다.
