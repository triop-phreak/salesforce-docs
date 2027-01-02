---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b2beb77d046acc2edd8e042efac55e152636abe77100959285401fa9598e6c6d
title: Tableau Resource Monitoring Tool용 외부 메시지 큐 서비스(RabbitMQ)
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/rmt-external-messagequeue.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/rmt-external-messagequeue.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2387ecc480dee118ba37f36d1f316f266ea8ed1a447421b41198e73811af364c
description: Configure an external RabbitMQ message queue service for the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Resource Monitoring Tool용 외부 메시지 큐 서비스(RabbitMQ)

Tableau Resource Monitoring Tool는 RabbitMQ를 메시지 큐 서비스로 사용하여 에이전트에서 데이터를 수집하고 RMT 서버로 가져옵니다. 큐에서 이 정보가 처리되고 결국 RMT 리포지토리(PostgreSQL 데이터베이스)에 저장됩니다.

2022.3 릴리스 이전에는 RMT 서버와 함께 RabbitMQ 메시지 큐 서비스가 자동으로 설치되었으며 이 구성은 사용 가능한 유일한 구성이었습니다. RMT 버전 2022.3부터는 외부에서 호스팅되는 RabbitMQ 서비스를 사용하도록 RMT 서버를 다시 구성할 수 있습니다. 외부에서 호스팅되는 메시지 큐 서비스를 사용하도록 RMT 서버를 구성한 경우 이를 외부 메시지 큐 서비스라고 합니다.

버전 2022.3에 추가된 이 새로운 옵션을 사용하면 다음과 같은 방법으로 RMT 서버를 구성할 수 있습니다.

- **로컬에 설치된 메시지 큐 서비스를 계속 사용:** 즉, RMT 서버와 함께 동일한 컴퓨터에 자동으로 설치된 RabbitMQ가 RMT 서버의 메시지 서비스로 사용되며 이 구성은 더는 변경되지 않습니다.
- **외부 메시지 큐 서비스를 사용하도록 RMT 서버를 구성:** 즉, RMT에서 사용하는 RAbbitMQ가 RMT 서버 외부에서 호스팅됩니다. 현재 RabbitMQ의 호스팅 플랫폼은 AWS AMQ만 지원됩니다. 에이전트의 모든 메시지는 RabbitMQ를 통과하기 때문에 이를 외부에서 호스팅하면 RMT 서버가 설치된 컴퓨터에서 리소스를 확보하여 다른 작업에 활용할 수 있습니다.

