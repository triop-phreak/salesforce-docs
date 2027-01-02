---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 267d2854bdcd00dc7b5cd784d238fb92a879f198a4136c502899a069a8f66e5b
title: Resource Monitoring Tool 업그레이드 FAQ
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/rmt-admin-upgrade-faqs.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/rmt-admin-upgrade-faqs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 89a9efbc8f3ead45faf553a4951bce0a53ea8a8ca04052640a72131e6ecb7cd5
description: Frequently asked questions about upgrading the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Resource Monitoring Tool 업그레이드 FAQ

업그레이드하는 동안 자주 묻는 질문에 대한 답변을 확인해보십시오.

## 루트/관리자 권한 없이 스크립트를 실행할 수 있습니까?

스크립트가 설치 프로그램을 통해 자동으로 실행되는 경우 설치 프로그램에 필요한 권한이 있습니다. 스크립트가 서비스 상태와 파일 사용 권한을 확인하고 RMT 서비스 계정으로 명령을 실행하므로, 수동으로 실행하려면 루트(Linux) 또는 관리자(Windows) 권한이 필요합니다.

## 데이터베이스 비밀번호를 모르는 경우 어떻게 해야 합니까?

PostgreSQL에 종속되는 모든 검사는 **WARN**으로 건너뜁니다. 스크립트는 여전히 다른 모든 검사를 실행합니다. 비밀번호에 대해서는 Tableau 지원 팀에 문의하십시오.

## tabrmtdb 데이터베이스 사용자의 비밀번호를 검색하는 방법은 무엇입니까?

RMT 서버 디렉터리로 이동하고 운영 체제에 적합한 명령을 실행하여 자격 증명을 검색할 수 있습니다.

**Windows의 경우**:

`.\rmtadmin get db:username db:password`

**Linux의 경우:**

`rmtadmin get db:username db:password`

## RMT를 사용하는 동안 업그레이드 전 검사를 실행할 수 있습니까?

예. 스크립트는 읽기 전용이며 프로덕션 시스템에서 언제든지 안전하게 실행할 수 있습니다.

## 업그레이드 후 검사에서 오류가 발견되면 어떻게 됩니까?

업그레이드 후 검사는 설치 프로그램을 절대 차단하지 않습니다. 오류는 보고서에 표시됩니다. '브로커에 연결할 수 없음' 등 일부 오류는 일시적이며 자체적으로 해결됩니다.

## 스크립트가 외부 PostgreSQL/RabbitMQ와 호환됩니까?

예. 업그레이드 후 스크립트는 외부 구성을 자동으로 감지하고 로컬 검사를 적절하게 건너뜁니다. 업그레이드 전 스크립트의 DB 검사는 내부 RMT 데이터베이스에 연결되므로, 어떤 경우든 `--db-password`가 필요합니다.

## RMT 서버와 Agent 컴퓨터 모두에서 스크립트를 실행할 수 있습니까?

예. RMT 서버에서 `--component master`를 사용하고 에이전트에서 `--component agent`를 사용합니다. 지정되지 않은 경우 스크립트가 자동으로 감지합니다.

## 보고서에서 InstallerContext는 무엇을 의미합니까?

Windows MSI 업그레이드 중에 업그레이드 전 검사가 자동으로 실행되면 `-InstallerContext` 옵션이 설정됩니다. 그러면 설치 프로그램이 이미 서비스를 중단했기 때문에 '중지됨/사용 안 함'을 보고할 수 있는 서비스 및 포트 검사가 **WARN**으로 완화되고, 고립된 프로세스 게이트(#38a)를 건너뛰어 설치 프로그램이 프로세스 수명 주기를 직접 관리할 수 있습니다. 스크립트를 수동으로 실행하는 경우 이러한 검사는 일반적인 심각도 수준을 적용합니다.