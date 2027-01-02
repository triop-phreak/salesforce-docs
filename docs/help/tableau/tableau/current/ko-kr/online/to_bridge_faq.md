---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aa66441b4a93c5ecef86ee87122fafe214b7dc0dc00c16b8d2572a0e45babc39
title: Tableau Bridge FAQ
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/to_bridge_faq.md
canonical_url: https://help.tableau.com/current/online/ko-kr/to_bridge_faq.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a4d9e41427d2d54ac0711b145067265a3f4d2d5752a5ff09204e3424b1de5127
description: Frequently asked questions about Tableau Bridge.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Bridge FAQ

Tableau Bridge에 대해 자주 묻는 질문에 대한 답변을 확인해보십시오.

## Bridge 기초

### Tableau Bridge란?

Tableau Bridge는 네트워크의 컴퓨터에서 실행되는 프록시 클라이언트로, 사설망 데이터를 Tableau Cloud에 연결하는 데 사용됩니다. Bridge는 조직의 방화벽 뒤에 설치됩니다. Bridge는 데이터로부터 Tableau Cloud로 설정된 안전한 아웃바운드 연결을 통해 온프레미스 및 가상 클라우드(퍼블릭 클라우드 내에서 호스팅되는 격리된 프라이빗 클라우드) 데이터에 액세스할 수 있습니다.

