---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0b6b0234fa472cc324e8424ec8567804b14833a17547b8407fb2dbbf3711c62e
title: Tableau Server에 대한 프록시 및 부하 분산 장치 구성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/proxy.md
canonical_url: https://help.tableau.com/current/server/ko-kr/proxy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 81cb77b961a6b9bdd6336571bb7606c4f5ce398aff3a3c84aea5d7de0d3bfcf9
description: Configure forward proxies, reverse proxies, and load balancers for Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server에 대한 프록시 및 부하 분산 장치 구성

대부분의 회사에서는 Tableau Server가 인터넷과 통신할 수 있어야 합니다.Tableau Server는 보호되는 내부 네트워크 안에서 작동하도록 설계되었습니다.인터넷이나 DMZ에서 직접 노출되도록 Tableau Server를 설정하지 마십시오.네트워크와 인터넷 간의 통신은 프록시 서버를 통해 중재되어야 합니다.정방향 프록시 서버는 네트워크 내부에서 인터넷의 대상으로 전달되는 트래픽을 관리합니다.역방향 프록시 서버 및 부하 분산 장치는 인터넷에서 네트워크 내부의 대상으로 들어오는 트래픽을 중개합니다.

## 이 문서의 대상

이 문서는 일반적인 네트워킹, 부하 분산 및 게이트웨이 프록시 솔루션을 잘 아는 IT 전문가를 위한 것입니다.이 문서에는 Tableau에서 인터넷 연결이 필요한 이유 및 시기와 인터넷에 액세스할 때 프록시 서버 및 부하 분산 장치를 사용하도록 네트워크 및 Tableau를 구성하는 방법이 설명되어 있습니다.다수의 타사 솔루션을 사용할 수 있으므로 일부 콘텐츠는 일반적으로 적용되지 않을 수도 있습니다.

