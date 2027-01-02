---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 693fe65d62d6df3a128be8336829e1940ffba1863228a7bf45f3577067088f7f
title: Bridge를 사용하여 데이터를 최신 상태로 유지
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/qs_refresh_local_data.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/qs_refresh_local_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aaad4a505951554001123e2e3872a01aee311e01761b3166a5d62168365f00f1
description: Use Tableau Bridge to keep data behind a firewall fresh in Tableau Cloud.
products:
  - Tableau Desktop
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Bridge를 사용하여 데이터를 최신 상태로 유지

Tableau Cloud에서 직접 연결할 수 없는 데이터 원본 또는 가상 연결 데이터의 경우 Tableau Bridge를 사용하여 데이터를 최신 상태로 유지할 수 있습니다. 예를 들어 데이터 원본이 방화벽 뒤에서 호스팅되는 데이터에 연결하는 경우 Bridge를 사용합니다.

**참고:** 데이터 원본이 클라우드에서 호스팅되는 기초 데이터에 연결되고 공용 인터넷에서 액세스할 수 있는 경우 연결은 Tableau Cloud에서 직접 실행됩니다.

## Bridge란

Tableau Bridge는 네트워크의 컴퓨터에서 실행되는 클라이언트 소프트웨어입니다. 이 클라이언트는 Tableau Cloud와 함께 작동하며 Tableau Cloud에서 직접 연결할 수 없는 사설망 데이터에 연결하는 데이터 원본을 최신 상태로 유지합니다. 사설 네트워크 데이터에는 온프레미스 데이터와 사설망 클라우드 데이터가 포함됩니다.

## 작동 방식

Tableau Bridge는 Excel 파일 및 SQL Server 데이터와 같은 사설망 데이터와 Tableau Cloud 간의 통로와 같은 역할을 합니다. 이 클라이언트는 암호화된 아웃바운드 연결을 통해 Tableau Cloud와 통신하여 방화벽 뒤에 있는 데이터와 Tableau Cloud 사이트 간의 연결을 사용하도록 설정합니다.

![방화벽 뒤에 있는 데이터와 Tableau Cloud 간의 연결 표시](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/bridge_basic_overview_cloud2_sz.png)

Bridge가 Tableau Cloud와 통신하는 방법에 대한 자세한 내용은 [Tableau Bridge 보안](https://help.tableau.com/current/online/ko-kr/to_bridge_security.htm)을 참조하십시오.

## 사용 가능한 대상

Tableau Cloud의 모든 인증된 사용자가 Bridge를 사용할 수 있지만 Bridge는 조직에서 다음과 같은 기능을 수행하는 사용자(사이트 관리자 및 데이터 원본 소유자)를 위해 최적화되었습니다.

**사이트 관리자** 또는 Tableau Cloud에서 사이트 관리자 또는 사이트 관리자 Creator 역할이 있는 사용자가 Bridge 클라이언트를 설치하고 관리합니다. 자세한 내용은 [Bridge 배포 계획](https://help.tableau.com/current/online/ko-kr/to_bridge_scale.htm)을 참조하십시오.

**콘텐츠 소유자** 또는 Tableau Cloud에서 Creator 또는 Explorer(게시 가능) 역할이 있는 사용자가 일반적으로 고유한 콘텐츠를 게시하고 관리합니다. 콘텐츠 소유자는 Bridge를 사용하여 Tableau Cloud와 사설망 데이터 간의 라이브 및 추출 연결을 원활하게 만듭니다.

- **라이브 연결**의 경우 데이터 원본 또는 가상 연결 게시 프로세스의 일부로 Bridge가 자동으로 검색됩니다. 라이브 연결에 대한 지원은 풀링을 통해 사용되도록 설정됩니다.
    
    **데이터 원본 정보 자세히:** 게시 프로세스 중에 라이브 연결을 사용하여 데이터 원본을 게시할 수 있는 옵션이 사용자에게 표시됩니다. 이 옵션은 네트워크 내부에서만 액세스할 수 있는 관계형 또는 클라우드 데이터베이스에 대해 라이브 연결이 지원되는 경우 사용할 수 있습니다.
    
    사용자가 데이터 원본을 게시한 후 풀에서 사용 가능한 클라이언트가 라이브 쿼리를 용이하게 합니다. 이것이 전부입니다.
    
    시작하려면 사용자가 Tableau Cloud에 데이터 원본을 게시하고 라이브 연결을 유지 관리하는 옵션을 선택합니다. 또는 통합 문서를 게시한 다음 라이브 연결을 지정합니다. 데이터 원본 게시에 대한 자세한 내용은 [라이브 연결을 사용하여 Bridge 데이터 원본 게시](https://help.tableau.com/current/online/ko-kr/to_bridge_livequery.htm)를 참조하십시오.
    
    **참고**: 사설 클라우드 데이터베이스에 연결되는 데이터 원본을 게시하는 경우 [사설 클라우드 기반 데이터 원본 게시](https://help.tableau.com/current/online/ko-kr/to_bridge_vpc.htm)에 설명된 단계에 따라 Bridge가 데이터 새로 고침 작업에 사용되는지 확인하십시오.
- **추출 연결**의 경우 사용자가 데이터 원본 또는 가상 연결에 대한 새로 고침 일정을 설정할 수 있습니다. 자세한 내용은 [Bridge 새로 고침 일정 설정](https://help.tableau.com/current/online/ko-kr/to_sync_schedule.htm)을 참조하십시오.
    
    **참고**: 사설 클라우드 데이터베이스에 연결되는 데이터 원본을 게시하는 경우 [사설 클라우드 기반 데이터 원본에 대한 일정 설정](https://help.tableau.com/current/online/ko-kr/to_bridge_vpc.htm)에 설명된 단계에 따라 Bridge를 사용하여 새로 고침 일정을 원활히 처리합니다.