[Tableau Bridge 사용](https://help.tableau.com/current/online/ko-kr/data_fresh_sync_section.htm)을 참조하십시오.

### Tableau Bridge의 용도는 무엇입니까?

온프레미스 또는 방화벽 뒤의 가상 클라우드에 있는 데이터의 일부 또는 전부를 사용하는 경우 Bridge를 사용하여 데이터를 안전하게 액세스하고 Tableau Cloud에 연결할 수 있습니다. 액세스할 수 있는 데이터는 사설망의 .csv 파일이거나 데이터 웨어하우스에 저장된 데이터일 수 있습니다.

또한 Bridge는 데이터를 최신 상태로 유지합니다. 데이터 수정 시 새로 고쳐야 하는 비주얼리제이션이 있는 경우 Bridge는 자동으로 추출을 새로 고치거나 실시간 쿼리를 온프레미스 데이터 원본에 전달하여 Tableau Cloud의 데이터를 최신 상태로 유지할 수 있습니다.

### Tableau Bridge의 가격은 얼마입니까?

Tableau Bridge는 Tableau Cloud과 함께 사용 및 지원되는 무료 클라이언트입니다.

### Tableau Bridge의 지원되는 OS 시스템 및 최소 하드웨어 요구 사항은 무엇입니까?

Bridge는 Windows 64비트 컴퓨터 및 Linux에서 지원됩니다. Linux용 Bridge의 경우 사용자 지정된 Docker 이미지를 생성해야 합니다. 최소 하드웨어 요구 사항에 대한 자세한 내용은 [권장 소프트웨어 및 하드웨어](https://help.tableau.com/current/online/ko-kr/to_bridge_scale.htm#system)를 참조하십시오.

### 각 Tableau Cloud 사이트에 별도의 Tableau Bridge를 설치해야 합니까?

예. Tableau Bridge는 한 번에 한 Tableau Cloud 사이트에만 연결할 수 있습니다. 방화벽 뒤의 전용 가상 컴퓨터에 Bridge 클라이언트를 설치하여 다른 응용 프로그램과 리소스 경합을 벌이지 않도록 하는 것이 좋습니다. 컴퓨터에 클라이언트를 하나만 설치할 수 있습니다. 자세한 내용은 [Bridge 설치](https://help.tableau.com/current/online/ko-kr/to_bridge_install.htm)를 참조하십시오.

### Tableau Cloud에서 직접 데이터에 연결할 수 있는 경우에도 Bridge를 사용할 수 있습니까?

Tableau Cloud에서 데이터에 직접 액세스할 수 있는 경우 Bridge를 사용할 필요가 없습니다. Bridge는 프록시 역할을 하며, 처리량에 따라 Bridge가 데이터 원본에 직접 연결하는 것보다 느릴 수 있습니다.

### Bridge는 어떻게 설치합니까?

(Windows) [다운로드](https://www.tableau.com/ko-kr/support/releases/bridge?_ga=2.221107416.1990179398.1663001829-720568525.1657234993) 페이지에서 설치 프로그램을 다운로드하고 [Bridge 설치](https://help.tableau.com/current/online/ko-kr/to_bridge_install.htm) 지침을 따르면 됩니다. [권장 소프트웨어 및 하드웨어](https://help.tableau.com/current/online/ko-kr/to_bridge_scale.htm#system)를 참조하십시오.[](https://help.tableau.com/current/online/ko-kr/to_bridge_scale.htm#system)

(Linux) Linux용 Bridge를 사용하려면 사용자 지정된 Docker 이미지를 만들고 RPM 패키지를 설치한 다음 컨테이너 이미지 내부에서 Bridge를 실행해야 합니다.

## 보안

### Bridge는 데이터를 어떻게 보호합니까?

Bridge와 Tableau Cloud 간의 모든 트래픽은 TLS를 사용하여 보호됩니다. Bridge는 초기 아웃바운드 연결을 설정합니다. 모든 통신은 포트 80과 443을 사용하여 방화벽 뒤에서 시작됩니다. 초기 아웃바운드 연결 후 통신은 양방향 통신입니다. Tableau Bridge의 전송 데이터는 암호화됩니다. Bridge는 콘텐츠에 사용된 연결 유형에 따라 다음 프로토콜을 사용합니다.

- 라이브 연결 및 Bridge 새로 고침 일정을 사용하는 추출 새로 고침의 경우 보안 WebSocket(wss://)이 사용됩니다.
- Bridge(레거시) 일정을 사용하는 추출 새로 고침의 경우 HTTP Secure(https://)가 사용됩니다.

데이터를 Tableau Cloud에만 전송하려면 Bridge 클라이언트의 아웃바운드 연결에 도메인 기반 필터링(정방향 프록시 필터링)을 구현하면 됩니다.

[Bridge 보안](https://help.tableau.com/current/online/ko-kr/to_bridge_security.htm)을 참조하십시오.

### 데이터를 보호하는 다른 방법이 있습니까?

허용 목록을 사용하여 데이터에 액세스할 수 있는 사이트를 구별하고 목록에 포함되지 않은 사이트를 제외할 수 있습니다. Amazon Athena, Redshift, Azure SQL Database, Google Cloud SQL과 같은 일부 데이터 원본은 항상 "클라우드 네이티브"입니다. 이 경우 Tableau Cloud은 기본 커넥터를 사용할 때 기본적으로 IP 허용 목록 기능을 통해 직접 연결합니다.

데이터가 사설 서브넷에서 인터넷과 격리되어 있는 경우 Tableau Bridge가 "클라우드 네이티브" 데이터 원본과 연동되도록 구성할 수 있습니다(따라서 IP 허용 목록 기능은 옵션이 아님).

### 필요한 사용 권한은 무엇입니까?

- Tableau Bridge 클라이언트 및 데이터와 연결된 사이트에 로그인하는 데 사용된 Tableau Cloud 계정에 액세스할 수 있어야 합니다.
- Bridge 클라이언트를 풀(기본 풀 또는 명명된 풀)에 할당하려면 사이트 관리자 Creator 또는 사이트 관리자 Explorer 역할이 필요합니다.
- 새로 고침 추출을 실행하려면:
    - Bridge 새로 고침 일정의 경우 사용자에게 Creator 또는 Explorer(게시 가능)가 필요합니다. 사이트 관리자가 Bridge 클라이언트를 올바로 설정해야 합니다.
    - Bridge 레거시 일정의 경우 특정 Bridge 클라이언트에 일정을 할당해야 하므로 사용자는 해당 Bridge 클라이언트의 소유자이거나(고객이 Creator 또는 Explorer(게시 가능) 사용 권한만 있는 경우) 사이트 관리자여야 합니다.
- 가상 연결을 게시하고 Bridge로 데이터를 새로 고치려면 Creator 또는 Explorer(게시 가능) 역할과 Data Management 라이선스가 필요합니다.
- (Windows) Bridge를 실행 중인 Windows 계정에는 연결 중인 모든 데이터 원본에 대한 액세스 권한이 있어야 합니다.
- (Windows) Windows 사용자 계정은 서비스 모드에서 클라이언트를 실행하려면 로컬 관리자 그룹의 멤버여야 합니다. 사용자가 로컬 관리자가 아닌 경우 응용 프로그램 모드에서 Bridge 클라이언트를 실행할 수 있지만 Windows 컴퓨터에 로그인한 상태로 있어야 합니다.

### 데이터에 액세스할 때 사용되는 자격 증명은 무엇입니까?

Bridge 레거시 일정이 포함된 추출의 경우 액세스 정보가 Bridge 클라이언트에 내장되어야 합니다. Bridge 클라이언트 소유자는 Windows 컴퓨터에 로그인하여 자격 증명을 수동으로 입력해야 합니다. 그래야 데이터베이스 자격 증명이 Windows 자격 증명 관리자를 사용하는 컴퓨터에 저장됩니다.

Bridge 새로 고침 일정의 경우 Tableau Cloud에서 게시된 데이터 원본에 대한 자격 증명을 내장할 수 있습니다.

Windows 인증을 통해 데이터 원본에 액세스하는 경우 포함할 자격 증명이 없지만 Bridge가 실행 중인 Windows 계정에는 원본 데이터베이스에 대한 액세스 권한이 있어야 합니다.

Tableau Bridge는 OAuth를 사용하는 사설 데이터와 OAuth를 사용하는 공용 데이터(사설 데이터에 조인된 공용 데이터)에 연결할 때 OAuth를 지원합니다. OAuth는 저장된 자격 증명이나 관리되는 키 체인 커넥터를 모두 지원하며, 기능 유형은 사용하는 커넥터에 따라 다릅니다. Bridge는 OAuth 인증을 사용하는 데이터 원본에 대한 라이브 및 추출 새로 고침을 모두 지원합니다.

**참고**: OAuth 연결을 위한 일회용 새로 고침 토큰(일회성 새로 고침 토큰, 순환식 새로 고침 토큰 또는 새로 고침 토큰 순환이라고도 함) 지원 기능은 Tableau Cloud 2025.2(2025년 여름) 릴리스에서 추가되었으며, Tableau Server 2025.3 릴리스에서도 추가되었습니다(데이터 원본 공급자의 IDP가 토큰을 지원하는 경우). 이러한 기능은 Tableau Cloud에 대한 Tableau Bridge 연결에서는 아직 지원되지 않습니다. 연결에 외부 OAuth 구성을 사용하는 경우 자세한 내용은 GitHub에서 [OAuth 구성 및 사용 설명서(영문)](https://tableau.github.io/connector-plugin-sdk/docs/oauth "OAuth 구성 문서")를 참조하십시오.

Tableau Bridge는 Kerberos를 사용하는 Windows 통합 인증을 지원합니다. [Windows 통합 인증](https://learn.microsoft.com/ko-kr/aspnet/web-api/overview/security/integrated-windows-authentication)을 참조하십시오. 그러나 Bridge는 Kerberos를 독립 실행형 인증 메커니즘으로 사용하는 연결을 지원하지 않습니다.

### 다단계 인증 요구 사항은 무엇입니까?

Tableau 인증을 통해 MFA(다단계 인증)를 사용하도록 설정하면 Tableau Bridge 클라이언트가 자동으로 실행될 수 있도록 사이트에서 연결된 클라이언트 옵션을 사용하도록 설정해야 하며, 사용하도록 설정된 경우 Tableau 인증과 함께 다단계 인증을 지원해야 합니다. 연결된 클라이언트가 사이트에서 사용되지 않도록 설정된 경우 Bridge는 Tableau 사용자 이름 및 비밀번호 인증만 지원할 수 있습니다.

참고 항목: [연결된 클라이언트에서 사이트 액세스](https://help.tableau.com/current/online/ko-kr/to_connected_clients.htm#bridge)

## 연결

### Bridge는 어떤 연결 유형을 지원합니까?

**추출 연결:** 데이터 원본 또는 가상 연결이 추출을 사용하여 사설망 데이터에 연결하는 경우 Bridge를 사용하여 예약된 추출 새로 고침을 수행할 수 있습니다. [추출 연결을 위한 추가 요구 사항](https://help.tableau.com/current/online/ko-kr/to_bridge_client.htm#conn_extract)을 참조하십시오.

**라이브 연결**: Bridge는 라이브 연결을 사용하여 사설망에 연결하는 데이터 원본 또는 가상 연결을 지원합니다. 콘텐츠 소유자가 Tableau Cloud에서 직접 연결할 수 없다고 감지하는 데이터에 대한 라이브 연결을 사용하는 데이터 원본 또는 가상 연결을 게시하면 라이브 쿼리가 사용되어 콘텐츠를 최신 상태로 유지합니다. [라이브 연결을 위한 추가 요구 사항](https://help.tableau.com/current/online/ko-kr/to_bridge_client.htm#conn_live)을 참조하십시오.

Bridge가 지원할 수 있는 데이터 유형은 다음 범주 중 하나에 속합니다.

- 관계형 데이터
- 파일 데이터 - 예를 들어 Excel, 텍스트 및 통계 파일(.sas7bdat)이 여기에 포함됩니다.
- 사설 클라우드 데이터 - Amazon Redshift, Teradata 및 Snowflake가 여기에 포함됩니다. 자세한 내용은 [사설 클라우드 데이터에 연결](https://help.tableau.com/current/online/ko-kr/to_bridge_vpc.htm)을 참조하십시오.
- (제한된) JDBC 데이터
- (제한된) ODBC 데이터
- Web Data Connector 2.0 SDK. [데이터를 최신으로 유지](https://help.tableau.com/current/online/ko-kr/to_keep_data_fresh.htm)를 참조하십시오.
- 다중 연결 데이터 원본에 사용되는 데이터(즉, 교차 데이터베이스 조인이 포함된 데이터 원본) - Bridge에서 모든 커넥터를 지원하는 경우. 자세한 내용은 Tableau 기술 자료에서 [Tableau Bridge에서 교차 데이터베이스 조인 데이터 원본 새로 고침](https://kb.tableau.com/articles/HowTo/refreshing-federated-multi-connection-data-sources-on-tableau-bridge?lang=ko-kr)을 참조하십시오.

### Bridge에서 지원하지 않는 연결 유형은 무엇입니까?

지원되지 않는 커넥터:

- Microsoft Analysis Services
- Microsoft PowerPivot
- Oracle Essbase
- SAP NetWeaver Business Warehouse
- [Tableau Connector SDK](https://tableau.github.io/connector-plugin-sdk/docs/)로 구축된 일부 커넥터(.taco) 및 [Tableau Exchange](https://exchange.tableau.com/connectors)를 통해 제공되는 커넥터. [커넥터 및 데이터 유형](https://help.tableau.com/current/online/ko-kr/to_sync_local_data.htm#Connecto)을 참조하십시오.

지원되지 않는 연결 유형:

- 파일 기반 데이터에 대한 라이브 연결(excel, .csv 등)
- Google Cloud SQL, OData, Progress OpenEdge 및 Tableau 추출에 대한 라이브 연결
- 큐브 기반 데이터에 대한 모든 연결
- 가상 연결에 사용되는 Snowflake

### 브리지가 계속 실행되도록 설정할 수 있습니까?

(Windows) Bridge는 응용 프로그램 모드와 서비스 모드의 두 가지 모드로 실행할 수 있습니다. Bridge를 서비스 모드에서 실행하는 것이 좋습니다. 클라이언트가 서비스 모드로 실행되도록 설정된 경우 클라이언트가 실행되는 컴퓨터에 로그온할 필요는 없지만 컴퓨터 전원은 켜져 있어야 합니다. 기본적으로 클라이언트는 응용 프로그램 모드로 실행됩니다. 즉, 예약된 새로 고침을 완료하려면 Windows 사용자는 클라이언트가 실행되고 있는 컴퓨터에 로그온해야 합니다. 로그인 후 시스템 트레이에서 Bridge 클라이언트가 열립니다.

(Linux) Linux 기반 Bridge는 Linux의 백그라운드에서 실행되며 이는 Windows 기반 Tableau Bridge의 서비스 모드와 동일합니다.

참고 항목: [응용 프로그램 및 서비스 모드](https://help.tableau.com/current/online/ko-kr/to_bridge_client.htm#application--versus-service-mode)

### 통합 문서에 내장된 데이터 원본에 연결할 수 있나요?

예. Tableau Bridge는 내장된 데이터 원본을 사용하여 Tableau Cloud에 직접 통합 문서를 게시하는 것을 지원합니다.

## 부하 분산 및 풀링

### Bridge를 사용하여 데이터 새로 고침의 부하를 분산하려면 어떻게 해야 합니까?

사용 가능한 Bridge 클라이언트 간에 데이터 새로 고침 작업을 분산하는 풀을 구성할 수 있습니다. 풀은 도메인에 매핑됩니다. 따라서 사설망의 보호되는 도메인으로 액세스를 제한하여 특정 데이터를 최신 상태로 유지하고 보안을 유지하는 용도로 풀을 사용할 수 있습니다.

[Bridge 클라이언트 풀 구성](https://help.tableau.com/current/online/ko-kr/to_enable_bridge_live_connections.htm)을 참조하십시오.

## 확장 및 배포

### Bridge를 어떻게 확장할 수 있습니까?

처음에는 이중화를 위해 두 개 이상의 Tableau Bridge 클라이언트를 구성하는 것이 좋으며, 많은 Bridge 배포 환경에서는 데이터 새로 고침 요구 사항을 지원하기 위해 둘 이상의 Bridge 클라이언트를 필요로 합니다.

Bridge는 기본적으로 최대 10개의 동시 게시된 데이터 원본 추출 새로 고침을 지원합니다. 이 값은 워크로드와 하드웨어 요구 사항에 따라 변경될 수 있습니다. [Bridge 클라이언트 설정 변경](https://help.tableau.com/current/online/ko-kr/to_sync_change_computer_site.htm)을 참조하십시오. 사용 가능한 기간에 필요한 게시된 데이터 원본 추출 수를 결정해야 합니다. 대부분의 경우 추출 발생이 집중되는 시간대가 있습니다. 이 기간 동안 필요한 모든 추출 새로 고침을 완료하는 데 충분한 Bridge 클라이언트가 필요합니다. 예를 들어, 추출 새로 고침을 실행할 시간으로 7시간이 있는 경우 실행 기간이 4시간이면 2개의 브리지 클라이언트를 사용하는 것이 좋습니다.

Bridge는 클라이언트당 라이브 쿼리 16개를 지원합니다. 동시 사용자 수를 결정해야 합니다. 사이트 관리자가 Tableau Cloud에서 기본 제공 관리 뷰를 사용하여 라이브 연결이 있는 데이터 원본에 대한 트래픽을 모니터링할 수 있습니다. 이를 통해 라이브 연결로 특정 데이터 원본에 얼마나 자주 액세스하는지 한눈에 파악할 수 있습니다.

시범 사용 및 배포의 일환으로 시간에 따른 사용량을 모니터링해야 합니다.

참고 항목: [Bridge 배포 계획](https://help.tableau.com/current/online/ko-kr/to_bridge_scale.htm)

## 모니터링

### Bridge는 어떻게 모니터링할 수 있습니까?

[Bridge와 연결된 데이터 원본에 대한 트래픽](https://help.tableau.com/current/online/ko-kr/adminview_bridge_datasources.htm) 관리자 뷰를 사용하여 라이브 연결의 데이터 원본 사용 현황을 확인할 수 있습니다. 이 뷰를 통해 가장 많이 사용되는 데이터 원본과 자주 사용되지 않는 데이터 원본을 결정할 수 있습니다.

[Bridge 추출](https://help.tableau.com/current/online/ko-kr/adminview_bridge_extract.htm) 관리 뷰는 Tableau Bridge를 통한 최근 30일간의 새로 고침 작업을 캡처합니다. Bridge 클라이언트가 성공적으로 시작한 작업만 Bridge 추출 관리자 뷰에 레코드가 있습니다.

예약된 작업이 진행 중이거나 완료된 경우 작업 페이지에서 마우스오버하면 작업에 사용된 Bridge 클라이언트 및 풀에 대한 정보를 볼 수 있습니다.

Tableau Bridge 작업에 대한 이벤트 정보도 작업 로그에 나타납니다. 작업 로그의 site 이벤트 유형 참조 항목에서 [bridge\_job](https://help.tableau.com/current/online/ko-kr/activity_log_schema.htm#bridge-job)을 참조하십시오.