프록시 서버를 구성하기 전에 [인터넷 통신](https://help.tableau.com/current/server/ko-kr/plan_network.htm)을 참조하십시오.

## 정방향 프록시 서버 구성

Tableau Server에서 인터넷과 통신할 수 있도록 하려면 Tableau Server를 정방향 프록시 서버 뒤에 배포합니다.Tableau Server는 인터넷에 액세스할 때 액세스 요청을 인터넷에 직접 전송하지 않습니다.대신, 정방향 프록시에 요청을 전송하면 정방향 프록시가 이어서 요청을 전달합니다.정방향 프록시를 사용하면 관리자가 부하 분산, 사이트 액세스 차단 등과 같은 작업을 위해 인터넷으로 나가는 트래픽을 관리할 수 있습니다.

정방향 프록시를 사용하는 경우 네트워크 내부에서 Tableau Server를 실행하는 컴퓨터를 구성하여 트래픽이 정방향 프록시로 전송되도록 해야 합니다.Tableau Server는 통과 또는 수동 프록시 인증을 지원하지 않습니다.

정방향 프록시 솔루션을 통해 OpenID 인증을 실행하는 경우 추가 구성이 필요합니다.[정방향 프록시를 사용하도록 OpenID 구성](https://help.tableau.com/current/server/ko-kr/openid_auth_server_config.htm#Configur)을 참조하십시오.

### Windows에서 정방향 프록시를 사용하도록 Tableau Server 구성

Tableau Server 컴퓨터의 인터넷 옵션을 구성하는 단계는 회사의 상황을 설명하는 다음 시나리오에 따라 다릅니다.

- **조직에서 정방향 프록시 솔루션을 사용하지 않습니다**.조직에서 프록시 솔루션 실행하고 있지 않고 Tableau Server를 설치한 컴퓨터에서 인터넷을 통해 통신할 수 있는 경우 여기의 절차를 수행하지 않아도 됩니다.
- **프록시 솔루션이 설치되었고 자동 구성 파일에 연결 설정이 정의되어 있습니다**.조직에서 자동 구성 파일(예: PAC 또는 `.ins` 파일)을 사용하여 인터넷 연결 정보를 지정하는 경우 Windows의 LAN 설정 대화 상자에서 이 정보를 지정할 수 있습니다.자세한 내용은 Microsoft 지원 사이트에서 [Enable Automatic Detection and Configuration of Browser Settings](https://technet.microsoft.com/ko-kr/library/bb496465.aspx)(브라우저 설정 자동 검색 및 구성 사용)를 참조하십시오.
- **프록시 솔루션이 설치되었지만 자동 구성 파일이 배포되지 않았습니다**.이 시나리오의 경우 프록시 서버에 대한 연결이 '서비스 계정 사용자' 계정의 보안 컨텍스트에서 실행되도록 Tableau Server를 실행하는 Windows 컴퓨터에서 LAN 설정을 구성해야 합니다.`localhost` 및 기타 내부 Tableau Server 인스턴스를 예외로 구성해야 합니다.

다음 절차는 마지막 시나리오인 자동 구성 파일이 없는 프록시 솔루션에 대한 단계를 설명합니다. 이 경우 Tableau Server가 Windows 서버에서 실행됩니다.

**참고**: Tableau Server의 분산 설치를 사용하는 경우 초기 서버 노드와 각 추가 노드에서 다음 절차를 수행하십시오.

#### 1단계: '서비스 계정' 서비스 계정을 로컬 관리자 그룹에 추가

이 절차를 수행하려면 '서비스 계정' 서비스 계정으로 Tableau Server 컴퓨터에 로그온해야 합니다.기본적으로 "로컬로 로그온" 정책은 '서비스 계정' 서비스 계정에 적용되지 않습니다.그러므로 '서비스 계정' 서비스 계정을 임시로 로컬 관리자 그룹에 추가해야 합니다.

아직 컴퓨터에 Tableau Server를 설치하지 않은 경우 ['서비스 계정' 서비스 계정 변경](https://help.tableau.com/current/server/ko-kr/runas_acct.htm)를 참조하십시오.이미 Tableau Server가 설치되고 '서비스 계정' 서비스 계정이 구성되어 있는 경우 TSM 웹 UI에 로그인하여 '서비스 계정' 서비스 계정 이름을 확인할 수 있습니다.Tableau Server '서비스 계정' 서비스 계정은 구성 창의 보안 탭에 나열됩니다.[Tableau 서비스 관리자 웹 UI에 로그인](https://help.tableau.com/current/server/ko-kr/sign_in_tsm.htm)을 참조하십시오.

Microsoft 웹 사이트의 [로컬 그룹에 구성원 추가](https://technet.microsoft.com/ko-kr/library/cc739265\(v=ws.10\).aspx) 단계를 사용하여 '서비스 계정' 서비스 계정을 로컬 관리자 그룹에 추가합니다.정방향 프록시 정보를 구성하는 작업을 완료한 후에 로컬 관리자 그룹에서 '서비스 계정' 서비스 계정을 제거할 것입니다.

#### 2단계: Windows LAN 설정에서 프록시 서버 구성

1. '서비스 계정' 서비스 계정을 사용하여 Tableau Server가 설치되었거나 설치될 컴퓨터에 로그온합니다.
2. LAN 설정 대화 상자를 엽니다.Windows 시작 메뉴에서 `Internet Options`을 검색하면 이 대화 상자를 빠르게 시작할 수 있습니다.인터넷 속성 대화 상자에서 연결 탭을 클릭하고 LAN 설정을 클릭합니다.
3. 프록시 서버에서 사용자 LAN에 프록시 서버 사용을 선택하고 프록시 서버 주소 및 포트를 입력한 다음 로컬 주소에 프록시 서버 사용 안 함을 선택합니다.

![LAN을 구성하기 위한 옵션이 있는 대화 상자입니다.](/tableau/current/ko-kr/server/ko-kr/Img/proxy_forward_ie_lan_settings_config.png)

이 대화 상자를 연 상태에서 다음 단계를 계속합니다.

#### 3단계: 프록시 서버를 사용하지 않을 예외 추가

이 프록시 구성에 예외를 추가하여 로컬 Tableau Server 클러스터(지금 하나 있고 나중에 하나를 추가하려는 경우) 내부 통신이 프록시 서버로 라우팅되지 않도록 합니다.

1. LAN 설정 대화 상자에서 고급을 클릭합니다.이 단추는 사용자 LAN에 프록시 서버를 사용하는 옵션을 선택한 경우에만 표시됩니다.
2. 프록시 설정 대화 상자의 예외 필드에 다음을 입력합니다.
    
    - `localhost`
    - 동일한 클러스터에 있는 다른 Tableau Server 컴퓨터의 서버 호스트 이름과 IP 주소도 입력합니다.
    
    세미콜론을 사용하여 항목을 구분합니다.
3. 프록시 설정 대화 상자 및 LAN 설정 대화 상자를 닫습니다.
4. 인터넷 속성 대화 상자에서 확인을 클릭하여 설정을 적용합니다.

컴퓨터에 로그인한 상태에서 다음 단계를 계속합니다.

#### 4단계: 프록시 설정이 Windows 환경 변수와 충돌하지 않는지 확인

일부 조직은 정방향 프록시 설정을 Windows 운영 체제의 환경 변수로 구성합니다.Tableau Server를 실행하는 컴퓨터에 이러한 설정이 구성되어 있는 경우 여기서 완료한 구성과 충돌하지 않는지 확인해야 합니다.

Tableau Server에서 ATR 라이선스를 사용하는 경우 이 확인이 중요합니다.ATR 라이선스는 Tableau Server 버전 2021.4 이상에서 기본적으로 사용됩니다.

1. Tableau Server를 실행하는 컴퓨터에서 검색 상자에 "고급 시스템 설정"을 입력한 다음 Enter 키를 눌러 **시스템 속성** 대화 상자를 엽니다.
2. **고급** 탭에서 **환경 변수**를 클릭합니다.
3. **시스템 변수** 필드를 스크롤합니다.
    
    `http_proxy` 또는 `https_proxy`가 지정되어 있으면 값이 이전 단계에서 구성한 프록시 서버 주소와 충돌하지 않는지 확인합니다.
    
    - 기존 설정이 충돌하지 않는 경우 "5단계: 프록시 구성 테스트"로 이동합니다.
    - 기존 설정이 충돌하는 경우 `no_proxy`라는 이름의 새 변수를 만들고 다음을 입력합니다.
        
        - 호스트 이름
        - IP 주소
        
        예를 들어 `localhost,192.168.0.10`입니다.자세한 내용은 Microsoft MSDN 문서, [환경 변수 설정](https://msdn.microsoft.com/ko-kr/library/hh272656\(v=vs.120\).aspx)을 참조하십시오.
4. **확인**을 클릭합니다.

#### 5단계: WinHTTP 프록시 설정이 Windows LAN 설정과 충돌하지 않는지 확인

Server ATR을 사용하도록 설정한 경우(Tableau Server 2021.4 이상에서는 기본적으로 사용됨) WinHTTP 프록시가 구성되어 있고 Windows LAN 설정과 충돌하지 않는지 확인해야 합니다.

1. '서비스 계정' 서비스 계정을 사용하여 Tableau Server가 설치되었거나 설치될 컴퓨터에 로그온합니다.
2. 명령 프롬프트를 열고 다음 명령을 사용하여 현재 구성을 확인합니다.
    
    `netsh winhttp show proxy`
3. 다음 방법 중 하나를 사용하여 WinHTTP에 대한 프록시를 구성합니다.
    
    - Windows LAN 설정에서 구성을 가져오는 경우 다음 명령을 사용합니다.
        
        `netsh winhttp import proxy source=ie`
    - 다음 명령을 사용하여 WinHTTP 프록시를 개별적으로 구성합니다.
        
        `netsh winhttp set proxy _<proxy server>__<proxy bypass list>_`
    
    자세한 내용은 Microsoft 웹 사이트에서 [netsh 명령을 사용하여 수동으로 프록시 서버 구성](https://docs.microsoft.com/ko-kr/microsoft-365/security/defender-endpoint/configure-proxy-internet?view=o365-worldwide#configure-the-proxy-server-manually-using-netsh-command)을 참조하십시오.
4. 프록시 설정이 다른 Windows 프록시 구성과 충돌하지 않는지 확인합니다.

#### 6단계: 프록시 구성 테스트

새 구성을 테스트하려면 '서비스 계정' 서비스 계정으로 Tableau Server 컴퓨터에 로그인한 상태에서 웹 브라우저를 열고 다음 Tableau URL을 테스트합니다.

[`https://mapsconfig.tableau.com/v1/config.json`](https://mapsconfig.tableau.com/v1/config.json)[`https://api.mapbox.com/`](https://api.mapbox.com/)에서 json 파일을 다운로드하라는 메시지가 나타납니다.

#### 7단계: 로컬 관리자 그룹에서 '서비스 계정' 서비스 계정 제거

프록시 설정을 테스트한 후 로컬 관리자 그룹에서 '서비스 계정' 서비스 계정을 제거합니다.'서비스 계정' 서비스 계정을 관리자 그룹에 남겨 두면 '서비스 계정' 서비스 계정의 사용 권한이 불필요하게 상승하여 보안에 위험이 될 수 있습니다.

Tableau Server를 다시 시작하여 모든 변경 내용이 구현될 수 있도록 합니다.

## 서버 장애 보고 프로그램

조직에서 프록시 서버를 사용하여 인터넷에 연결하는 경우 Tableau Server의 장애 보고 프로그램을 프록시를 사용하도록 구성해야 합니다.이미 프록시를 사용하도록 Tableau Server를 구성한 경우에도 서버 장애 보고 프로그램을 별도로 구성해야 합니다.서버 장애 보고 프로그램의 프록시를 구성하려면 [서버 장애 보고 프로그램 구성](https://help.tableau.com/current/server/ko-kr/crashdata_server_config_keys.htm)을 참조하십시오.

## Tableau Server의 역방향 프록시 및 부하 분산 장치 작동 원리

역방향 프록시 및 부하 분산 장치는 외부(인터넷) 클라이언트의 요청을 수신하여 Tableau Server에 전달하는 서버입니다.이러한 솔루션을 사용하면 특정 Tableau Server의 개별 IP 주소를 인터넷에 공개하지 않고 인터넷에서 Tableau Server를 사용할 수 있습니다.이들은 인증 및 통과 기기 역할도 하므로 회사 밖의 사용자가 연결할 수 있는 위치에 데이터가 저장되지 않습니다.PCI, HIPAA, SOX 같은 다양한 개인정보취급방침이 적용되는 조직인 경우 이 요구 사항이 중요할 수 있습니다.

다음 다이어그램에서는 클라이언트가 역방향 프록시 및/또는 부하 분산 장치(LB)를 사용하도록 구성된 Tableau Server에 요청을 수행할 때 따르게 되는 통신 경로를 보여줍니다.

![컴퓨터, 클라우드, 서버 간의 데이터 흐름을 보여주는 다이어그램입니다.](/tableau/current/ko-kr/server/ko-kr/Img/everybody_client_access_reverse_proxy.PNG)

1. 외부 클라이언트가 Tableau Server 연결을 초기화합니다.클라이언트에서는 역방향 프록시 서버/LB가 구성된 공개 URL을 사용합니다(예: `https://tableau.example.com`).(클라이언트는 역방향 프록시/LB에 액세스하는 것을 모릅니다.)
2. 역방향 프록시는 이 요청을 매핑하고 Tableau Server에 요청을 전달합니다.일부 시나리오에서는 Tableau Server에 요청을 전달하기 위한 사전 조건으로 SSL/TLS를 사용하여 클라이언트를 인증하도록 역방향 프록시를 구성할 수 있습니다.
3. Tableau Server가 요청을 가져와 역방향 프록시/LB로 응답을 보냅니다.
4. 역방향 프록시/LB가 클라이언트로 콘텐츠를 전달합니다.클라이언트가 연결되어 있는 동안 Tableau Server와 상호 작용하게 되고 통신이 중간 서버를 통과했는지 알 방법이 없습니다.

## TLS/SSL

게이트웨이 시나리오에 따라 네트워크 외부의 모든 트래픽에 대해 TLS/SSL을 사용하도록 역방향 프록시 및 부하 분산 서버를 구성하는 것을 고려해야 합니다.이렇게 하면 개인 정보 보호, 콘텐츠 무결성 및 인증을 보장할 수 있습니다.인터넷 게이트웨이와 Tableau Server 사이의 트래픽을 보호하기 위해 다른 보안 수단을 배포하지 않는 경우 게이트웨이 프록시와 Tableau Server 사이에 SSL을 구성하는 것이 좋습니다.내부 또는 자체 서명된 인증서를 사용하여 Tableau Server와 다른 내부 컴퓨터 간의 트래픽을 암호화할 수 있습니다.

## Mobile 액세스

Tableau Server는 Tableau Mobile 세션에 대한 모든 HTTP 응답에 X-헤더를 추가합니다.기본적으로 대부분의 프록시 솔루션에서는 X-헤더가 유지됩니다.사용하는 게이트웨이 솔루션에서 X-헤더가 유지되지 않는 경우 Mobile 클라이언트 세션에 대한 모든 HTTP 응답에 `X-Tableau: Tableau Server` 헤더를 유지하도록 프록시 서버 및 부하 분산 장치를 구성해야 합니다.

게이트웨이에서 인증을 구성한 경우 프록시 서버/LB가 Tableau Mobile HTTP 요청에 HTTP 302 응답으로 응답해야 합니다.302에는 ID 공급자 로그인 페이지로의 리디렉션이 포함되어야 합니다.302 인증 순서를 설명하는 다이어그램을 보려면 Tableau 커뮤니티에서 [Tableau Mobile Authentication Sequence](https://community.tableau.com/s/question/0D54T00000G54tDSAR/tableau-mobile-reverse-proxy-authentication-sequence)(Tableau Mobile 인증 순서)를 참조하십시오.

## 역방향 프록시, 부하 분산 장치 및 사용자 인증

Tableau Server는 항상 사용자를 인증합니다.따라서 조직의 게이트웨이에서 인바운드 연결을 인증하는 경우에도 Tableau Server는 사용자를 인증합니다.

하지만 모든 클라이언트가 게이트웨이 솔루션을 포함하는 사용자 인증을 지원하는 것은 아닙니다.

- 지원되는 웹 브라우저의 경우 SAML, OpenID Connect, Kerberos, Trusted Tickets 또는 역방향 프록시/LB를 포함하는 수동 인증을 사용할 수 있습니다.
- Tableau Mobile은 SAML 또는 역방향 프록시/LB를 포함하는 수동 인증을 지원합니다.Tableau Mobile의 iOS 버전은 추가적으로 역방향 프록시/LB를 포함하는 Kerberos를 지원합니다.여기에도 위와 동일한 추천 항목이 적용됩니다.
- Tableau Prep은 역방향 프록시 또는 부하 분산 장치를 포함하는 인증을 지원하지 않습니다.원격 액세스의 경우 VPN 솔루션을 사용하거나 Tableau Prep의 트래픽을 인증을 위해 Tableau Server로 직접 라우팅하도록 게이트웨이 서비스를 구성합니다.
- Tableau Desktop은 트래픽이 최종 인증을 위해 Tableau Server로 라우팅되기 전에 인증 모듈이 역방향 프록시에서 사전 인증을 수행하는 것을 조건으로 역방향 프록시 인증을 지원합니다.자세한 내용은 _Tableau Server 엔터프라이즈 배포 가이드_의 [5부 - 웹 계층 구성](https://help.tableau.com/current/guides/enterprise-deployment/ko-kr/edg_part5.htm)과 [독립 게이트웨이로 인증 모듈 구성](https://help.tableau.com/current/server/ko-kr/server_tsig_configure_auth_mod.htm)을 참조하십시오.

조직에서 Active Directory를 사용하여 인증하는 경우:

- 자동 로그온 사용이 있는 Active Directory(SSPI)는 역방향 프록시를 통해 지원되지 않습니다.
- Kerberos를 사용하도록 Tableau Server를 구성하기 전에 Tableau Server에서 역방향 프록시를 구성해야 합니다.자세한 내용은 [Kerberos 구성](https://help.tableau.com/current/server/ko-kr/config_kerberos.htm)을 참조하십시오.

## 역방향 프록시 서버 및/또는 부하 분산 장치를 사용하도록 Tableau Server 구성

Tableau Server를 구성하기 전에 프록시 서버 구성과 관련된 다음과 같은 정보를 수집해야 합니다.Tableau Server를 구성하려면 `tsm configuration set` 명령을 사용합니다.수집해야 하는 정보는 `tsm`을 실행할 때 필요한 옵션에 따라 다릅니다.

다음 tsm 옵션의 대부분은 부하 분산 장치 뒤에서 작동하는 Tableau Server 배포를 구성하는 데에도 사용됩니다.자세한 내용은 [부하 분산 장치 추가](https://help.tableau.com/current/server/ko-kr/distrib_lb.htm)를 참조하십시오.

<table class="simple-table"><colgroup><col style="width: 25%;"><col style="width: 50%;"><col style="width: 25%;"></colgroup><thead><tr><th>항목</th><th>설명</th><th>해당하는 <code>tsm configuration set</code> 옵션</th></tr></thead><tbody><tr><td style="font-weight: normal;"><span style="font-weight: normal;">IP 주소</span> 또는 <code>CNAME</code></td><td><p>이 옵션에는 IP&nbsp;주소나 CNAME을 입력할 수 있습니다.</p><p>프록시 및 부하 분산 장치 서버의 공용 IP 주소입니다.IP&nbsp;주소는 IPv4 형식(예: <code>203.0.113.0</code>)이어야 하며 정적 IP여야 합니다.</p><p>정적 IP를 제공할 수 없거나 클라우드 프록시 또는 외부 부하 분산 장치를 사용하는 경우 클라이언트가 Tableau Server에 연결할 때 사용할 CNAME(정규 이름) DNS 값을 지정할 수 있습니다.이 CNAME 값은 역방향 프록시 솔루션에서 Tableau Server와 통신하도록 구성되어야 합니다.</p></td><td><code>gateway.trusted</code></td></tr><tr><td>FQDN</td><td>Tableau Server에 연결하기 위해 사용하는 정규화된 도메인 이름(예: <code>tableau.example.com</code>).Tableau Server는 이 옵션에 대해 컨텍스트 전환을 지원하지 않습니다.예를 들어 <code>example.com/tableau</code> URL은 지원되지 않습니다.</td><td><code>gateway.public.host</code></td></tr><tr><td>비FQDN</td><td>프록시 또는 LB 서버의 모든 하위 도메인 이름입니다.예를 들어 <code>tableau.example.com</code>에서 하위 도메인 이름은 <code>tableau</code>입니다.</td><td><code>gateway.trusted_hosts</code></td></tr><tr><td>별칭</td><td>프록시 또는 LB 서버에 대한 공용 대체 이름입니다.대부분의 경우 별칭은 CNAME 값을 사용하여 지정됩니다.<code>bigbox.example.com</code>과 <code>ftp.example.com</code> 및 <code>www.example.com</code> CNAME 항목을 포함하는 프록시 서버를 예로 들 수 있습니다.</td><td><code>gateway.trusted_hosts</code></td></tr><tr><td>포트</td><td>클라이언트에서 역방향 프록시 서버로 이동하는 트래픽에 대한 포트 번호입니다.</td><td><p><code>gateway.public.port</code></p></td></tr></tbody></table>

Tableau Server의 분산 설치를 사용하는 경우 클러스터의 초기 노드에서 다음 `tsm` 명령을 실행하십시오.

1. 다음 명령을 입력하여 클라이언트가 프록시 및/또는 LB 서버를 통해 Tableau Server에 접속할 때 사용하는 FQDN을 설정합니다. 여기서 `name`은 FQDN입니다.
    
    `tsm configuration set -k gateway.public.host -v "_name_"`
    
    예를 들어 브라우저에 `https://tableau.example.com`을 입력하여 Tableau Server에 연결하는 경우 이 명령을 입력합니다.
    
    `tsm configuration set -k gateway.public.host -v "tableau.example.com"`
2. 다음 명령을 입력하여 프록시 및/또는 LB 서버의 주소 또는 CNAME을 설정합니다. 여기서 `server_address`는 IPv4 주소 또는 CNAME 값입니다.
    
    `tsm configuration set -k gateway.trusted -v "_server_ip_address_"`
    
    여러 개의 프록시 서버 및/또는 LB 서버를 사용하는 경우 여러 IPv4 주소를 쉼표로 구분하여 입력합니다.IP 범위는 지원되지 않습니다.Tableau Server의 시작 및 초기화를 개선하려면 `gateway.trusted`의 항목 수를 최소화하십시오.
3. 다음 명령을 입력하여 정규화된 도메인 이름, 정규화되지 않은 도메인 이름, 별칭 등과 같은 프록시/LB 서버에 대한 대체 이름을 지정합니다.둘 이상의 이름이 있는 경우 쉼표로 이름을 구분합니다.
    
    `tsm configuration set -k gateway.trusted_hosts -v "_name1_, _name2_, _name3_"`
    
    예:
    
    `tsm configuration set -k gateway.trusted_hosts -v "proxy1.example.com, proxy1, ftp.example.com, www.example.com"`
4. 프록시 서버가 SSL을 사용하여 인터넷과 통신하는 경우 다음 명령을 실행하여 역방향 프록시 서버에 포트 80이 아닌 포트 443이 사용됨을 Tableau에 알려 줍니다.
    
    `tsm configuration set -k gateway.public.port -v 443`
    
    **참고**: 프록시 서버가 SSL을 사용하여 Tableau Server와 통신하는 경우 Tableau Server에서 SSL을 구성하고 사용하도록 설정해야 합니다.
5. 다음 명령을 입력하여 구성 변경을 커밋합니다.
    
    `tsm pending-changes apply`
    
    보류 중인 변경 내용을 적용하려면 서버를 다시 시작해야 하는 경우 `pending-changes apply` 명령은 서버가 다시 시작됨을 알리는 메시지를 표시합니다. 서버가 중지된 경우에도 이 메시지가 표시되지만 이 경우 다시 시작은 없습니다. `--ignore-prompt` 옵션을 사용하여 이 메시지를 표시하지 않을 수 있지만 다시 시작 동작은 변경되지 않습니다. 변경 내용을 적용해도 다시 시작할 필요가 없는 경우 메시지 없이 변경 내용이 적용됩니다. 자세한 내용은 [tsm pending-changes apply](https://help.tableau.com/current/server/ko-kr/cli_pending-changes.htm#pending-changes-apply)를 참조하십시오.

## Tableau Server에서 작동하도록 역방향 프록시 또는 부하 분산 서버 구성

클라이언트가 역방향 프록시 또는 부하 분산 장치를 통해 Tableau Server에 액세스하는 경우 특정 메시지 헤더가 보존(또는 추가)되어야 합니다.구체적으로, 메시지 체인의 모든 서버는 `gateway.trusted` 및 `gateway.trusted_hosts` 설정에 표시되어야 합니다.

다음 그래픽은 프록시 서버가 Tableau Server와 직접 통신하는 단일 홉 메시지 체인에 대한 예제 헤더를 보여 줍니다.

![프록시를 통해 클라이언트에서 Tableau로의 데이터 흐름을 보여주는 다이어그램입니다.](/tableau/current/ko-kr/server/ko-kr/Img/everybody_client_access_config.png)

다음 그래픽은 메시지가 두 개의 프록시 서버를 통과한 후 Tableau Server에 연결하는 다중 홉 메시지 체인에 대한 예제 헤더를 보여 줍니다.

![클라이언트에서 두 개의 프록시를 거쳐 서버로 전달되는 헤더의 다이어그램입니다.](/tableau/current/ko-kr/server/ko-kr/Img/proxy_reverse_headers.png)

다음 표에서는 이러한 헤더의 정의 및 관련된 Tableau Server 구성 설정을 설명합니다.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 25%;"><col style="width: 50%;"><col style="width: 25%;"></colgroup><tbody><tr><td style="font-weight: bold;">헤더</td><td><b>설명</b></td><td><b>관련된 Tableau Server 설정</b></td></tr><tr><td><code>REMOTE_ADDR</code> 및 <code>X-FORWARDED-FOR</code>(<code>XFF</code>)</td><td>Tableau Server에서 요청의 원본 IP 주소를 확인하는 데 사용됩니다.<code>X-FORWARDED-FOR</code> 헤더에는 Tableau Server에 대한 IP 주소 체인이 연결이 발생한 순서로 표시되어야 합니다.</td><td><code>gateway.trusted</code>에 설정한 IP 주소는 <code>REMOTE_ADDR</code>에 제공된 IP와 일치해야 합니다. <code>gateway.trusted</code>에 여러 주소를 설정한 경우 그 중 하나가 <code>REMOTE_ADDR</code>에 제공된 IP와 일치해야 합니다.</td></tr><tr><td><code>HOST</code> 및 <code>X-FORWARDED&nbsp;HOST</code>(<code>XFH</code>)</td><td>Tableau Server가 클라이언트에 회신할 때 Tableau Server에 대한 절대 링크를 생성하는 데 사용됩니다.<code>X-FORWARDED-HOST</code> 헤더에는 Tableau Server에 대한 호스트 이름이 연결이 발생한 순서로 표시되어야 합니다.</td><td><code>X-FORWARDED-HOST</code> 헤더에 표시된 호스트 이름은 <code>gateway.trusted_hosts</code>에서 지정한 호스트 이름에 포함되어야 합니다.</td></tr><tr><td><code>X-FORWARDED-PROTO</code>(<code>XFP</code>)</td><td>이 헤더는 클라이언트에서 프록시로 이동하는 트래픽에 SSL을 사용하지만 프록시에서 Tableau Server로 이동하는 트래픽에는 사용하지 않는 경우 필요합니다.<p><code> X-FORWARDED-PROTO</code> 헤더는 메시지 경로의 각 홉에서 HTTP 또는 HTTPS가 유지되지 않는 시나리오에서 중요합니다.예를 들어 역방향 프록시에서는 외부 요청에 대해 SSL을 요구하지만 역방향 프록시와 Tableau Server 사이의 트래픽은 SSL을 사용하도록 구성되지 않은 경우 <code>X-FORWARDED-PROTO</code> 헤더가 필요합니다.일부 프록시 솔루션은 자동으로 <code>X-FORWARDED-PROTO</code> 헤더를 추가하지만 그렇지 않은 솔루션도 있습니다.최종적으로, 프록시 솔루션에 따라 포트 443에서 포트 80으로 요청을 변환하도록 포트 전달을 구성해야 할 수 있습니다.</p><p>관련 KB 문서: <a href="https://help.salesforce.com/s/articleView?id=001474173&amp;type=1" target="_blank">업그레이드한 후 SAML에서 "로그인할 수 없음" 및 "잘못된 사용자 이름 또는 암호" 오류 발생(영어)</a></p></td><td><p>역방향 프록시에 대한 포트 구성(클라이언트에서 오는 인바운드 연결 및 Tableau Server로 향하는 아웃바운드 연결)을 해당하는 매개 변수인 <code>gateway.public.port</code>(클라이언트가 프록시에 연결할 때 사용하는 포트)에 지정해야 합니다.</p><p>프록시 서버가 SSL을 사용하여 Tableau Server와 통신하는 경우 Tableau Server에서 SSL을 구성하고 사용하도록 설정해야 합니다.</p></td></tr></tbody></table>

## 역방향 프록시 및 부하 분산 장치 구성 검증

게이트웨이와 Tableau Server 간 구성의 유효성을 확인하려면 Tableau Server 웹 작성 또는 Tableau Desktop을 사용하여 통합 문서 및 데이터 원본을 게시합니다.인터넷에서 웹 브라우저를 통해 Tableau Server에 연결하는 경우 [권장 브라우저](https://www.tableau.com/ko-kr/products/techspecs#server)를 사용하는지 확인하십시오.기존 데이터 원본을 사용하는 통합 문서와 게시된 데이터 원본을 사용하는 통합 문서를 게시하고 봅니다.Tableau Server에 최종 사용자로 연결하는 방법에 익숙해지려면 아래 링크를 참조하십시오.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 65%;"><col style="width: 35%;"></colgroup><tbody><tr><th>작업</th><th>설명서</th></tr><tr><td>웹 작성의 개요입니다.</td><td><a href="https://help.tableau.com/current/pro/desktop/ko-kr/web_author_home.htm" target="_blank">웹에서 Tableau 사용</a></td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 또는 웹 브라우저에서 Tableau Server에 로그인합니다.</td><td><a href="https://help.tableau.com/current/pro/online/windows/ko-kr/sign_in_server.htm" target="_blank">Tableau Server 또는 Online에 로그인</a></td></tr><tr><td>통합 문서를 Tableau Server에 게시합니다.</td><td><a href="https://help.tableau.com/current/pro/desktop/ko-kr/publish_workbooks_howto.htm" target="_blank">통합 문서 게시</a></td></tr><tr><td>데이터 원본을 게시합니다.</td><td><a href="https://help.tableau.com/current/pro/desktop/ko-kr/publish_datasources.htm" target="_blank">데이터 원본 게시</a></td></tr><tr><td>Tableau Server에서 통합 문서를 엽니다.</td><td><a href="https://help.tableau.com/current/pro/desktop/ko-kr/environ_workbooksandsheets_workbooks.htm#open-from-server" target="_blank">서버에서 통합 문서 열기</a></td></tr><tr><td>서버에서 로그아웃합니다(Desktop 사용).</td><td><a href="https://help.tableau.com/current/pro/online/windows/ko-kr/sign_in_server.htm" target="_blank">Tableau Server 또는 Online에 로그인</a></td></tr><tr><td>웹 브라우저에서 통합 문서를 다운로드합니다.</td><td><a href="https://help.tableau.com/current/pro/desktop/ko-kr/export.htm" target="_blank">통합 문서 다운로드</a></td></tr><tr><td>tabcmd(비서버 클라이언트에서)가 작동하는지 확인합니다.</td><td><a href="https://help.tableau.com/current/server/ko-kr/tabcmd.htm">tabcmd</a></td></tr></tbody></table>

## 관련 항목

- [Tableau Desktop 인터넷 액세스 요구 사항](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_proxy.htm)
- [부하 분산 장치 추가](https://help.tableau.com/current/server/ko-kr/distrib_lb.htm)