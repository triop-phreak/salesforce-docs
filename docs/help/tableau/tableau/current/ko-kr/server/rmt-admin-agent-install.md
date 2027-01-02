---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 564b41e58e41ac69a7a59520908e7a8eb303afb72ff03d5263996b73a1d1c9c1
title: 웹 인터페이스를 사용하여 에이전트 설치
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/rmt-admin-agent-install.md
canonical_url: https://help.tableau.com/current/server/ko-kr/rmt-admin-agent-install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 923598439c73656b8ed1487ee5f51bcfee32dd7d79aa028e29882c9fa9807977
description: Install the Resource Monitoring Tool Agent using the web interface.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 웹 인터페이스를 사용하여 에이전트 설치

에이전트는 최소한의 서버 리소스를 사용하고 데이터를 Resource Monitoring Tool 서버(RMT 서버)로 보내는 경량 프로세스입니다. 각 Tableau Server 노드에 Resource Monitoring Tool 에이전트를 설치합니다. 에이전트를 설치하고 등록하려면 에이전트 부트스트랩 구성 파일을 다운로드하여 Resource Monitoring Tool 에이전트 노드에서 액세스할 수 있는 위치에 저장합니다.

웹 인터페이스를 통한 설치는 현재 Windows 설치에서만 지원됩니다. Linux에 설치하려면 [명령줄을 사용하여 에이전트 설치](https://help.tableau.com/current/server/ko-kr/rmt-admin-agent-install-cli.htm)를 참조하십시오.

**참고**: 버전 2026.3.4부터 Windows 설치 프로그램의 업데이트로 인해 설치 워크플로우가 다소 변경되었습니다.

## 설치 전 수행할 작업

- 부트스트랩 파일을 다운로드합니다. **부트스트랩 파일은 다운로드 후 24시간 동안만 유효합니다. 사용하는 부트스트랩 파일이 24시간이 지난 경우 부트스트랩 파일을 다시 생성해야 합니다.**
- https 끝점 및 RabbitMQ 둘 모두를 통해 통신해야 에이전트 등록이 완료됩니다. 포트 443과 5672가 이러한 통신에 대해 열려 있는지 확인하십시오.

## 에이전트 부트스트랩 파일을 다운로드하는 단계

아직 RMT 서버에서 부트스트랩 파일을 다운로드하지 않은 경우 다음 단계를 사용합니다.

1. RMT 서버의 웹 인터페이스(_https://<hostname>_)를 사용하여 Admin 메뉴에서 Environments를 선택합니다.
2. 부트스트랩 파일은 홈페이지의 환경 개요 탭에서 직접 다운로드할 수 있습니다.
    
    **참고:** RMT 서버 설치의 일부로 환경을 만들지 않은 경우 [웹 인터페이스를 사용하여 RMT 서버 설치](https://help.tableau.com/current/server/ko-kr/rmt-admin-master-install.htm) 항목에 설명된 12~15단계를 따릅니다.
3. 부트스트랩 구성 파일을 Resource Monitoring Tool 에이전트를 설치할 Tableau Server 노드에서 액세스할 수 있는 위치에 저장합니다.

## 에이전트를 설치하는 단계

웹 인터페이스를 통한 설치는 현재 Windows 설치에서만 지원됩니다. Linux에 설치하려면 [명령줄을 사용하여 에이전트 설치](https://help.tableau.com/current/server/ko-kr/rmt-admin-agent-install-cli.htm)를 참조하십시오.

**각 Tableau Server 노드에 에이전트를 설치하려면:**

1. 에이전트 설치 프로그램을 실행합니다.
2. EULA를 읽은 후 I agree to the license terms and conditions를 선택하고 Install을 클릭합니다.
    
    **참고**: 기본 위치가 아닌 위치에 설치하려는 경우 [기본 위치가 아닌 위치에 설치](#Installi)에 제공된 지침을 사용하십시오. 기본 위치는 **C:\\Program Files\\Tableau\\Tableau Resource Monitoring Tool\\**입니다.
3. 다음 대화 상자에서 에이전트의 ‘서비스 계정 사용자’ 계정을 확인해야 합니다.
    
    Yes 를 클릭하여 기본 계정을 확인하거나, No 를 클릭하여 맞춤형 사용자 계정을 지정합니다.
    
    **중요:** 제공하는 계정 정보가 Tableau Server의 계정과 동일하지 않으면 에이전트가 해당 노드의 모니터링 데이터를 수집할 수 없게 됩니다.
4. 사용자 계정 컨트롤 대화 상자가 열리면 Yes를 클릭하여 설치 프로그램이 변경할 수 있도록 허용합니다.
5. 설치 프로그램이 완료되면 Agent Registration 웹 페이지가 열립니다.
    
    > [!TIP]
    > 
    > **팁!** 웹 페이지가 열리는 데 시간이 걸릴 수 있습니다. 어떤 이유로든 웹 페이지가 열리지 않으면 설치 중인 컴퓨터에서 다음 URL을 사용하십시오.
    
    http://localhost:9002/setup/register
6. 이 페이지에서 Tableau Server 로그 파일 크기, 기록 데이터 및 의미에 대한 정보를 검토합니다. 다음 단계로 진행하면 더 이상 이 정보가 표시되지 않습니다.
    
    에이전트가 설치되고 등록된 후 Resource Monitoring Tool는 데이터를 표시하기 전에 Tableau Server 로그에서 관련 기록 데이터를 처리합니다. 많은 양의 기록 로그 데이터가 있는 경우 정보를 처리하는 데 시간이 걸릴 수 있으며, 그로 인해 Server의 최신 이벤트를 처리하는 데 지연이 발생할 수 있습니다.
    
    지연이 문제가 되고 기록 정보가 없는 것은 중요하지 않은 경우 다음을 수행하여 기존 Tableau 로그 파일을 정리할 수 있습니다.
    
    [불필요한 파일 제거](https://help.tableau.com/current/server/ko-kr/maintenance_cleanup.htm)를 수행하고 로그 파일을 제거하기 전에 [로그 파일 스냅샷(로그 아카이브)](https://help.tableau.com/current/server/ko-kr/logs_archive.htm)을 수행하는 것이 좋습니다.
    
    **참고:** CPU 사용량 및 메모리 사용량과 같은 성능 데이터는 기록 로그 데이터를 사용하여 수집되지 않으며 에이전트가 설치 및 구성된 후에 수집되므로 기록 데이터를 정리하더라도 성능 데이터는 영향을 받지 않습니다.
7. RMT 서버에서 다운로드한 부트스트랩 파일의 위치를 찾습니다. Import Bootstrap File를 클릭합니다. **부트스트랩 파일은 다운로드 후 24시간 동안만 유효합니다. 사용하는 부트스트랩 파일이 24시간이 지난 경우 부트스트랩 파일을 다시 생성해야 합니다.**
8. 가져오기가 완료되면 서버 정보를 입력하는 웹 페이지가 표시됩니다. Tableau Server gateway URL 필드에 Tableau Server에 액세스하는 데 사용하는 URL을 입력합니다.
    
    다음은 URL의 표시 형식을 보여주는 몇 가지 예입니다.
    
    - https://MarketingServer/ (서버 이름을 알고 있는 경우)
    - https://10.0.0.2/ (서버 IP 주소를 알고 있는 경우)
    - http://10.0.0.4/ (Tableau Server가 SSL을 사용하도록 설정되지 않은 경우)
9. 사용자 이름 및 비밀번호를 입력합니다. RMT 서버를 설치할 때 만든 관리자 사용자 자격 증명을 사용할 수 있습니다. 이 사용자 이름과 비밀번호는 RMT 서버와 에이전트 간의 통신에 사용됩니다.
10. Test Tableau Server Connection을 클릭하여 에이전트가 Tableau Server에 연결할 수 있는지 확인합니다.
    
    Success 메시지가 표시되면 에이전트가 Tableau에 연결할 수 있는 것입니다.
11. RMT Server URL 필드는 부트스트랩 파일의 정보를 사용하여 이미 채워져 있어야 합니다. 이것은 관리 작업을 수행하고 성능 및 기타 작업을 모니터링하는 데 사용되는 웹 페이지의 URL입니다.
    
    URL이 나타나는 모양의 예는 다음과 같습니다.
    
    - _https://<hostname>_)
12. Test RMT Server Connection을 클릭하여 에이전트가 Resource Monitoring Tool RMT 서버에 연결할 수 있는지 확인합니다.
    
    Success 메시지가 표시되면 RMT 서버에 대한 연결이 작동하는 것입니다.
13. **RMT Server certificate thumbprint** 필드는 부트스트랩 파일의 정보를 사용하여 이미 채워져 있어야 합니다. 저장한 부트스트랩 파일에는 이 정보와 RMT 서버 URL 정보가 있어야 합니다. RMT 서버 사용자 이름 및 비밀번호를 입력합니다. 이 사용자에게 **서버/환경 관리** 역할이 있어야 합니다.
    
    Get Registration Options를 클릭합니다.
    
    **Agent Registration - Message Queue** 페이지로 이동됩니다.
14. Test Message Queue Connection을 클릭하여 메시지 큐 연결이 작동하는지 확인합니다.
    
    연결이 작동하면 Success 메시지가 표시됩니다.
    
    **참고:** 메시지 큐 섹션의 **TLS 사용** 설정을 사용하면 RMT 서버와 에이전트 사이에서 데이터가 전송될 때 암호화를 사용하도록 설정할 수 있습니다. 이 경우 추가적인 RabbitMQ 설정이 필요합니다. 자세한 내용은 [암호화된 데이터 수집](https://help.tableau.com/current/server/ko-kr/rmt-admin-encrypted-data-collection.htm)을 참조하십시오.
15. 최종 에이전트 등록 페이지에서 환경 섹션이 채워져 있어야 합니다. 정보를 확인하고 모든 Tableau Server 노드 세부 정보를 추가합니다.
16. Connect to Message Queue를 클릭합니다.
17. Register Agent 를 클릭하여 에이전트 설치 및 구성을 완료합니다.
    
    웹 인터페이스를 사용하지 않도록 설정하는 옵션이 표시됩니다. 등록 후 웹 인터페이스는 더 이상 에이전트에 필요하지 않으며 선택적으로 사용하지 않도록 설정할 수 있습니다. 웹 인터페이스를 다시 사용하도록 설정해야 하는 경우 다음 명령을 사용합니다.
    
    `rmtadmin set server.web.run true`
    
    Resource Monitoring Tool 명령에 대한 자세한 내용은 [rmtadmin 명령줄 유틸리티](https://help.tableau.com/current/server/ko-kr/rmt-admin-cmdline.htm)를 참조하십시오.
18. RMT 서버 웹 인터페이스로 이동하여 에이전트가 연결되었는지 확인할 수 있습니다. Admin 메뉴에서 **Environments**을 선택하고 환경 세부 정보 아래에서 현재 연결된 에이전트의 수를 확인할 수 있습니다.

### 다중 노드 Tableau Server 설치에 에이전트 설치

1. 위에 설명된 단계에 따라 Tableau Server 초기 노드에 Resource Monitoring Tool에 연결하기 위한 에이전트를 설치합니다.
2. 최종 등록 페이지의 **Server** 섹션에서 Primary Server 옵션을 확인합니다.
3. Tableau Server 추가 노드에서 초기 노드에 에이전트를 설치하는 데 사용한 것과 동일한 부트스트랩 파일을 사용하여 에이전트를 설치하고 위에서 설명한 단계를 따릅니다.
4. 최종 등록 페이지의 **Environment**(환경) 섹션에서 초기 노드에 에이전트를 설치할 때 만든 환경을 선택합니다.
5. **Server**(서버) 섹션에서 **New Environment Server**(새 환경 서버) 옵션을 선택합니다. Primary Server(주 서버) 옵션은 선택하지 않은 상태로 유지해야 합니다.
6. 에이전트 등록 프로세스는 이 노드를 기존 환경에 자동으로 추가합니다.

## 기본 위치가 아닌 위치에 설치

필수 요건의 위치로 _\\Tableau\\Tableau Resource Monitoring Tool\\agent_를 사용하는 것이 좋습니다. 기본 위치가 아닌 위치의 예: **D:\\Tableau\\Tableau Resource Monitoring Tool\\agent**

**버전 2025.3.4 이상 설치 중에 기본 위치가 아닌 위치를 선택하려면 다음 단계를 수행하십시오.**

1. 에이전트 설치 프로그램을 실행합니다.
2. 환영 페이지에서 **옵션**을 선택합니다.
3. **설치 옵션**의 **설치 위치** 필드에 위치를 입력합니다.
4. [웹 인터페이스를 사용하여 에이전트 설치](#InstallAgent)에 설명된 대로 설치 2단계를 계속 진행합니다.

**버전 2025.3.3 이하 설치 중에 기본 위치가 아닌 위치를 선택하려면 다음 단계를 수행하십시오.**

1. 에이전트 설치 프로그램을 실행합니다.
2. EULA 페이지에서 **사용자 지정**을 선택합니다.
3. **설치 옵션**의 **설치 위치** 필드에 위치를 입력합니다.
4. [웹 인터페이스를 사용하여 에이전트 설치](#InstallAgent)에 설명된 대로 설치 2단계를 계속 진행합니다.

## 이 작업을 수행할 수 있는 사용자

Resource Monitoring Tool를 설치하려면 다음이 모두 필요합니다.

- Resource Monitoring Tool를 설치하는 컴퓨터에 대한 관리자 사용 권한
- Tableau Server 관리자 사이트 역할

## 다음 단계

[Resource Monitoring Tool 서버 구성](https://help.tableau.com/current/server/ko-kr/rmt-config-configGui.htm#post-install-config)