---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 32a39bbb01fa047709178d923c09c98aa9eb9c3daad353932050d71b36cf047e
title: Bridge 설치
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/to_bridge_install.md
canonical_url: https://help.tableau.com/current/online/ko-kr/to_bridge_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ab0574dfb2c147ebc074d3d7a78fbbc494fa060146d9a3bc13b01a11429062f0
description: Install Tableau Bridge for use with Tableau Cloud.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Bridge 설치

Tableau Bridge는 Tableau Cloud에서 설치하여 사용할 수 있는 소프트웨어입니다. 최신 보안 및 기능 업데이트를 활용하려면 항상 최신 버전의 Bridge를 설치하십시오.

Tableau Bridge는 Windows 설치와 Docker 컨테이너용 Linux에 사용할 수 있습니다.

**참고**: OAuth 연결을 위한 일회용 새로 고침 토큰(일회성 새로 고침 토큰, 순환식 새로 고침 토큰 또는 새로 고침 토큰 순환이라고도 함) 지원 기능은 Tableau Cloud 2025.2(2025년 여름) 릴리스에서 추가되었으며, Tableau Server 2025.3 릴리스에서도 추가되었습니다(데이터 원본 공급자의 IDP가 토큰을 지원하는 경우). 이러한 기능은 Tableau Cloud에 대한 Tableau Bridge 연결에서는 아직 지원되지 않습니다. 연결에 외부 OAuth 구성을 사용하는 경우 자세한 내용은 GitHub에서 [OAuth 구성 및 사용 설명서(영문)](https://tableau.github.io/connector-plugin-sdk/docs/oauth "OAuth 구성 문서")를 참조하십시오.

## Bridge 설치 전

Bridge를 사용하는 데 제품 키가 필요하지 않습니다. Bridge 사용에는 EULA(최종 사용자 사용권 계약)가 적용됩니다. Bridge 사용자는 인증된 Tableau Cloud 사용자여야 합니다.

사용 가능한 모든 버전은 [Tableau Bridge](https://www.tableau.com/ko-kr/support/releases/bridge) 제품 다운로드 및 릴리스 정보 페이지에서 확인할 수 있습니다.

### 네트워크 액세스

Bridge는 사설망 데이터와 Tableau Cloud 간의 연결을 지원하기 때문에 인터넷을 통한 아웃바운드 연결을 수행할 수 있는 기능이 필수적입니다. 초기 아웃바운드 연결 후 통신은 양방향 통신입니다.

#### 필요한 포트

Tableau Bridge는 포트 443을 사용하여 Tableau Cloud에 대한 아웃바운드 인터넷 요청을 처리하고 포트 80을 사용하여 인증서 유효성 검사를 수행합니다.

### Tableau 및 MFA

Bridge는 MFA(다단계 인증)를 지원합니다. Tableau 및 MFA에 대한 자세한 내용은 [다단계 인증 및 Tableau Cloud 정보](https://help.tableau.com/current/online/ko-kr/security_auth.htm#mfa_requirement)를 참조하십시오.

### 데이터베이스 드라이버

Bridge는 Tableau 커넥터를 사용하여 다른 데이터베이스에 연결하여 데이터를 최신 상태로 유지합니다. 이러한 커넥터 중 일부는 드라이버가 데이터베이스와 통신해야 합니다.

클라이언트가 지원하는 커넥터에 대한 드라이버를 구하려면 Tableau 웹 사이트의 [드라이버 다운로드](http://www.tableau.com/ko-kr/support/drivers) 페이지로 이동하십시오. 운영 체제에 맞게 목록을 필터링하고 데이터 원본에 대해 나열된 지침을 사용하십시오.

## 이 섹션의 다른 문서