외부 메시지 큐 서비스를 설정하고 관리하려면 AWS AMQ 플랫폼에 대해 잘 알고 있어야 합니다. [AWS 사이트에서 설명서](https://docs.aws.amazon.com/amazon-mq/latest/developer-guide/welcome.html)를 검토하는 것이 좋습니다. 또한 RMT에 대한 외부 메시지 큐 서비스를 구성하고 관리하는 방법도 알아야 합니다. 해당 정보는 이 항목의 아래 섹션에서 제공됩니다.

## Resource Monitoring Tool의 새 설치

이 섹션에 제공된 지침은 Resource Monitoring Tool를 새로 설치하는 경우에 적용됩니다. 기존 설치가 있고 로컬 RabbitMQ를 외부에서 호스팅되는 구성으로 이동하려면 이 항목에서 [Tableau Resource Monitoring Tool의 기존 설치](#Existing) 섹션을 참조하십시오.

다음 단계에 따라 Tableau Resource Monitoring Tool을 설치하고 외부 메시지 큐 서비스를 사용하도록 RMT 서버를 다시 구성하십시오.

1. **Rabbit MQ용 Amazon AMQ를 생성하여** 다음 권장 사항에 따라 외부 메시지 큐 서비스를 호스팅합니다.
    
    - 엔진 유형의 경우 RabbitMQ 엔진을 사용합니다. Rabbit MQ의 버전은 제품 호환성 섹션을 참조하십시오.
    - RabbitMQ를 로컬로 설치할 때 사용되는 것과 동일한 기본 버전을 사용합니다. 자세한 내용은 제품 호환성 표를 참조하십시오.
    - 단일 인스턴스 브로커를 사용합니다.
    - 인스턴스 사양: mq.m5.large, 2개의 vCPU/8GiB RAM
    - RabbitMQ 사용자 이름/비밀번호를 생성합니다.
    
    자세한 내용은 AWS 설명서 사이트에서 [Rabbit MQ용 Amazon MQ 작업](https://docs.aws.amazon.com/ko_kr/amazon-mq/latest/developer-guide/working-with-rabbitmq.html)을 참조하십시오.
2. AWS MQ 페이지에서 RabbitMQ 웹 콘솔 URL을 복사하고 RMT 서버의 웹 브라우저에 붙여 넣어 **RMT 서버에서 메시지 브로커로의 연결을 테스트**합니다. 브로커를 설정할 때 생성한 사용자 이름과 비밀번호로 로그인합니다.
3. 이 항목의 지침에 따라 **RMT 서버를 설치**하되 **환경 생성 단계는 건너뜁니다**. **환경 생성 작업은 외부 리포지토리를 사용하도록 RMT 서버를 구성한 후 나중에 수행합니다**.
4. 다음과 같이 rmtadmin setup을 실행하여 외부 Rabbit MQ 메시지 큐 서비스를 구성합니다.
    
    `rmtadmin master-setup --mq-config=external --mq-server=aws_amq_servername --mq-vhost='/' --mq-port=5671 --mq-username=aws_amq_username --mq-password='aws_amq_password' --mq-tls-certificate-host=aws_amq_servername`
5. 이제 환경을 생성하고 부트스트랩 파일을 다운로드합니다.
    
    - 다음 명령을 실행하여 환경을 생성합니다. `rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account>`
    - 부트스트랩 파일을 다운로드하여 에이전트를 등록합니다. `rmtadmin bootstrap-file --env=<myenvironment> --filename<The absolute or relative path including the file name>`
        
        이 단계는 [명령줄을 사용하여 RMT 서버 설치](https://help.tableau.com/current/server-linux/ko-kr/rmt-admin-master-install-cli.htm) 항목에 자세히 설명되어 있습니다.
6. [명령줄을 사용하여 에이전트 설치](https://help.tableau.com/current/server-linux/ko-kr/rmt-admin-agent-install-cli.htm) 항목의 지침에 따라 Tableau Server 노드에 에이전트를 다시 등록합니다.

## Tableau Resource Monitoring Tool의 기존 설치

이 릴리스에서 외부 메시징 서비스를 구성하려면 기본적으로 [위 섹션](#New)에서 설명한 단계를 사용하여 Tableau Resource Monitoring Tool를 새로 설치해야 합니다.

## 업그레이드 모범 사례

다음은 버전 2022.3 이상으로 업그레이드하고 동시에 외부 메시지 큐 서비스를 사용하여 마이그레이션하려는 경우에 따라야 하는 일반적인 단계입니다.

**환경을 다시 생성하는 마이그레이션:**

1. RMT 서버 및 모든 에이전트를 2022.3 이상으로 업그레이드합니다.
2. Amazon AMQ 브로커 서비스를 생성합니다.
3. 외부 메시지 큐 서비스를 사용하도록 RMT 서버를 구성합니다.
4. 환경을 다시 생성하고 모든 에이전트를 다시 등록합니다.
5. 사용자 지정 구성을 다시 생성합니다.

**참고:** 일부 이벤트 및 하드웨어 처리 데이터가 손실되며 인시던트 임계값도 다시 구성해야 합니다.

### RabbitMQ에서 TLS를 사용할 때의 업그레이드 단계

2022.3 이전 버전의 에이전트는 암호화되지 않은 연결을 사용하여 RabbitMQ 메시지 큐 서비스와 통신하기 때문에 버전 2022.3 이상으로 업그레이드할 때 새로운 보안 연결 세부 정보를 사용하도록 이러한 에이전트를 업데이트해야 합니다. 이 작업을 수행하기 위한 단계는 다음과 같습니다.

1. 위의 섹션에 설명된 업그레이드 단계를 완료한 후 다음 명령을 실행하여 모든 에이전트를 중지합니다.
    
    `rmtadmin stop --agent`
2. 다음 명령을 실행하여 환경의 부트스트랩 파일을 다운로드합니다.
    
    `rmtadmin bootstrap-file --env<myenvironment> --filename <The absolute or relative path including the file name>`
3. 에이전트가 설치된 각 컴퓨터에서 다음 명령을 실행합니다.
    
    `rmtadmin rotate-mq-certificate <BOOTSTRAP_FILE> --username=<RMT Server Username> --password-file=<RMT Server Password file name>`
4. `rmtadmin rotate-mq-certificate` 명령을 실행한 후 각 에이전트 컴퓨터를 다시 시작합니다.

## 제품 호환성

외부 메시지 큐는 버전 2022.3 이상에서만 사용할 수 있으므로 이 표에는 RMT 버전 2022.3 이상만 나열되어 있습니다.

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td>RMT 버전</td><td>RMT와 함께 제공되는 RabbitMQ 버전</td><td>외부 메시지 큐 서비스를 위한 Supoort RabbitMQ 버전</td></tr><tr><td>22.3</td><td>3.10.5</td><td>3.10.5</td></tr></tbody></table>

## 이 작업을 수행할 수 있는 사용자

Resource Monitoring Tool를 설치하려면 다음이 모두 필요합니다.

- 전체 sudo 액세스 권한이 있는 사용자 계정
- Tableau Server 관리자 사이트 역할
- Resource Monitoring Tool 관리자 계정