---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 507d46e16d1e269cb88c8b8444380d8a0affdbb1d3a5d84af393917ff38e6225
title: Tableau Content Migration Tool 콘솔 실행기 사용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/cmt-deployment_console_runner.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/cmt-deployment_console_runner.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 71d48111132b42612f907125d4b010867e06b2656fae0e9f176be7c334562ec1
description: Reference for the Content Migration Tool tabcmt-runner.exe console runner for running migrations.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Content Migration Tool 콘솔 실행기 사용

Tableau Content Migration Tool의 설치 폴더에는 마이그레이션 실행을 위한 명령줄 유틸리티인 `tabcmt-runner.exe`가 있습니다. 기본 설치 폴더는 `%PROGRAMFILES%\Tableau\Tableau Content Migration Tool`입니다.

**참고:** `tabcmt-runner.exe` 유틸리티는 Content Migration Tool 그래픽 응용 프로그램을 구성할 때 사용되는 `tabcmt.cmd` 명령줄 유틸리티와 다릅니다. `tabcmt.cmd`에 대한 자세한 내용은 [Tableau Content Migration Tool 명령줄 인터페이스 사용](https://help.tableau.com/current/server-linux/ko-kr/cmt-command_line.htm)을 참조하십시오.

사용법:

- tabcmt-runner \[options\] <plan\_file.tcmx>
- tabcmt-runner license --remove
- tabcmt-runner license <새 라이선스 키>
- tabcmt-runner license <라이선스 파일 경로> \[--passphrase=<라이선스 파일 암호>\]
- tabcmt-runner encryption --reset
- tabcmt-runner encryption <new\_key>
- tabcmt-runner improvement \[on|off\]
- tabcmt-runner --help
- tabcmt-runner --version
- tabcmt-runner script-warning \[on|off\]

옵션:

- \--version
- \--help
- \--quiet
- \--info
- \--logfile=VALUE
- \--src-user=VALUE
- \--src-password=VALUE
- \--dest-user=VALUE
- \--dest-password=VALUE
- \--https=VALUE
- \--allow-scripts

## 계획 실행

마이그레이션 계획을 즉시 실행합니다.

tabcmt-runner \[options\] <plan file>

### 사용 가능한 옵션:

- `--logfile=<file name>`: 출력을 기록할 파일 이름을 설정합니다.
- `--https=<secure|legacy>`: HTTPS 모드를 설정합니다.
- `--quiet` : stdout 로깅을 사용하지 않습니다.
- `--src-user=<username>`: 원본 연결의 사용자 이름을 설정합니다.
- `--src-password=<password>`: 원본 연결의 비밀번호를 설정합니다.
- `--dest-user=<username>`: 대상 연결의 사용자 이름을 설정합니다.
- `--dest-password=<password>`: 대상 연결의 비밀번호를 설정합니다.

### 종료 코드:

- 0은 마이그레이션 성공을 나타냅니다.
- 1은 마이그레이션에 성공했지만 경고 메시지가 기록되었음을 나타냅니다.
- 2는 마이그레이션 실패를 나타냅니다. 구체적인 오류는 로그 출력에 포함됩니다.

## 계획 요약 표시

마이그레이션 계획의 요약을 표시한 후 종료합니다.

tabcmt-runner --info <plan file>

### help

명령줄 유틸리티에 대한 사용 정보를 표시합니다.

tabcmt-runner --help

### version

현재 응용 프로그램 버전 정보를 표시합니다.

tabcmt-runner --version

### encryption

암호화 키를 재설정하거나 새로 지정합니다. Content Migration Tool UI에서 이미 암호화 키를 지정한 경우에도 `tabcmt-runner` 유틸리티를 사용하기 전에 암호화 키를 지정해야 합니다.

tabcmt-runner encryption <new\_key> | --reset

### improvement

기본값: `on`

응용 프로그램을 통한 익명 사용량 정보의 수집을 사용하거나 사용하지 않도록 설정합니다. 이 정보는 완전히 익명이며 주기적으로 Tableau로 전송되어 Content Migration Tool를 개선하는 데 사용됩니다.

#### 예

개선 프로그램의 사용 여부를 표시합니다.

tabcmt-runner improvement

개선 프로그램을 사용하거나 사용하지 않도록 설정합니다.

tabcmt-runner improvement <on|off>

### license

2022년 7월부터 사용 중단되었습니다.

이 명령은 레거시 라이선스에만 적용할 수 있습니다. 현재 사용자의 레거시 응용 프로그램 라이선스를 관리합니다. 레거시 키를 사용하는 경우 `tabcmt-runner` 유틸리티를 사용하려면 Content Migration Tool UI에서 이미 라이선스를 활성화한 경우에도 이 명령을 사용하여 라이선스를 활성화해야 합니다.

#### 예

현재 라이선스 정보를 표시합니다.

tabcmt-runner license

일련 키 또는 오프라인 라이선스 키를 설정/활성화합니다.

tabcmt-runner license <key>

현재 라이선스를 제거/비활성화합니다.

tabcmt-runner license --remove

라이선스 파일 사용을 설정/활성화합니다.

tabcmt-runner license <file path> \[--passphrase=<password>\]

### script-warning

기본값: `on`

마이그레이션 스크립트가 포함된 마이그레이션 계획을 실행할 때 경고 메시지를 표시합니다.

**참고:** 이 명령을 실행하면 설정 페이지의 선택 항목이 업데이트됩니다. 자세한 내용은 [Tableau Content Migration Tool 설정](https://help.tableau.com/current/server-linux/ko-kr/cmt-settings.htm)을 참조하십시오.

#### 예

스크립트 경고가 설정되어 있는지, 아니면 해제되어 있는지를 표시합니다.

tabcmd-runner script-warning

스크립트 경고 설정 또는 해제

tabcmd-runner script-warning <on|off>

설정되어 있는 경우 마이그레이션 계획을 실행하려면 `--allow-scripts` 옵션을 포함해야 합니다.

tabcmd-runner --allow-scripts <plan file>

## 이 작업을 수행할 수 있는 사용자

콘솔 실행기는 사용하려면 다음이 모두 필요합니다.

- Content Migration Tool 컴퓨터에 대한 관리자 사용 권한
- Explorer 이상의 역할이 있는 Tableau 사이트 사용자 계정
- 원본 사이트에 대한 통합 문서 보기 및 다운로드/복사본 저장 사용 권한
- 대상 사이트에 대한 게시 권한

## 이 섹션의 다른 문서