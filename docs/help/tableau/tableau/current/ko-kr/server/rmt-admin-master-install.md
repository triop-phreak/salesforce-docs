---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d5bf8f22e43ce552e5d8afa4d2ed97d9d5c51ea38c2ad37c7d720e8ece5a7414
title: 웹 인터페이스를 사용하여 RMT 서버 설치
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/rmt-admin-master-install.md
canonical_url: https://help.tableau.com/current/server/ko-kr/rmt-admin-master-install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1707e023b2f3481eb122c308613359518ffc9a51d9a76cffb39eb2c507b32dbf
description: Install the RMT Server using the web interface on Windows.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 웹 인터페이스를 사용하여 RMT 서버 설치

Resource Monitoring Tool Server(RMT 서버)는 사용자가 상호 작용하는 웹 응용 프로그램을 호스팅합니다. 또한 에이전트에서 데이터를 수집하고 모니터링하는 많은 백그라운드 처리를 수행합니다. RMT 서버는 전용 하드웨어에 설치해야 합니다.

웹 인터페이스를 통한 설치는 현재 Windows 설치에서만 지원됩니다. Linux에 설치하려면 [명령줄을 사용하여 RMT 서버 설치](https://help.tableau.com/current/server/ko-kr/rmt-admin-master-install-cli.htm)를 참조하십시오.

**참고**: 버전 2025.3.4부터 Windows 설치 프로그램의 업데이트로 인해 설치 워크플로우가 다소 변경되었습니다.

**RMT 서버를 설치하려면:**

RMT 서버를 설치하는 세 가지 주요 단계는 다음과 같습니다.

- 서버 소프트웨어 설치
- RMT 서버 구성
- 새 환경 만들기

자세한 단계별 프로세스는 아래에 설명되어 있습니다.

1. **서버 소프트웨어 설치:**
    1. RMT 서버 설치 프로그램을 실행합니다.
    2. EULA를 읽은 후 I agree to the license terms and conditions를 선택하고 Install을 클릭합니다.
        
        **참고**: 기본 위치가 아닌 위치에 설치하려는 경우 [기본 위치가 아닌 위치에 설치](#Installi)에 제공된 지침을 사용하십시오. 기본 위치는 **C:\\Program Files\\Tableau\\Tableau Resource Monitoring Tool\\**입니다.
    3. 사용자 계정 컨트롤 대화 상자가 열리면 Yes를 클릭하여 설치 프로그램이 변경할 수 있도록 허용합니다.
    4. RMT 서버 설치 프로그램은 첫 번째 단계로 먼저 특정 필수 요건을 설치합니다. 필수 요건에는 RabbitMQ, Erlang 및 PostgreSQL 데이터베이스가 포함됩니다. PostgreSQL 데이터베이스는 Tableau Server에서 수집된 사용량 데이터를 저장하는 데 사용됩니다. 그런 다음 계속해서 RMT 서버를 설치합니다.
    5. 설치가 끝나면 **Server Configuration** 웹 페이지가 열립니다.
2. **RMT 서버 구성:**
    1. 이 페이지는 이미 채워져 있어야 합니다. 필요한 경우 값을 업데이트하십시오.
        
        **참고:** **Host Name**을 기록해 두십시오. RMT 서버에 액세스하는 데 사용되는 웹 인터페이스는 _https://<hostname>_ 형식을 사용합니다.
    2. 기본적으로 Resource Monitoring Tool는 RMT 서버와의 HTTPS 통신에 사용할 수 있는 자체 서명 인증서를 사용합니다. 고유한 인증서를 활용하려면 지문 값을 사용하려는 인증서의 지문 값으로 바꾸십시오. 보안 HTTPS 통신을 강제 적용하려는 경우 Require HTTPS 옵션을 선택합니다.
        
        Require HTTPS 옵션을 선택한 경우 인증서 모드를 선택하고 필요한 경우 추가 세부 정보를 제공해야 합니다. 주로 선택할 수 있는 세 가지 옵션이 있습니다.
        
        1. **기본:** 이 모드에서는 설치 프로그램에서 제공하는 기본 자체 서명 인증서를 사용합니다.
        2. **로컬**: 이 모드를 사용하면 Resource Monitoring Tool**/config** 폴더에 파일 기반 인증서를 지정할 수 있습니다. **로컬** 모드를 선택하면 **인증서 이름** 필드를 사용할 수 있게 됩니다. 나열된 옵션은 **/config** 폴더에 있는 인증서 파일 그룹과 일치합니다.
        3. **저장소:** 이 모드를 사용하면 Windows 인증서 저장소에 인증서 지문을 입력할 수 있습니다.
            
            **비밀번호** 필드는 선택한 인증서에 비밀번호가 필요한 경우에만 사용됩니다.
    3. **Test Server Configuration**을 클릭하여 서버 구성을 테스트합니다.
        
        **참고:** 다음 오류가 표시되면 [SSL 인증서 오류 문제 해결](https://help.tableau.com/current/server/ko-kr/rmt-troubleshoot-ssl-certificate.htm) 항목에 제공된 지침을 따르십시오.  
        _Certificate doesn't include accessible private key(인증서가 액세스 가능한 개인 키를 포함하지 않습니다.)_
    4. **비밀번호** 섹션에서는 사용자 계정에 적용되며 나중에 만들게 될 관리 사용자 계정에 적용될 비밀번호 요구 사항을 구성할 수 있습니다.
    5. **인증** 섹션에서는 세션의 시간 초과 기간을 구성할 수 있습니다. 사용자가 설정된 시간 초과 기간 동안 세션에 액세스하지 않으면 세션이 만료되고 다시 로그인해야 합니다. 기본적으로 240분으로 설정됩니다. 또한 **만료 연기** 옵션을 사용하도록 설정하여 시간 초과 기간 내에 세션에 액세스하면 시간 초과 기간을 재설정할 수도 있습니다.
    6. Save and Restart Server를 클릭합니다.
        
        **참고:** 다음 오류가 표시되면 [SSL 인증서 오류 문제 해결](https://help.tableau.com/current/server/ko-kr/rmt-troubleshoot-ssl-certificate.htm) 항목에 제공된 지침을 따르십시오.  
        _Certificate doesn't include accessible private key(인증서가 액세스 가능한 개인 키를 포함하지 않습니다.)_
    7. 서버가 다시 시작되면 관리 사용자 및 비밀번호를 만들라는 메시지가 표시됩니다.
    8. 이전 단계에서 만든 관리 자격 증명을 사용하여 로그인한 후 Resource Monitoring Tool에 만들어진 환경이 없다는 메시지가 표시됩니다. **Add an environment**를 클릭하여 새 환경을 설정합니다.
3. **새 환경 만들기:**
    1. 새 환경 만들기: 식별자 이름과 같은 환경의 세부 정보를 채웁니다. Tableau Server REST API 및 Tableau Server 리포지토리 구성은 Tableau Server와 통신하는 데 사용됩니다. Tableau Server 리포지토리 구성은 선택 사항이지만 Tableau Server에 액세스하기 위한 기본 설정 방법입니다.
        
        RMT가 Tableau Server 리포지토리에 연결할 때 암호화된 보안 연결을 구성할 수 있는 옵션이 있습니다. RMT와 Tableau Server 리포지토리 데이터베이스 간에 SSL 연결을 사용하려면 SSL을 사용하도록 Tableau Server를 구성해야 합니다. 자세한 내용은 [내부 Postgres 통신에 대해 SSL 구성](https://help.tableau.com/current/server/ko-kr/ssl_config_postgres.htm)을 참조하십시오.
    2. Tableau 리포지토리 구성:
        
        Tableau Repository Configuration 섹션에서 다음을 수행합니다.
        
        1. SSL Mode 드롭다운 상자에서 Prefer SSL 또는 Require SSL을 선택하여 Tableau 리포지토리에 대한 SSL 연결을 구성합니다. Disable을 선택하면 Tableau Server 리포지토리에 연결하는 데 SSL이 사용되지 않습니다.
            
            Prefer SSL 모드에서 Resource Monitoring Tool는 첫 번째 시도에서 SSL을 사용하고 실패하면 후속 시도에서 암호화되지 않은 연결을 시도합니다.
            
            Require SSL 모드에서는 SSL 연결이 실패할 경우 Tableau Server 리포지토리 연결이 완전히 실패합니다. 이 경우 Tableau Server와의 통신에 Tableau Server REST API 연결이 사용됩니다.
        2. Tableau Server에서 생성된 지문을 제공하거나 **server.crt** 파일을 Resource Monitoring Tool 마스터 서버 컴퓨터에 복사하도록 선택할 수 있습니다. 인증서 파일을 복사하도록 선택하는 경우 지문을 제공하지 않아도 됩니다. 자세한 내용은 [클라이언트의 직접 연결을 허용하도록 Postgres SSL 구성](https://help.tableau.com/current/server/ko-kr/ssl_config_direct_cx.htm)을 참조하십시오.
4. **Save**를 클릭합니다. 페이지에 새 섹션 **Agent Configuration**이 추가됩니다. 이 섹션을 사용하여 에이전트를 설치하고 구성하는 데 필요한 부트스트랩 파일을 다운로드할 수 있습니다.
    
    > [!IMPORTANT]
    > 
    > **참고:** 환경 구성을 업데이트한 경우 부트스트랩 파일을 다운로드하기 전에 **저장**을 클릭해야 합니다.
    
    ![Tableau Server 및 에이전트 구성 설정을 입력하는 필드가 있는 양식입니다.](/tableau/current/ko-kr/server/ko-kr/Img/rmt-new-envrionment-agent-bootstrap.png)

## 기본 위치가 아닌 위치에 설치

### RMT 서버

RMT 서버 설치를 위한 위치로 _\\Tableau\\Tableau Resource Monitoring Tool_을 사용하는 것이 좋습니다. 기본 위치가 아닌 위치의 예: **D:\\Tableau\\Tableau Resource Monitoring Tool**

**버전 2025.3.4 이상 설치 중에 기본 위치가 아닌 위치를 선택하려면 다음 단계를 수행하십시오.**

1. RMT 서버 설치 프로그램을 실행합니다.
2. 환영 페이지에서 **옵션**을 선택합니다.
3. **설치 옵션**의 **설치 위치** 필드에 위치를 입력합니다.
4. [웹 인터페이스를 사용하여 RMT 서버 설치](#InstallMaster)에 설명된 대로 설치 2단계를 계속 진행합니다.

**버전 2025.3.4 미만 설치 중에 기본 위치가 아닌 위치를 선택하려면 다음 단계를 수행하십시오.**

1. RMT 서버 설치 프로그램을 실행합니다.
2. EULA 페이지에서 **사용자 지정**을 선택합니다.
3. **설치 옵션**의 **설치 위치** 필드에 위치를 입력합니다.
4. [웹 인터페이스를 사용하여 RMT 서버 설치](#InstallMaster)에 설명된 대로 설치 2단계를 계속 진행합니다.

## 이 작업을 수행할 수 있는 사용자

Resource Monitoring Tool를 설치하려면 다음이 모두 필요합니다.

- Resource Monitoring Tool를 설치하는 컴퓨터에 대한 관리자 사용 권한
- Tableau Server 관리자 사이트 역할
- Resource Monitoring Tool 관리자 계정

## 다음 단계

[웹 인터페이스를 사용하여 에이전트 설치](https://help.tableau.com/current/server/ko-kr/rmt-admin-agent-install.htm)