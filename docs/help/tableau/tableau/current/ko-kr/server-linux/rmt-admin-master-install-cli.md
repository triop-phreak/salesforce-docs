---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b933ebca04e93cb27d701a945d51a9c9b680417fd5811c0f24f072c2003ca47
title: 명령줄을 사용하여 RMT 서버 설치
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/rmt-admin-master-install-cli.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/rmt-admin-master-install-cli.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5d848191d61b01b8e9768205ff1edfbae26d6cad6783470a31d78d139233de19
description: Install the RMT Server using the command line on Windows or Linux.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 명령줄을 사용하여 RMT 서버 설치

Resource Monitoring Tool Server(RMT 서버)는 사용자가 상호 작용하는 웹 응용 프로그램을 호스팅합니다. 또한 에이전트에서 데이터를 수집하고 모니터링하는 많은 백그라운드 처리를 수행합니다. RMT 서버는 전용 하드웨어에 설치해야 합니다.

이 항목에서는 명령줄을 사용하여 RMT 서버를 설치하는 데 사용할 수 있는 단계를 설명합니다. 명령줄 설치는 Windows 및 Linux 운영 체제 모두에서 지원됩니다.

회사 가치인 평등에 맞추려는 노력의 일환으로 가능한 경우 비포용적인 용어를 변경했습니다. 특정 위치에서 용어를 변경하면 해당 변경이 너무 큰 영향을 미칠 수 있으므로 기존 용어를 유지합니다. 따라서 CLI 명령 및 옵션, 설치 폴더, 구성 파일 및 기타 인스턴스에는 계속해서 이러한 용어가 표시될 수 있습니다. 자세한 내용은 [Tableau 도움말 정보](https://help.tableau.com/current/tableau/ko-kr/about-tableau-help.htm)를 참조하십시오.

**RMT 서버를 설치하려면:**

1. **RMT 서버 설치:**
    
    1. .rpm 또는 .deb RMT 서버 설치 프로그램을 다운로드하여 RMT 서버를 설치할 컴퓨터에서 액세스할 수 있는 위치에 저장합니다.
    2. sudo 액세스 권한이 있는 사용자로 RMT 서버를 설치할 컴퓨터에 로그인합니다.
    3. 다음 명령을 실행하여 RMT 서버를 설치합니다. 여기서, <version>은 주-부-유지 관리 형식입니다.
        
        CentOS를 포함한 RHEL 호환 배포의 경우:
        
        `sudo yum install <pathtormtserverinstaller>/Tabrmt-Master-x86_64-<version>.rpm`
        
        Ubuntu 배포의 경우:
        
        `sudo apt install ./<pathtormtserverinstaller>/Tabrmt-Master-amd_64-<version>.deb`
    
    이렇게 하면 RabbitMQ, Erlang 및 PostgreSQL 데이터베이스를 포함한 패키지 및 필수 요건이 설치됩니다. PostgreSQL 데이터베이스는 Tableau Server에서 수집된 사용량 데이터를 저장하는 데 사용됩니다. 그런 다음 계속해서 RMT 서버를 설치합니다.
2. **RMT 서버를 초기화합니다.**
    
    RMT 서버를 초기화할 때 EULA(최종 사용자 사용권 계약)에 명시적으로 동의해야 합니다. 기본이 아닌 구성을 지정하는 옵션도 있습니다. 기본 구성으로 RMT 서버를 초기화하려면 다음 명령을 실행합니다.
    
    sudo /opt/tableau/tabrmt/master/install-scripts/initialize-rmt-master --accepteula
    
    EULA는 `/opt/tableau/tabrmt/master/docs` 폴더에서 찾을 수 있습니다.
    
    버전 2023.1부터 RMT에 사용할 사용자 지정 '서비스 계정' 계정과 함께 다른 구성 옵션을 지정할 수 있습니다. 기본적으로 RMT에서는 `rmt-master`라는 계정을 만들고 이 계정을 실행에 사용합니다. RMT 서버에 사용할 사용자 지정 '서비스 계정' 계정을 지정하려면 초기화 스크립트를 실행할 때 `--unprivileged-user` 옵션을 포함하십시오. `initialize-rmt-master` 스크립트의 사용 가능한 모든 스위치에 대한 자세한 내용은 [RMT 서버 초기화 스크립트 옵션](https://help.tableau.com/current/server-linux/ko-kr/rmt-install-init-server-opts.htm#RMTServerInitOpts)을 참조하십시오.
3. **RMT 서버 구성:**
    1. `tabrmt-master` 사용자로 다음 명령을 실행합니다.
        
        `sudo su --login tabrmt-master`
        
        `rmtadmin master-setup [options]`
        
        구성 옵션은 명령 프롬프트 또는 구성 파일을 통해 제공할 수 있습니다. 이러한 옵션을 제공하지 않으면 관리자 비밀번호를 제외한 기본값이 적용됩니다. 관리자의 사용자 이름은 admin으로 설정되고 비밀번호를 입력하라는 메시지가 표시됩니다.
        
        필수 비밀번호 매개 변수를 포함하는 명령 예:
        
        `rmtadmin master-setup --admin-username=<name of the administrator user> --admin-password=<administrator user password>`
        
        다음 표에는 RMT 서버를 구성하는 데 사용되는 필수 옵션과 일반적으로 사용되는 몇 가지 옵션이 나와 있습니다. 구성 옵션의 전체 목록은 [rmtadmin 명령줄 유틸리티](https://help.tableau.com/current/server-linux/ko-kr/rmt-admin-cmdline.htm)를 참조하십시오.
        
        **참고:** Require HTTPS(HTTPS 필요) 옵션은 RMT 서버와 사용자 간의 보안 통신을 보장합니다. 통신에 HTTPS가 필요한 경우 이러한 통신에 사용해야 하는 인증서의 모드도 선택해야 합니다. 아래 표에는 다양한 옵션이 포함되어 있습니다. 이러한 모드 및 인증서에 대한 자세한 내용은 [SSL 인증서 모드 및 요구 사항](https://help.tableau.com/current/server-linux/ko-kr/rmt-admin-installation.htm#SSL-Linux)을 참조하십시오.
        
        <table class="simple-table"><colgroup><col><col><col><col></colgroup><thead><tr><th>옵션</th><th>필수?</th><th><p>기본값</p></th><th>설명</th></tr></thead><tbody><tr><td>admin-password</td><td><p>예</p><p>비밀번호는 명령줄에서 제공하거나 사용할 비밀번호가 있는 파일을 제공할 수 있습니다. 어느 것도 제공하지 않으면 비밀번호를 입력하라는 메시지가 나타납니다.</p></td><td>해당 없음</td><td>관리자 사용자의 비밀번호입니다.</td></tr><tr><td>admin-password-file</td><td><p>아니요</p><p>비밀번호는 명령줄에서 제공하거나 사용할 비밀번호가 있는 파일을 제공할 수 있습니다. 어느 것도 제공하지 않으면 비밀번호를 입력하라는 메시지가 나타납니다.</p></td><td>해당 없음</td><td><p>관리자 사용자의 비밀번호가 저장된 파일입니다.</p><p class="note"><b>참고:</b> <code>tabrmt-master</code> 사용자에게 이 파일에 액세스할 수 있는 권한이 있어야 합니다.</p></td></tr><tr><td>admin-username</td><td>아니요</td><td>admin</td><td>관리자 사용자의 사용자 이름입니다.</td></tr><tr><td>http-port</td><td>아니요</td><td>80</td><td>&nbsp;</td></tr><tr><td>require-https</td><td>아니요</td><td>True</td><td>http 트래픽을 HTTPS로 리디렉션합니다.</td></tr><tr><td>https-certificate-mode</td><td>아니요</td><td><p><b>"기본값"</b></p><p>사용 가능한 옵션:</p><p>기본값</p><p>로컬</p></td><td><p>HTTPS 인증서에 대해 수행할 인증서 검색의 유형입니다.</p><p><b>기본:</b> 이 모드에서는 설치 프로그램에서 제공하는 기본 자체 서명 인증서를 사용합니다.</p><p><b>로컬:</b> <i>/var/opt/tableau/tabrmt/master/config</i> 폴더에 파일 기반 인증서를 지정할 수 있습니다.</p></td></tr><tr><td>https-certificate-local-name</td><td><p>아니요</p><p>참고: 지정되지 않은 경우 <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>가 자체 서명된 인증서와 함께 설치되며 HTTPS 통신에 해당 인증서를 사용합니다.</p></td><td>Null</td><td>파일 확장명이 없는 HTTPS 인증서 파일의 이름입니다.</td></tr><tr><td>https-certificate-local-password</td><td>아니요</td><td>Null</td><td>HTTPS 인증서에 사용할 비밀번호입니다.</td></tr><tr><td>https-certificate-local-password-file</td><td>아니요</td><td>Null</td><td>HTTPS 인증서에 사용할 비밀번호가 포함된 파일의 경로입니다.</td></tr></tbody></table>
4. **환경 만들기:**
    
    1. 다음 명령을 실행하여 환경을 만듭니다.
        
        `rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account>`
        
        이 명령에 사용할 수 있는 옵션을 사용하여 환경을 구성합니다. 다음은 고려해야 할 몇 가지 주요 구성 옵션입니다.
        
        - Tableau Server REST API 및 Tableau Server 리포지토리 구성은 Tableau Server와 통신하는 데 사용됩니다. Tableau Server 리포지토리 구성은 선택 사항이지만 Tableau Server에 액세스하기 위한 기본 설정 방법입니다.
        - RMT가 Tableau Server 리포지토리에 연결할 때 암호화된 보안 연결을 구성할 수 있는 옵션이 있습니다. RMT와 Tableau Server 리포지토리 데이터베이스 간에 SSL 연결을 사용하려면 SSL을 사용하도록 Tableau Server를 구성해야 합니다. 자세한 내용은 [내부 Postgres 통신에 대해 SSL 구성](https://help.tableau.com/current/server-linux/ko-kr/ssl_config_postgres.htm)을 참조하십시오.
        
        다음 표에서는 몇 가지 일반적인 옵션을 보여 줍니다. 옵션의 전체 목록을 보려면 [rmtadmin 명령줄 유틸리티](https://help.tableau.com/current/server-linux/ko-kr/rmt-admin-cmdline.htm)를 참조하십시오.
        
        <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col style="width: 234px;"></colgroup><thead><tr><th>옵션</th><th>필수?</th><th>기본값</th><th>설명</th></tr></thead><tbody><tr><td>--name</td><td>예</td><td>해당 없음</td><td>환경의 이름입니다.</td></tr><tr><td>--gateway-url</td><td><p>예</p><p>&nbsp;</p></td><td>해당 없음</td><td><p>Tableau Server 게이트웨이에 액세스하는 데 사용되는 URL입니다.</p></td></tr><tr><td>--version</td><td>예</td><td>해당 없음</td><td>이 환경에서 모니터링할 Tableau Server 버전입니다.</td></tr><tr><td>--api-username</td><td>아니요</td><td>Null</td><td>Tableau Server API에 연결하는 데 사용된 계정의 사용자 이름입니다. 사용자 계정은 모든 Tableau Server 사이트에 액세스할 수 있는 Tableau Server 관리자여야 합니다.</td></tr><tr><td>--api-password</td><td><p>아니요</p><p>(Tableau API 사용자 이름을 지정하는 경우 비밀번호를 제공하거나 비밀번호가 있는 파일 경로와 파일을 지정합니다.)</p></td><td><p>Null</p></td><td><p>Tableau Server API에 연결하는 데 사용되는 Tableau Server API 사용자 계정의 비밀번호입니다.</p></td></tr><tr><td>--api-password-file</td><td>아니요</td><td>Null</td><td>Tableau Server API 사용자 계정의 비밀번호를 포함하는 파일의 경로와 파일 이름입니다.</td></tr><tr><td>--repository-server</td><td>예</td><td><p>Null</p></td><td>Tableau Server와 함께 설치된 PostgreSQL 데이터베이스의 서버 이름입니다.</td></tr><tr><td>--repository-port</td><td>예</td><td>Null</td><td>Tableau Server 리포지토리 데이터베이스의 포트 번호입니다.</td></tr><tr><td>--repository-username</td><td>예</td><td>Null</td><td><p>Tableau Server 리포지토리와 함께 설치된 PostgreSQL 데이터베이스에 연결하는 데 사용되는 사용자 이름입니다.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>는 성능상의 이유로 Tableau Server 리포지토리 데이터베이스에 직접 액세스합니다. 이를 위해서는 <b>읽기 전용</b>&nbsp;데이터베이스 사용자에 대해 설정된 비밀번호를 사용하여 리포지토리에 대한 액세스를 사용하도록 설정해야 합니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/perf_collect_server_repo.htm#Get" class="xref">Tableau Server 리포지토리에 대한 액세스를 사용하도록 설정</a>을 참조하십시오.</p></td></tr><tr><td>--repository-password</td><td>예</td><td>Null</td><td><p>Tableau Server와 함께 설치된 PostgreSQL 데이터베이스에 연결하는 데 사용되는 사용자 계정의 비밀번호입니다.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>는 성능상의 이유로 Tableau Server 리포지토리 데이터베이스에 직접 액세스합니다. 이를 위해서는 <b>읽기 전용</b>&nbsp;데이터베이스 사용자에 대해 설정된 비밀번호를 사용하여 리포지토리에 대한 액세스를 사용하도록 설정해야 합니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/perf_collect_server_repo.htm#Get" class="xref">Tableau Server 리포지토리에 대한 액세스를 사용하도록 설정</a>을 참조하십시오.</p></td></tr><tr><td>--repository-password-file</td><td>아니요</td><td>Null</td><td>Tableau Server와 함께 설치된 PostgreSQL 데이터베이스에 연결하는 데 사용되는 사용자 계정의 비밀번호가 들어 있는 경로와 파일 이름입니다.</td></tr><tr><td>--repository-ssl-mode</td><td><p>아니요</p></td><td>선호됨</td><td><p>Tableau Server 리포지토리 SSL 모드:</p><p>Tableau 리포지토리에 대한 SSL 연결을 구성하려면 SSL을 <b>선호</b>하거나 SSL을 <b>필요</b>로 합니다.</p><p>Tableau Server 리포지토리 연결을 설정하는 데 SSL을 사용하지 않으려면 <b>사용하지 않도록 설정</b>합니다.</p></td></tr><tr><td>--repository-ssl-thumbprint</td><td><p>아니요</p></td><td>Null</td><td>Tableau Server에서 생성된 지문을 제공하거나 Resource Monitoring Tool 서버(RMT 서버) 컴퓨터에 <b>server.crt</b> 파일을 복사하도록 선택할 수 있습니다. 인증서 파일을 복사하도록 선택하는 경우 지문을 제공하지 않아도 됩니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/ssl_config_direct_cx.htm" class="xref">클라이언트의 직접 연결을 허용하도록 Postgres SSL 구성</a>을 참조하십시오.</td></tr></tbody></table>
    2. 부트스트랩 파일을 Tableau Server 노드에서 액세스할 수 있는 위치에 다운로드합니다.
        
        `rmtadmin bootstrap-file --env=<myenvironment> --filename=<The absolute or relative path including the file name>`
5. **선택적 단계 - SSD를 사용하지 않는 경우에만 해당:** Resource Monitoring Tool는 기본적으로 SSD에 최적화되어 있습니다. SSD 하드웨어를 사용하지 않는 경우 다음 명령을 실행합니다.
    
    `sudo /opt/tableau/tabrmt/master/tabrmt-master optimize --no-ssd`

**RMT 서버를 설치하려면:**

1. **RMT 서버 설치 프로그램 실행:**
    
    1. RMT 서버 설치 프로그램을 다운로드하여 RMT 서버를 설치할 컴퓨터에서 액세스할 수 있는 위치에 저장합니다.
    2. 관리자 자격으로 명령 프롬프트를 엽니다.
    3. RMT 서버 설치 프로그램의 위치로 이동하고 다음 명령을 사용하여 exe 파일을 실행합니다.
        
        `Tabrmt-Master-64bit-<version>.exe /silent ACCEPTEULA=1`
        
        > [!TIP]
        > 
        > **참고:** UI 또는 프롬프트를 표시하지 않고 자동으로 설치를 실행하려면 /silent 또는 /quiet 스위치를 사용합니다.
        
        기본 설치 폴더는 일반적으로 _C:\\Program Files\\Tableau\\Tableau Resource Monitoring Tool\\master_입니다. 다른 설치 위치를 제공하려면 다음 명령을 실행합니다.
        
        `Tabrmt-Master-64bit-<version>.exe /silent ACCEPTEULA=1 InstallFolder="D:\Tableau Resource Monitoring Tool\master"`
        
        모든 설치 명령 속성 및 스위치의 전체 목록은 아래에 있는 [이 섹션](#Windows-install-switches)에서 찾을 수 있습니다.
    
    이렇게 하면 RabbitMQ, Erlang 및 PostgreSQL 데이터베이스를 포함한 패키지 및 필수 요건이 설치됩니다. PostgreSQL 데이터베이스는 Tableau Server에서 수집된 사용량 데이터를 저장하는 데 사용됩니다. 그런 다음 계속해서 RMT 서버를 설치합니다.
2. **RMT 서버 구성:**
    1. 다음 명령을 실행하고 옵션을 제공합니다.
        
        `rmtadmin master-setup [options]`
        
        구성 옵션은 명령 프롬프트 또는 구성 파일을 통해 제공할 수 있습니다. 이러한 옵션을 제공하지 않으면 관리자 비밀번호를 제외한 기본값이 적용됩니다. 관리자 사용자 이름이 admin으로 설정되고 비밀번호를 입력하라는 메시지가 표시됩니다.
        
        필수 비밀번호 매개 변수를 포함하는 명령 예:
        
        `rmtadmin master-setup --admin-username=<name of the administrator user> --admin-password=<administrator user password>`
        
        다음 표에는 RMT 서버를 구성하는 데 사용되는 필수 옵션과 일반적으로 사용되는 몇 가지 옵션이 나와 있습니다. 구성 옵션의 전체 목록은 [rmtadmin 명령줄 유틸리티](https://help.tableau.com/current/server-linux/ko-kr/rmt-admin-cmdline.htm)를 참조하십시오.
        
        **참고:** Require HTTPS(HTTPS 필요) 옵션은 RMT 서버와 사용자 간의 보안 통신을 보장합니다. 통신에 HTTPS가 필요한 경우 이러한 통신에 사용해야 하는 인증서의 모드도 선택해야 합니다. 아래 표에는 다양한 옵션이 포함되어 있습니다. 이러한 모드 및 인증서에 대한 자세한 내용은 [Tableau Resource Monitoring Tool 설치](https://help.tableau.com/current/server-linux/ko-kr/rmt-admin-installation.htm#ssl-win)를 참조하십시오.
        
        <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col></colgroup><thead><tr><th>옵션</th><th>필수?</th><th>기본값</th><th>설명</th></tr></thead><tbody><tr><td>admin-password</td><td><p>예</p><p>비밀번호는 명령줄에서 제공하거나 사용할 비밀번호가 있는 파일을 제공할 수 있습니다. 어느 것도 제공하지 않으면 비밀번호를 입력하라는 메시지가 나타납니다.</p></td><td>해당 없음</td><td>관리자 사용자의 비밀번호입니다.</td></tr><tr><td>admin-password-file</td><td><p>아니요</p><p>비밀번호는 명령줄에서 제공하거나 사용할 비밀번호가 있는 파일을 제공할 수 있습니다. 어느 것도 제공하지 않으면 비밀번호를 입력하라는 메시지가 나타납니다.</p></td><td>해당 없음</td><td>관리자 사용자의 비밀번호가 저장된 파일입니다.</td></tr><tr><td>admin-username</td><td>아니요</td><td>admin</td><td>관리자 사용자의 사용자 이름입니다.</td></tr><tr><td>http-port</td><td>아니요</td><td>80</td><td>&nbsp;</td></tr><tr><td>require-https</td><td>아니요</td><td>True</td><td>http 트래픽을 HTTPS로 리디렉션합니다.</td></tr><tr><td>https-certificate-mode</td><td>아니요</td><td><p><b>기본값 </b></p><p>사용 가능한 옵션:</p><ul><li>기본값</li><li>저장소</li><li>로컬</li></ul></td><td><p>HTTPS 인증서에 대해 수행할 인증서 검색의 유형입니다.</p><p><b>기본:</b> 이 모드에서는 설치 프로그램에서 제공하는 기본 자체 서명 인증서를 사용합니다.</p><p><b>저장소:</b> 이 모드를 사용하면 Windows 인증서 저장소에 인증서 지문을 입력할 수 있습니다.</p><p><b>로컬:</b> <i>&lt;설치 디렉터리&gt;\config</i> 폴더에 파일 기반 인증서를 지정할 수 있습니다. 기본적으로 이 폴더는 <i>C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master\config</i>입니다.</p></td></tr><tr><td>https-certificate-store-thumbprint</td><td>아니요</td><td>Null</td><td>'저장소' 인증서 모드에서 검색할 HTTPS 인증서 해시/지문입니다.</td></tr><tr><td>https-certificate-local-name</td><td>아니요</td><td><p>Null</p><p>참고: 지정되지 않은 경우 <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>가 자체 서명된 인증서와 함께 설치되며 HTTPS 통신에 해당 인증서를 사용합니다.</p></td><td>파일 확장명이 없는 HTTPS 인증서 파일의 이름입니다.</td></tr><tr><td>https-certificate-local-password</td><td>아니요</td><td>Null</td><td>HTTPS 인증서에 사용할 비밀번호입니다.</td></tr><tr><td>https-certificate-local-password-file</td><td>아니요</td><td>Null</td><td>HTTPS 인증서에 사용할 비밀번호가 포함된 파일의 경로입니다.</td></tr></tbody></table>
3. **환경 만들기:**
    
    1. 다음 명령을 실행하여 환경을 만듭니다.
        
        `rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account>`
        
        이 명령에 사용할 수 있는 옵션을 사용하여 환경을 구성합니다. 다음은 고려해야 할 몇 가지 주요 구성 옵션입니다.
        
        - Tableau Server REST API 및 Tableau Server 리포지토리 구성은 Tableau Server와 통신하는 데 사용됩니다. Tableau Server 리포지토리 구성은 선택 사항이지만 Tableau Server에 액세스하기 위한 기본 설정 방법입니다.
        - RMT가 Tableau Server 리포지토리에 연결할 때 암호화된 보안 연결을 구성할 수 있는 옵션이 있습니다. RMT와 Tableau Server 리포지토리 데이터베이스 간에 SSL 연결을 사용하려면 SSL을 사용하도록 Tableau Server를 구성해야 합니다. 자세한 내용은 [내부 Postgres 통신에 대해 SSL 구성](https://help.tableau.com/current/server-linux/ko-kr/ssl_config_postgres.htm)을 참조하십시오.
        
        다음 표에서는 몇 가지 일반적인 옵션을 보여 줍니다. 옵션의 전체 목록을 보려면 [rmtadmin 명령줄 유틸리티](https://help.tableau.com/current/server-linux/ko-kr/rmt-admin-cmdline.htm)를 참조하십시오.
        
        <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col style="width: 234px;"></colgroup><thead><tr><th>옵션</th><th>필수?</th><th>기본값</th><th>설명</th></tr></thead><tbody><tr><td>--name</td><td>예</td><td>해당 없음</td><td>환경의 이름입니다.</td></tr><tr><td>--gateway-url</td><td><p>예</p><p>&nbsp;</p></td><td>해당 없음</td><td><p>Tableau Server 게이트웨이에 액세스하는 데 사용되는 URL입니다.</p></td></tr><tr><td>--version</td><td>예</td><td>해당 없음</td><td>이 환경에서 모니터링할 Tableau Server 버전입니다.</td></tr><tr><td>--api-username</td><td>아니요</td><td>Null</td><td>Tableau Server API에 연결하는 데 사용된 계정의 사용자 이름입니다. 사용자 계정은 모든 Tableau Server 사이트에 액세스할 수 있는 Tableau Server 관리자여야 합니다.</td></tr><tr><td>--api-password</td><td><p>아니요</p><p>(Tableau API 사용자 이름을 지정하는 경우 비밀번호를 제공하거나 비밀번호가 있는 파일 경로와 파일을 지정합니다.)</p></td><td><p>Null</p></td><td><p>Tableau Server API에 연결하는 데 사용되는 Tableau Server API 사용자 계정의 비밀번호입니다.</p></td></tr><tr><td>--api-password-file</td><td>아니요</td><td>Null</td><td>Tableau Server API 사용자 계정의 비밀번호를 포함하는 파일의 경로와 파일 이름입니다.</td></tr><tr><td>--repository-server</td><td>예</td><td><p>Null</p></td><td>Tableau Server와 함께 설치된 PostgreSQL 데이터베이스의 서버 이름입니다.</td></tr><tr><td>--repository-port</td><td>예</td><td>Null</td><td>Tableau Server 리포지토리 데이터베이스의 포트 번호입니다.</td></tr><tr><td>--repository-username</td><td>예</td><td>Null</td><td><p>Tableau Server 리포지토리와 함께 설치된 PostgreSQL 데이터베이스에 연결하는 데 사용되는 사용자 이름입니다.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>는 성능상의 이유로 Tableau Server 리포지토리 데이터베이스에 직접 액세스합니다. 이를 위해서는 <b>읽기 전용</b>&nbsp;데이터베이스 사용자에 대해 설정된 비밀번호를 사용하여 리포지토리에 대한 액세스를 사용하도록 설정해야 합니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/perf_collect_server_repo.htm#Get" class="xref">Tableau Server 리포지토리에 대한 액세스를 사용하도록 설정</a>을 참조하십시오.</p></td></tr><tr><td>--repository-password</td><td>예</td><td>Null</td><td><p>Tableau Server와 함께 설치된 PostgreSQL 데이터베이스에 연결하는 데 사용되는 사용자 계정의 비밀번호입니다.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>는 성능상의 이유로 Tableau Server 리포지토리 데이터베이스에 직접 액세스합니다. 이를 위해서는 <b>읽기 전용</b>&nbsp;데이터베이스 사용자에 대해 설정된 비밀번호를 사용하여 리포지토리에 대한 액세스를 사용하도록 설정해야 합니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/perf_collect_server_repo.htm#Get" class="xref">Tableau Server 리포지토리에 대한 액세스를 사용하도록 설정</a>을 참조하십시오.</p></td></tr><tr><td>--repository-password-file</td><td>아니요</td><td>Null</td><td>Tableau Server와 함께 설치된 PostgreSQL 데이터베이스에 연결하는 데 사용되는 사용자 계정의 비밀번호가 들어 있는 경로와 파일 이름입니다.</td></tr><tr><td>--repository-ssl-mode</td><td><p>아니요</p></td><td>선호됨</td><td><p>Tableau Server 리포지토리 SSL 모드:</p><p>Tableau 리포지토리에 대한 SSL 연결을 구성하려면 SSL을 <b>선호</b>하거나 SSL을 <b>필요</b>로 합니다.</p><p>Tableau Server 리포지토리 연결을 설정하는 데 SSL을 사용하지 않으려면 <b>사용하지 않도록 설정</b>합니다.</p></td></tr><tr><td>--repository-ssl-thumbprint</td><td><p>아니요</p></td><td>Null</td><td>Tableau Server에서 생성된 지문을 제공하거나 Resource Monitoring Tool 서버(RMT 서버) 컴퓨터에 <b>server.crt</b> 파일을 복사하도록 선택할 수 있습니다. 인증서 파일을 복사하도록 선택하는 경우 지문을 제공하지 않아도 됩니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/ssl_config_direct_cx.htm" class="xref">클라이언트의 직접 연결을 허용하도록 Postgres SSL 구성</a>을 참조하십시오.</td></tr></tbody></table>
    2. 부트스트랩 파일을 Tableau Server 노드에서 액세스할 수 있는 위치에 다운로드합니다.
        
        `rmtadmin bootstrap-file --env=<myenvironment> --filename=<The absolute or relative path including the file name>`

### Windows 설치 속성 및 스위치

스위치:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>스위치</th><th>설명</th><th>댓글</th></tr></thead><tbody><tr><td><code>/install | /uninstall</code></td><td>설치를 실행하여 <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>를 설치하거나 제거합니다.</td><td><p>기본값은 설치이며 UI 및 모든 프롬프트를 표시합니다. 새로 설치할 때 InstallFolder 속성을 사용하여 지정된 디렉터리가 없으면 C<i>:\Program Files\Tableau\Tableau Resource Monitoring Tool\master</i>가 사용됩니다. <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>가 이미 설치되어 있으면 설치 프로그램은 현재 설치와 동일한 위치를 가정합니다.</p><p>데이터 디렉터리를 포함하여 <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>를 완전히 제거하려면 다음 명령을 사용합니다. <code>/uninstall DELTEDATADIR=1</code></p></td></tr><tr><td><code>/passive</code></td><td>최소한의 UI를 사용하고 프롬프트 없이 설치 프로그램을 실행합니다.</td><td>&nbsp;</td></tr><tr><td><code>/quiet | /silent</code></td><td>완전 무인 자동 모드로 설치를 실행합니다. 웹 인터페이스 또는 프롬프트를 표시하지 않습니다.</td><td>/quiet 또는 /silent 중 하나만 사용하십시오. 둘 모두를 사용해서는 안 됩니다.</td></tr><tr><td><code>/norestart</code></td><td>Windows 재시작이 필요한 경우에도 재시작하지 않고 설치 프로그램을 실행합니다.</td><td>드물지만 이 옵션을 사용하는 경우에도 재시작을 억제하지 못할 수 있습니다. 이렇게 되는 이유는 대부분 이전 시스템 재시작을 건너뛰었기 때문입니다. 다른 소프트웨어 설치 중의 재시작을 건너뛴 경우를 예로 들 수 있습니다.</td></tr><tr><td><code>/log &lt;log-file&gt;</code></td><td>지정된 파일 및 경로에 정보를 기록합니다. 기본적으로 로그 파일은 %TEMP%에 Tableau_Resource_Monitoring_Tool_&lt;version_code&gt;라는 명명 규칙을 사용하여 만들어집니다.</td><td><p>파일 위치가 지정되지 않으면 로그 파일이 TEMP 폴더(<i>C:\Users\&lt;username&gt;\AppData\Local\Temp</i>)에 기록됩니다. 설치 후 이 로그 파일에서 오류를 확인하십시오.</p><p>예: <code>&lt;Setup file&gt; /quiet /log="C:\Tableau\Logs\RmtInstall</code></p></td></tr></tbody></table>

속성:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>속성</th><th>설명</th><th>댓글</th></tr></thead><tbody><tr><td><code>InstallFolder=&lt;path\to\installation\directory&gt;</code></td><td>지정된 기본 위치가 아닌 설치 위치에 설치합니다.</td><td><p>RMT를 설치할 위치를 지정합니다. 사용하지 않으면 RMT는 <i>C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master</i>에 설치됩니다.</p><p>예: <code>&lt;Setup file&gt; /silent InstallFolder="D:\Tableau\Tableau Resource Monitoring Tool\master"</code></p></td></tr><tr><td><code>ACCEPTEULA=1|0</code></td><td>EULA(최종 사용자 사용권 계약)에 동의합니다. 초기 노드와 추가 노드 모두에서 quiet, silent 및 passive 설치에 필요합니다. 1 = true, EULA에 동의, 0 = false, EULA에 동의하지 않음.</td><td>/passive, /silent 또는 /quiet를 사용할 때 이 스위치가 없으면 설치가 실패합니다. 포함되어 있지만 0으로 설정된 경우에도 설치가 실패합니다.</td></tr></tbody></table>

## 이 작업을 수행할 수 있는 사용자

Resource Monitoring Tool를 설치하려면 다음이 모두 필요합니다.

**Windows**

- Resource Monitoring Tool를 설치하는 컴퓨터에 대한 관리자 사용 권한
- Tableau Server 관리자 사이트 역할
- Resource Monitoring Tool 관리자 계정

Linux

- 에이전트를 설치하는 데 사용되는 사용자 계정에 대한 전체 sudo 액세스 권한
- Resource Monitoring Tool 관리자 계정

## 다음 단계

[명령줄을 사용하여 에이전트 설치](https://help.tableau.com/current/server-linux/ko-kr/rmt-admin-agent-install-cli.htm)