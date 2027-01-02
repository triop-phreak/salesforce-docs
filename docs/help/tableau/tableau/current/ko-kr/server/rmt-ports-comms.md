---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bf998d3e725d7f4cf27b20eb862ff01163ea3342103e7640e18555d97a4e38f9
title: Tableau Resource Monitoring Tool 통신 포트
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/rmt-ports-comms.md
canonical_url: https://help.tableau.com/current/server/ko-kr/rmt-ports-comms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 98e2bc9becef5cda8db3f49c9227d4298949ba1419f1060b976782fddfcc2add
description: Reference for the communication ports used by the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Resource Monitoring Tool 통신 포트

이 문서에는 Tableau Resource Monitoring Tool가 사용하는 통신 포트, 기본 포트 구성 및 네트워크 요구 사항에 따라 기본적으로 설정된 포트와 다른 포트를 사용해야 하는 경우 이러한 포트를 변경하는 방법이 나와 있습니다.

## RMT 서버

다음을 사용하여 포트 정보를 변경하거나 업데이트할 수 있습니다.

- [rmtadmin master-setup](https://help.tableau.com/current/server/ko-kr/rmt-admin-cmdline.htm#rmtadmin_master_setup) 명령
- 웹 인터페이스: RMT 서버가 설치된 컴퓨터에서 다음 위치로 이동: `http://localhost/setup/server`

### RMT 서버 통신

사용되는 포트: 9001, 443 및 80

- 초기 설치의 기본값은 포트 9001이지만 초기 구성 후에는 기본값이 80으로 변경됩니다.
- 초기 설치 시 SSL 자체 서명 인증서는 포트 443용입니다. RMT 서버는 기본적으로 포트 80에서 수신 대기하고 SSL의 경우 트래픽을 443으로 전달하려고 합니다. 모든 사용자 지정 인증서도 포트 443용입니다.
    - 인증서는 사용자가 RMT 서버로 트래픽을 보내는 동안과 웹 인터페이스를 사용하여 에이전트를 등록할 때 사용됩니다.
    - 일반적으로 포트 443을 변경하지 않는 것이 좋습니다. 그러나 환경 제한으로 인해 포트를 변경해야 하는 경우 RMT 서버에 연결할 때 포트 번호를 명시적으로 나열해야 합니다. 웹 인터페이스를 사용하여 에이전트를 등록하는 경우 RMT 서버에 연결할 포트 번호를 명시적으로 지정해야 합니다.
- 포트 80은 SSL이 아닌 트래픽에 사용되며 초기 설치 도중이나 설치 후에 변경할 수 있습니다.
- RMT 서버는 REST API 호출을 위해 Tableau Server 게이트웨이에 직접 연결합니다.
- PostgreSQL 정보가 제공된 경우 RMT 서버는 Tableau Server 리포지토리에 직접 연결하여 정보를 쿼리합니다(선택 사항). RMT 서버와 Tableau Server 리포지토리 간의 SSL 구성에 대한 자세한 내용은 [설치 전 검사 목록 - Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/ko-kr/rmt-install-checklist.htm)를 참조하십시오.

### RabbitMQ

RabbitMQ는 에이전트와 RMT 서버 간의 정보를 중개하는 데 사용되는 구성 요소(메시지 큐)입니다.

사용되는 포트: 5671, 5672

- RabbitMQ가 설치되고 포트 5671(TLS), 5672(TLS 이외)를 수신 대기합니다.
- RabbitMQ에 대한 TLS 통신은 기본적으로 사용하도록 설정됩니다.

### PostgreSQL 데이터베이스

사용되는 포트: 5555

- PostgreSQL 데이터베이스가 설치되고 포트 5555를 수신 대기합니다. 이 포트는 변경할 수 없습니다.
- PostgreSQL에는 Resource Monitoring Tool에서 사용하는 `admin` 사용자가 있습니다. `readonly` 사용자는 Resource Monitoring Tool 웹 인터페이스에서 다운로드한 .tds 파일의 Resource Monitoring Tool PostgreSQL 데이터베이스에 연결하는 데 사용됩니다. .tds 파일 다운로드에 대한 자세한 내용은 [Tableau 데이터 원본 파일을 사용한 모니터링 데이터 탐색](https://help.tableau.com/current/server/ko-kr/rmt-tds-files.htm)을 참조하십시오.
- PostgreSQL에는 SCRAM-SHA-256 인증이 필요합니다. 자세한 내용은 [Tableau 데이터 원본 파일을 사용한 모니터링 데이터 탐색](https://help.tableau.com/current/server/ko-kr/rmt-tds-files.htm)을 참조하십시오.

## 에이전트

사용되는 포트: 9002, 443, 5672

- 설치 중에 에이전트 설치 프로그램은 포트 9002에서 수신 대기하는 등록에만 사용되는 웹 브라우저를 엽니다.
- 웹 인터페이스를 사용하여 에이전트 등록을 수행하는 경우 등록 프로세스는 포트 443을 사용합니다. 명령줄을 사용하여 등록을 수행하는 경우 등록 프로세스는 RabbitMQ로 전달되며 포트 5672를 사용합니다.
- 에이전트는 포트 5672에서 RabbitMQ를 통해 로그 파일 및 WMI 정보를 보냅니다.