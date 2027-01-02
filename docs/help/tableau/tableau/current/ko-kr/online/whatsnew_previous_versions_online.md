---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dbf25db9475e19dd983ba11838aea963c9a8ff90a931d4893b9b46401eb3ff44
title: 이전 버전의 Tableau Cloud에 도입된 기능
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/whatsnew_previous_versions_online.md
canonical_url: https://help.tableau.com/current/online/ko-kr/whatsnew_previous_versions_online.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 885f01d2f03d19af8ac523b586aebecf0fe91f495be99520998468a1af281510
description: Browse features introduced in previous versions of Tableau Cloud.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 이전 버전의 Tableau Cloud에 도입된 기능

> [!TIP]
> 
> 2022년 6월 이후에 Tableau Cloud에 추가된 최신 기능을 보려면 [Tableau Cloud 릴리스 정보](https://help.tableau.com/current/online/ko-kr/whatsnew_online.htm)에서 Tableau Release Navigator를 사용하십시오.

이전에 릴리스된 버전의 기능에 대한 요약 정보를 살펴보십시오.

[모든 Tableau Cloud 릴리스 정보](https://www.tableau.com/ko-kr/support/releases/online "전체 Tableau Cloud 릴리스 정보") | [모든 알려진 문제](https://issues.salesforce.com/ "모든 알려진 문제")

## 이전 버전에 추가된 기능

2022년 6월에 추가된 기능

### Azure Active Directory를 통해 사용자 및 그룹 프로비저닝

이제 사이트 관리자는 Azure Active Directory를 통해 사용자 관리를 자동화하고 그룹을 프로비저닝하며 Tableau Cloud 사이트 역할을 할당할 수 있습니다. 자세한 내용은 [Microsoft Entra ID로 SCIM 구성](https://help.tableau.com/current/online/ko-kr/scim_config_azure_ad.htm)을 참조하십시오.

### Tableau의 연결된 앱을 사용하여 Tableau REST API에 대한 액세스 권한 부여

연결된 앱을 사용하면 사용자 대신 JWT(JSON Web Token)를 사용하여 REST API에 대한 액세스 권한을 프로그래밍 방식으로 부여할 수 있습니다.

자세한 내용은 [연결된 앱의 액세스 범위](https://help.tableau.com/current/online/ko-kr/connected_apps_scopes.htm)를 참조하십시오.

### 사이트별로 데이터 설명을 기본적으로 사용

사이트 관리자는 사이트 설정 및 데이터 설명 사용 권한을 사용하여 사이트 설명을 기본적으로 사용하도록 설정할 수 있습니다. 따라서 작성자가 데이터 설명 설정 대화 상자(통합 문서 설정은 제거됨)에서 온라인으로 볼 때 이 통합 문서에서 데이터 설명을 사용할 수 있도록 허용 통합 문서 옵션을 더 이상 설정하지 않아도 됩니다. 보기 모드에서 데이터 설명에 대한 액세스 권한은 사이트 설정, 사이트 역할 및 데이터 설명 사용 권한을 기반으로 부여됩니다.

자세한 내용은 [데이터 설명에 대한 액세스 제어](https://help.tableau.com/current/online/ko-kr/explain_data_control_access.htm)를 참조하십시오.

### 메트릭에 대한 비교 및 날짜 범위 조정

이제 메트릭의 구성을 편집하여 비교, 날짜 범위 및 상태 표시기를 변경할 수 있습니다. 이전에는 메트릭을 만들 때만 이러한 옵션을 구성할 수 있었습니다. 자세한 내용은 [메트릭 구성 편집](https://help.tableau.com/current/online/ko-kr/metrics_create.htm#config)을 참조하십시오.

### 대시보드에 Tableau 데이터 스토리 추가

이제 Tableau Cloud에서 영어로 데이터 스토리를 만들 수 있습니다. 데이터 스토리는 대시보드 내에서 서술형 인사이트를 자동으로 생성하여 시간을 절약하고 관련 인사이트를 보여줍니다. 대시보드와 상호 작용하는 동안 데이터 스토리로 작성된 스토리가 조정되므로 데이터에 대해 더 깊이 고찰하고 주요 인사이트를 빠르게 파악할 수 있습니다. 자세한 내용은 [Tableau 데이터 스토리 만들기(영어 전용)](https://help.tableau.com/current/online/ko-kr/data_stories.htm)를 참조하십시오.

### 게시된 데이터 원본 편집

6월부터 Amazon Athena, OData, Databricks 및 SharePoint 목록을 포함한 더 많은 연결 유형을 편집할 수 있습니다. 자세한 내용은 [게시된 데이터 원본 편집](https://help.tableau.com/current/online/ko-kr/edit_datasources.htm)을 참조하십시오.

### 가속화된 뷰를 자동으로 일시 중단

이제 불필요한 리소스를 소모하는 뷰 가속을 자동으로 일시 중단할 수 있습니다. 가속이 자동으로 일시 중단되기 전까지의 가속 작업 실패 횟수에 대한 임계값을 일, 주 또는 월 단위로 설정할 수 있습니다. 자세한 내용은 [뷰 가속](https://help.tableau.com/current/server/ko-kr/data_acceleration.htm)을 참조하십시오.

### ICU 68.2 업그레이드 이해

보안 강화 및 언어 지원 개선을 위해 현재 ICU(International Components for Unicode) 라이브러리 68.2로 업그레이드하고 있습니다. 이 업데이트는 정렬 관련 문제를 해결하며 새로운 유니코드 문자의 처리를 개선합니다. 이 업데이트는 대시보드 정렬, 필터링 및 계산에 영향을 줄 수 있습니다. 계산된 필드에 문자열 비교를 사용하는 경우 계산이 예상대로 작동하는지 확인하십시오. 자세한 내용은 [문자열 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_string.htm)를 참조하십시오.

### Tableau Catalog - Data Management의 일부

**계보에 데이터에 질문 렌즈 표시** - 이제 계보 패널에 렌즈 정보가 포함됩니다. 자세한 내용은 [계보를 사용한 영향 분석](https://help.tableau.com/current/online/ko-kr/dm_lineage.htm)을 참조하십시오.

### 가상 연결 - Data Management의 일부

**가상 연결에서 변경 내역 지원** - 변경 내역에서 연결에 대한 변경 내용을 보거나 수정 버전을 삭제하거나 이전 버전으로 연결을 복원할 수 있습니다.

**데이터 정책 테스트를 위한 필터 기능 개선** - 가상 연결 편집기에서 데이터 정책이 적용된 데이터를 미리 볼 때 정책이 허용하는 값과 필터링되는 값을 확인할 수 있습니다.

### Tableau Bridge의 OAuth 지원

Tableau Bridge가 이제 Snowflake, Google BigQuery, Google Drive, Salesforce 및 OneDrive에 대한 연결의 인증 방법으로 OAuth를 지원합니다. OAuth를 사용하면 기본적인 사용자 이름 및 비밀번호 인증을 사용할 때보다 보안이 강화되고 관리하기가 더 쉽습니다. 자세한 내용은 [OAuth 사용 사설 클라우드 기반 데이터 원본 게시](https://help.tableau.com/current/online/ko-kr/to_bridge_vpc.htm#oauth_bridge)를 참조하십시오.

2022년 5월에 추가된 기능

### 관리자 인사이트 작업 성능 데이터 원본

관리자 인사이트를 통해 사이트에 대한 가시성을 높일 수 있습니다. 이제 작업 성능 데이터 원본에 연결하여 사이트의 백그라운드 작업에 대한 이벤트 및 런타임 정보를 볼 수 있습니다. 작업에는 추출 새로 고침, Bridge 새로 고침 및 흐름 실행이 포함됩니다. 자세한 내용은 [관리자 인사이트를 사용하여 사용자 지정 뷰 만들기](https://help.tableau.com/current/online/ko-kr/adminview_insights.htm)를 참조하십시오.

2022년 3월에 추가된 기능

### Bridge 풀에 대한 IPv4 주소 지원

도메인을 Bridge 풀에 매핑할 때 사이트 관리자는 사설망 허용 목록에서 IPv4 주소를 지정하여 IPv4 주소가 연결에 사용되는 데이터 원본과 가상 연결을 새로 고칠 수 있습니다. 자세한 내용은 [풀 구성](https://help.tableau.com/current/online/ko-kr/to_enable_bridge_live_connections.htm#ip)을 참조하십시오.

### 뷰 로드 시간 가속

통합 문서 소유자, 사이트 관리자 및 서버 관리자는 이제 뷰의 로드 시간을 가속할 수 있습니다. 뷰 가속은 오래 실행되는 쿼리를 미리 계산하므로 가속화된 통합 문서는 빠르게 로드됩니다. 자세한 내용은 [뷰 가속](https://help.tableau.com/current/server/ko-kr/data_acceleration.htm)을 참조하십시오.

![뷰 가속 창](/tableau/current/ko-kr/online/ko-kr/Img/view_acceleration.png)

### 데이터 보기 창 사용자 지정

워크시트의 데이터 보기 창에서 데이터의 표 형식 표시를 사용자 지정할 수 있습니다. 기본 뷰에서 열을 제거하거나 열 순서를 변경하거나 열을 정렬하거나 열을 추가하여 상세한 컨텍스트를 제공할 수 있습니다. 그런 다음 기초 데이터의 사용자 지정 뷰를 CSV 파일로 다운로드하여 팀과 공유할 수 있습니다.

**참고**: 데이터 보기 창을 사용자 지정할 때 변경 내용은 데이터 보기 창이 열려 있는 동안에만 유지됩니다.

새로운 데이터 보기 창 및 사용자 지정 옵션은 Tableau Cloud, Tableau Server 및 Tableau Desktop에서 사용할 수 있습니다. 자세한 내용은 [기초 데이터 보기](https://help.tableau.com/current/pro/desktop/ko-kr/inspectdata_viewdata.htm)를 참조하십시오.

Tableau Cloud, Tableau Server 및 Tableau Desktop의 키보드 탐색 및 화면 읽기 프로그램을 통해 데이터 보기 창 및 해당 옵션에 액세스할 수 있습니다. 자세한 내용은 “Tableau의 키보드 접근성”에서 [데이터 보기 창](https://help.tableau.com/current/pro/desktop/ko-kr/access_keyboard_navigation.htm#view-data-window)을 참조하십시오.

### 웹에서 통합 문서의 시트 설명 열기

이제 Tableau Cloud 및 Tableau Server에서 시트 설명을 사용할 수 있습니다. 웹에서 통합 문서를 편집하는 동안 워크시트 메뉴에서 시트 설명을 선택합니다. 필드 설명도 웹에서 사용할 수 있습니다. 자세한 내용은 [통합 문서의 필드 및 시트 관련 세부 정보 얻기](https://help.tableau.com/current/pro/desktop/ko-kr/inspectdata_describe.htm)를 참조하십시오.

### Tableau의 검색 동작에 대한 변경 내용

2022 봄 릴리스부터 Tableau 검색 결과 페이지의 검색 기능이 변경되었습니다. 이 릴리스 이전에는 콘텐츠가 “부분 토큰 일치”를 허용하도록 인덱싱되었습니다. 즉, 부분 문자열을 검색할 수 있었습니다. 예를 들어 “super”를 검색하면 “super”라는 단어가 직접 나오지 않더라도 제목, 설명 또는 열에 “Superstore”가 포함된 콘텐츠가 결과에 포함될 수 있었습니다.

2022년 봄부터는 “전체 토큰 일치”와 “유사 항목 토큰 일치”를 모두 지원하는 새로운 방식으로 인덱싱이 수행됩니다. 즉, 전체 문자열을 기준으로 한 결과가 표시되며 부분 일치를 수행하지 않습니다. 유사 항목 일치는 전체 문자열에 대한 부분 일치를 제공합니다. "Superstore"를 찾으려면 “superstore” 또는 이 전체 문자열의 일부 변형(예: “supertor”, “sperstore” 또는 “superstores”)을 검색해야 합니다. “super”만 검색하면 이 일치가 반환되지 않습니다. 이 접근 방식의 목표와 이점은 검색 결과와 보다 근접하게 일치하는 콘텐츠로 결과를 제한하여 노이즈를 줄이는 것입니다.

이 변경을 활용할 때는 다음이 권장됩니다.

- 쿼리에 전체 단어를 사용
- 콘텐츠의 제목 또는 설명에 있는 단어를 검색

#### 빠른 검색

빠른 검색의 동작은 변경되지 않았습니다. 따라서 부분 토큰 일치가 여전히 지원되지만 그렇기 때문에 빠른 검색의 결과는 검색 결과 페이지의 결과와 동일하지 않을 수 있습니다.

### Tableau Catalog - Data Management의 일부

**가상 연결에 대한 인증 및 데이터 품질 경고** - 이제 가상 연결을 인증하고 데이터 품질 경고를 설정할 수 있습니다.

**계보에 가상 연결 표시** - 이제 계보 패널에 가상 연결과 가상 연결 테이블 정보가 포함됩니다. 자세한 내용은 [계보를 사용한 영향 분석](https://help.tableau.com/current/online/ko-kr/dm_lineage.htm)을 참조하십시오.

#### 개발자 리소스

**메타데이터 API의 가상 연결** - 이제 메타데이터 API를 사용하여 가상 연결 및 가상 연결 테이블 주소를 지정하고 사용 시 출력에 표시할 수 있습니다. 자세한 내용은 Tableau 메타데이터 API 참조에서 [메타데이터 모델 이해](https://help.tableau.com/current/api/metadata_api/ko-kr/docs/meta_api_model.html)를 참조하십시오.

### 가상 연결 - Data Management의 일부

**가상 연결에 대한 Salesforce 커넥터 지원** - Tableau를 Salesforce 데이터에 연결하고 가상 연결과 행 수준 보안을 구현하는 데이터 정책을 만들 수 있습니다. 가상 연결에 대한 자세한 내용은 [가상 연결 및 데이터 정책 정보](https://help.tableau.com/current/online/ko-kr/dm_vconn_overview.htm)를 참조하십시오.

**공간 사용량 뷰에 가상 연결 추가** - 가상 연결이 개체 유형으로 공간 사용량 통계 뷰에 포함됩니다. 따라서 관리자는 가상 연결에 사용된 디스크 공간의 양을 확인할 수 있습니다.

2022년 1월에 추가된 기능

### Salesforce CDP에 대한 OAuth 설정

Tableau Cloud 사이트 관리자는 Salesforce CDP에 대해 OAuth를 설정할 수 있습니다. 자세한 내용은 [Tableau Cloud 웹 작성을 Salesforce Data Cloud에 연결](https://help.tableau.com/current/online/ko-kr/config_oauth_sfdc_cdp_online.htm)을 참조하십시오.

### 관리자 인사이트 데이터 업데이트

Tableau Cloud 사이트 관리자는 이제 관리자 인사이트의 인사이트 데이터 원본에 대한 업데이트 빈도를 지정할 수 있습니다. 자세한 내용은 [관리자 인사이트 관리](https://help.tableau.com/current/online/ko-kr/adminview_insights_manage.htm)를 참조하십시오.

### Tableau Cloud 로그인 업데이트

여러 Tableau Cloud 사이트에 추가된 사용자의 경우 이제 로그인 프로세스에서 액세스하려는 사이트의 사이트 URI를 입력하라는 메시지가 표시됩니다. 자세한 내용은 [Tableau Cloud에 로그인](https://help.tableau.com/current/online/ko-kr/to_signin.htm)을 참조하십시오.

### 관리자 인사이트에서 뷰 로드 시간 보기

새로운 관리자 인사이트 데이터 원본을 통해 Tableau Cloud 사이트에 대한 가시성을 높일 수 있습니다. 이제 비주얼리제이션 로드 시간에 연결하여 사이트에 게시된 뷰의 로드 시간 정보를 확인할 수 있습니다. 자세한 내용은 [관리자 인사이트를 사용하여 사용자 지정 뷰 만들기](https://help.tableau.com/current/online/ko-kr/adminview_insights.htm)를 참조하십시오.

2021년 12월에 추가된 기능

### MFA 확인 방법 재설정

이제 일반적인 모든 MFA 확인 방법을 사용할 수 없고 사이트에서 잠긴 사용자의 MFA를 사이트 관리자가 재설정할 수 있습니다. 자세한 내용은 [다단계 인증 및 Tableau Cloud](https://help.tableau.com/current/online/ko-kr/to_security_mfa.htm#mfa_locked_out)를 참조하십시오.

### IdP에서 시작한 SLO 지원

Tableau Cloud는 SP(서비스 공급자)에서 시작한 SLO(싱글 로그아웃)을 지원할 수 있을 뿐 아니라 IdP(ID 공급자)가 시작한 SLO를 지원합니다. SAML 구성 및 요구 사항에 대한 자세한 내용은 [Tableau Cloud에 대한 SAML 요구 사항](https://help.tableau.com/current/online/ko-kr/saml_online_requ.htm)을 참조하십시오.

### Tableau의 연결된 앱을 사용하여 내장된 콘텐츠에 대한 SSO 지원

2022년 1월 초에 사이트 관리자는 Tableau의 연결된 앱을 사용하여 Tableau Cloud 사이트와 Tableau 콘텐츠가 내장되는 사용자 지정 응용 프로그램 간의 명시적 신뢰 관계를 만들고 관리할 수 있습니다. 연결된 앱을 사용하면 내장할 수 있는 콘텐츠와 콘텐츠를 내장할 수 있는 위치를 제한하고 IdP(ID 공급자) 통합 없이 SSO(Single Sign-On)를 사용하여 내장된 콘텐츠에 액세스할 수 있는 기능을 사용자에게 제공할 수 있습니다. 자세한 내용은 [Tableau의 연결된 앱을 사용하여 응용 프로그램 통합](https://help.tableau.com/current/online/ko-kr/connected_apps.htm)을 참조하십시오.

### 여러 사설망의 더 많은 데이터를 최신 상태로 유지

이제 사이트 관리자는 여러 Bridge 풀을 구성하여 데이터 새로 고침 작업의 부하를 분산할 수 있습니다. 풀을 도메인에 매핑할 수 있으므로 사설망의 보호되는 도메인으로 액세스를 제한하여 특정 데이터를 최신 상태로 유지하고 보안을 유지하는 용도로 풀을 사용할 수 있습니다. 자세한 내용은 [풀 구성](https://help.tableau.com/current/online/ko-kr/to_enable_bridge_live_connections.htm)를 참조하십시오.

### Tableau Cloud에서 직접 파일 기반 데이터 원본에 대한 새로 고침 예약 및 관리

Bridge 버전 2021.4.3부터 Bridge를 사용한 파일 기반 데이터 원본 새로 고침이 Online 일정과 통합됩니다. 게시자는 Tableau Cloud에서 직접 파일 기반 데이터 원본에 대한 새로 고침 일정을 예약하고 관리할 수 있습니다. 자세한 내용은 [사설망 새로 고침 일정 설정](https://help.tableau.com/current/online/ko-kr/to_sync_schedule.htm)을 참조하십시오.

**참고:** 사이트 관리자는 파일 기반 데이터 원본이 있는 도메인에 매핑된 풀에 Bridge 2021.4.3 클라이언트를 하나 이상 보유해야 합니다.

### 가상 연결에 대한 데이터 새로 고침 지원

Bridge를 사용하여 사설망 데이터에 연결하는 새로운 가상 연결을 최신 상태로 유지할 수 있습니다. 가상 연결을 만들고 사용하려면 사이트에서 Data Management를 사용해야 합니다. 가상 연결에 대한 자세한 내용은 [가상 연결 및 데이터 정책 정보](https://help.tableau.com/current/online/ko-kr/dm_vconn_overview.htm)를 참조하십시오.

### 게시된 데이터 원본 편집

이제 Tableau Cloud에서 게시된 데이터 원본을 편집할 수 있습니다. 이전에는 통합 문서에 내장된 데이터 원본만 편집할 수 있었습니다.

게시된 데이터 원본을 새로 만들든 게시된 기존 데이터 원본을 편집하든 데이터 원본 페이지에서 조인을 만들고 스키마를 편집할 수 있습니다. 그런 다음 데이터 원본을 게시하기 전에 스크래치패드를 사용하여 변경 내용을 테스트하고, 폴더를 만들고, 계층을 구성하고, 필드 이름 및 별칭을 바꿀 수 있습니다. 이 모든 작업을 Tableau 안에서 수행할 수 있습니다. 자세한 내용은 [게시된 데이터 원본 편집](https://help.tableau.com/current/online/ko-kr/edit_datasources.htm)을 참조하십시오.

![데이터 원본 편집 단추](/tableau/current/ko-kr/online/ko-kr/Img/edit_published_data_source.png)

### 대시보드 개체 복사 및 붙여넣기

이제 현재 대시보드 내에서 또는 다른 시트 및 파일의 대시보드에서 개체를 복사하여 붙여 넣을 수 있습니다. 그러나 대시보드의 시트, 특정 시트에 의존하는 항목(예: 필터) 또는 기기 레이아웃의 개체는 복사할 수 없습니다. 지원되지 않는 항목의 전체 목록과 자세한 지침은 [개체 복사](https://help.tableau.com/current/pro/desktop/ko-kr/dashboards_create.htm#Copy)를 참조하십시오.

![대시보드 개체의 상황에 맞는 메뉴가 확장되어 있고 대시보드 항목 복사 옵션이 선택된 상태입니다.](/tableau/current/ko-kr/online/ko-kr/Img/dashboard_copy_object.png)

### 대시보드, 스토리 및 워크시트에서 애니메이션 재생

이제 어디에서 Tableau를 사용하든 대시보드, 스토리 및 워크시트에서 애니메이션을 재생할 수 있습니다. 재생 단추를 클릭하여 최근 애니메이션을 되감고 재생할 수 있습니다. 또한 애니메이션을 재생하는 속도(실제 속도, 2배 속도 또는 1/2 속도)를 선택할 수 있습니다. 애니메이션은 데이터가 변경되는 방식을 컨텍스트에서 보는 데 도움이 되므로 데이터에 대해 더 나은 결론을 내릴 수 있습니다. 자세한 내용은 [애니메이션 서식](https://help.tableau.com/current/online/ko-kr/formatting_animations.htm)을 참조하십시오.

![재생 단추 클릭 및 재생 속도 변경 애니메이션](/tableau/current/ko-kr/online/ko-kr/Img/replay_animations.gif)

### Slack을 통해 데이터에 질문 비주얼리제이션 공유

Tableau 관리자가 Slack 통합을 구성한 경우 렌즈에 액세스할 수 있는 모든 사람과 데이터에 질문 비주얼리제이션을 빠르게 공유할 수 있습니다. 브라우저의 오른쪽 위에서 공유 아이콘을 클릭한 다음 텍스트 상자에 특정 사용자 이름을 입력합니다.

![공유 아이콘](/tableau/current/ko-kr/online/ko-kr/Img/ask_data_link.png)

자세한 내용은 [이메일, Slack 또는 링크를 통해 데이터에 질문(Ask Data) 비주얼리제이션 공유](https://help.tableau.com/current/online/ko-kr/ask_data.htm#Share)를 참조하십시오.

### 이전에 예약된 용어를 데이터에 질문의 분석 기능에 사용

이전에는 데이터에 질문에서 데이터 원본 필드 이름 및 값에 있는 분석 용어가 무시되었습니다. 그러나 이제는 “평균”, “그룹”, “필터”, “제한”, “정렬” 및 “날짜”와 같은 용어가 다른 모든 형태의 데이터와 마찬가지로 처리됩니다. 따라서 콘텐츠 수정 없이 데이터 원본을 분석할 수 있습니다.

### 데이터에 질문에서 테이블 계산이 포함된 필드 쿼리

이제 데이터에 질문에서 테이블 계산이 포함된 필드를 쿼리할 수 있습니다. 이러한 계산의 쿼리 식에 필터, 제한 또는 “연도별 차이” 비교를 포함할 수 없다는 점을 유의하십시오.

### 즐겨찾기에 데이터에 질문 렌즈 추가

이제 데이터에 질문 렌즈를 사이트의 즐겨찾기 목록에 추가하여 렌즈로 손쉽게 돌아갈 수 있습니다.

### 데이터에 질문 작성자에게 피드백 제공

렌즈의 구조 또는 데이터에 질문에 사용할 때 가장 좋은 방법에 대한 질문이 있는 경우 작성자에게 직접 피드백을 보낼 수 있습니다.

데이터에 질문에 대한 쿼리 상자 왼쪽에서 "i" 아이콘을 클릭합니다.

![마우스오버한 정보 아이콘에 데이터에 질문 팁 도구 설명이 표시되어 있습니다.](/tableau/current/ko-kr/online/ko-kr/Img/ask_data_tips_button.png)

그런 다음 팁 대화 상자의 맨 아래에서 렌즈 작성자에게 연락을 클릭합니다.

이 옵션은 기본적으로 사용하도록 설정되지만 렌즈 작성자는 [렌즈에 대한 질문을 이메일로 받을 수 있도록 허용](https://help.tableau.com/current/online/ko-kr/ask_data_lenses.htm#Let)의 단계를 수행하여 이 옵션을 숨길 수 있습니다.

### 데이터에 질문 렌즈를 작성할 때 필드 및 테이블 이름 바꾸기

데이터 원본의 필드 및 테이블 이름이 사용자가 인식할 수 있는 용어를 반영하지 않는 경우 렌즈 작성자는 각 렌즈에 대한 이러한 항목의 이름을 바꿀 수 있습니다.

왼쪽에서 개별 테이블 또는 필드 위에 마우스오버하고 연필 아이콘을 클릭합니다.

![하나의 값 옆에 편집 아이콘이 있는 필드 목록입니다.](/tableau/current/ko-kr/online/ko-kr/Img/ask_data_synonyms.png)

그런 다음 오른쪽에 있는 연필 아이콘을 클릭하여 더 많은 대표하는 이름을 제공하십시오.

![편집 아이콘이 있는 필드 세부 정보입니다.](/tableau/current/ko-kr/online/ko-kr/Img/ask_data_rename.png)

자세한 내용은 [Tableau 사이트에서 렌즈 페이지 생성 또는 구성](https://help.tableau.com/current/online/ko-kr/ask_data_lenses.htm#Create)을 참조하십시오.

### 웹 페이지에 메트릭 내장

메트릭을 내장하여 관련된 웹 페이지 및 앱에 메트릭을 포함합니다. 메트릭을 내장하려면 Tableau 사이트에서 제공되는 내장 코드를 복사하거나 자체 내장 코드를 작성합니다. 내장된 메트릭은 Tableau Cloud 또는 Tableau Server에서 메트릭을 내장할 때 사용한 사이트와 동일한 로그인 및 사용 권한 제한을 따르므로 메트릭 데이터가 보호됩니다. 자세한 내용은 [웹 페이지에 메트릭 내장](https://help.tableau.com/current/pro/desktop/ko-kr/embed_metrics.htm)을 참조하십시오.

### 메트릭에 대한 새로운 비교 및 상태 구성

이제 메트릭을 만들 때 날짜 범위를 조정하고, 기간별 비교를 구성하며, 상태 표시기를 설정할 수 있습니다. 설정한 비교 및 상태는 메트릭 카드에 표시됩니다. 사용자는 이전 시점 또는 정의한 특정 값을 기준으로 메트릭의 성능을 손쉽게 파악할 수 있습니다. 자세한 내용은 [메트릭 만들기 및 문제 해결(사용 중지)](https://help.tableau.com/current/online/ko-kr/metrics_create.htm)를 참조하십시오.

![상태가 좋음 및 나쁨인 수익 메트릭의 그리드](/tableau/current/ko-kr/online/ko-kr/Img/metrics_grid.png)

### Salesforce 관리자 인사이트 및 Nonprofit Cloud

이제 Salesforce에 연결한 후 Salesforce 관리자 인사이트 및 Nonprofit Cloud에 대한 추가 통합 문서 및 데이터 원본을 게시할 수 있습니다. 콘텐츠는 조직에 맞게 사용자 지정되며 Tableau Cloud에서 Salesforce 데이터를 탐색할 수 있습니다. 자세한 내용은 [Salesforce 데이터로 통합 문서 만들기](https://help.tableau.com/current/online/ko-kr/to_connect_salesforce.htm)를 참조하십시오.

### Data Management

### 가상 연결 및 데이터 정책 - Data Management의 일부

가상 연결 및 데이터 정책은 Tableau Cloud용으로 별도로 라이선스가 부여되는 Data Management 기능에 포함되어 있습니다. 이 새로운 데이터 관리 기능을 사용하면 사용자의 데이터베이스에 대한 단일의 중앙 집중식 연결을 제공하고 데이터 정책을 사용하여 연결의 테이블에 대한 행 수준 보안을 정의할 수 있습니다. 자세한 내용은 [가상 연결 및 데이터 정책 정보](https://help.tableau.com/current/online/ko-kr/dm_vconn_overview.htm)를 참조하십시오.

#### 가상 연결을 통해 빠른 도움말 보기

새 가상 연결을 만들고 테스트할 때 클릭 한 번으로 도움말을 볼 수 있습니다. 제품에서 제공되는 빠른 도움말에는 가상 연결 에디터에서 현재 위치 또는 수행 중인 작업에 따라 적시에 맞는 관련 도움말 콘텐츠가 표시됩니다. 화면 오른쪽 위의 ? 아이콘을 클릭하기만 하면 이동 가능한 도움말 창이 열립니다.

![제품에 나타나는 빠른 도움말 패널](/tableau/current/ko-kr/online/ko-kr/Img/dm_vconn_quick_help.png)

### Tableau Catalog - Data Management의 일부

**콘텐츠 계보 페이지의 사용자 지정 SQL 정보** - Catalog 계보 페이지에 콘텐츠의 사용자 지정 SQL에 대한 이해를 높이는 데 도움이 되는 정보가 표시됩니다.

- 계보 페이지의 배너는 사용자 지정 SQL을 사용하는 콘텐츠를 식별합니다.
- 사용자 지정 SQL 쿼리를 검토할 수 있습니다.
- 불완전한 계보를 야기할 수 있는 사용자 지정 SQL 쿼리에는 경고가 표시됩니다.

자세한 내용은 Tableau Desktop 및 웹 작성 도움말에서 [지원되는 계보](https://help.tableau.com/current/pro/desktop/ko-kr/customsql.htm#supported-lineage)를 참조하십시오.

**사용자 지정 SQL 쿼리의 T-SQL 언어에 대한 Tableau Catalog 지원** - T-SQL 언어가 지원됨에 따라 사용자 지정 SQL을 사용할 때 Tableau Catalog에서 더 완전한 계보를 확인할 수 있습니다. 자세한 내용은 Tableau Desktop 및 웹 작성 도움말에서 [지원되는 쿼리](https://help.tableau.com/current/pro/desktop/ko-kr/customsql.htm#supported-queries)를 참조하십시오.

**이메일의 데이터 품질 경고 링크가 데이터 세부 정보 패널에서 자동으로 열림** - 구독 이메일에서 데이터 품질 경고를 클릭하면 뷰가 열리고 데이터 세부 정보 패널이 표시됩니다. 또한 showDataDetails라는 새로운 내장 매개 변수를 사용하여 뷰를 열고 데이터 세부 정보 패널을 표시할 수 있습니다. 자세한 내용은 Tableau Desktop 및 웹 작성 도움말에서 [내장 코드의 매개 변수](https://help.tableau.com/current/pro/desktop/ko-kr/embed_list.htm)를 참조하십시오.

**상속된 설명이 계보 페이지의 필드 목록에 표시됨** - 필드에 대한 설명이 필드의 업스트림에 있는 경우 설명의 상속 출처에 대한 정보와 함께 계보 페이지의 필드 목록에 나타납니다. 자세한 내용은 Tableau Desktop 및 웹 작성 도움말에서 [필드 설명의 상속 방식](https://help.tableau.com/current/pro/desktop/ko-kr/qs_content_page.htm#how-field-descriptions-are-inherited-if-tableau-catalog-is-enabled)을 참조하십시오.

**외부 자산을 기반으로 Prep 흐름을 손쉽게 만들기 -** 이제 Prep 웹 작성에서 데이터베이스 및 테이블을 새 흐름의 시작점으로 사용할 수 있습니다. 자세한 내용은 Tableau Prep 도움말에서 [새 흐름 시작](https://help.tableau.com/current/prep/ko-kr/prep_startflow.htm#start-a-new-flow)을 참조하십시오.

2021년 9월에 추가된 기능

### Slack에서 데이터 공유, 협업 및 확인

이제 Tableau Cloud 사이트 관리자를 Slack 작업 영역에 연결할 수 있는 Tableau for Slack 앱을 사용하여 Slack에서 Tableau 알림을 볼 수 있습니다. 연결된 후 허가된 Tableau 사용자는 Slack에서 댓글에 언급될 때, 팀 동료가 콘텐츠를 공유할 때 또는 데이터 기반 알림에서 데이터가 지정된 임계값을 충족하는 경우 알림을 받을 수 있습니다. 자세한 내용은 [Tableau와 Slack 작업 영역 통합](https://help.tableau.com/current/online/ko-kr/slack_admin.htm)을 참조하십시오.

### 개인 공간에 통합 문서 저장

Creator와 Explorer는 Tableau 사이트의 각 웹 작성자를 위한 비공개 위치인 개인 공간에서 콘텐츠를 편집하고 저장할 수 있습니다. 개인 공간에 저장된 콘텐츠는 사용자에게 공개되지 않으며 추가된 리소스 거버넌스로 제어됩니다. 설정에서 개인 공간을 사용하도록 설정하고 사용자 저장소 제한을 설정할 수 있습니다. 관리자는 개인 공간 콘텐츠를 포함한 모든 콘텐츠에 계속해서 액세스하고 이러한 콘텐츠를 관리할 수 있습니다. 자세한 내용은 [개인 공간에서 개인 콘텐츠 만들기 및 편집](https://help.tableau.com/current/online/ko-kr/personal_space.htm)을 참조하십시오.

### 통합 문서 데이터 새로 고침 정책 설정

통합 문서 데이터 새로 고침 정책을 사용하여 성능과 데이터 새로 고침 간의 균형을 맞출 수 있습니다. 캐시된 데이터는 라이브 연결 통합 문서의 성능에 매우 유용한 반면, 오래된 캐시된 데이터가 비주얼리제이션에 표시되면 통합 문서 사용자에게 혼란을 줄 수 있습니다. 이제 통합 문서 소유자 또는 관리자는 데이터 새로 고침 정책을 사용하여 세분화된 데이터 새로 고침 정책을 선택함으로써 필요할 때 최신 상태의 데이터를 표시할 수 있습니다.

Tableau Cloud 또는 Tableau Server의 통합 문서 세부 정보 대화 상자에서 **데이터 새로 고침 정책 편집**을 선택합니다. 다음 중 하나를 선택합니다.

- **사이트 기본값**(Tableau Cloud에서 12시간)
- **항상 라이브**(Tableau가 항상 최신 데이터를 가져옴)
- **데이터 새로 고침 간격**을 선택하고 간격(예: 12시간마다) 설정
- **데이터 새로 고침 시간**을 선택하고 요일 및 시간(예: 월요일, 수요일 및 금요일 오전 09:00(태평양 시간)) 설정

데이터 새로 고침 정책을 사용하면 비즈니스의 요구 사항을 충족하는 일정에 통합 문서 성능을 최적화할 수 있습니다. 자세한 내용은 [쿼리 캐시를 위한 데이터 새로 고침 정책 설정](https://help.tableau.com/current/online/ko-kr/data_freshness_policy.htm)을 참조하십시오.

![데이터 새로 고침 정책 편집 애니메이션](/tableau/current/ko-kr/online/ko-kr/Img/data_freshness.gif)

### 게시된 데이터 원본의 이름 바꾸기

이제 Tableau Cloud 및 Tableau Server에서 **저장** 권한이 있는 게시된 데이터 원본의 이름을 바꿀 수 있습니다. 게시된 데이터 원본의 이름을 바꾸려면 통합 문서 이름을 바꿀 때처럼 **추가 동작** 메뉴를 클릭하고 **이름 바꾸기**를 선택합니다. [데이터 원본 업데이트 REST API](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref.htm#update_data_source)를 사용하여 게시된 데이터 원본의 이름을 바꿀 수도 있습니다. 게시된 데이터 원본의 이름을 바꾸면 다음 데이터 원본 새로 고침이 완료된 후 해당 데이터 원본을 사용하는 모든 통합 문서에 새 이름이 사용됩니다. 자세한 내용은 [게시된 데이터 원본을 위한 최상의 방법](https://help.tableau.com/current/pro/desktop/ko-kr/publish_datasources_about.htm)을 참조하십시오.

### 축 애니메이션을 사용하여 변경 내용을 대규모로 보고 이해하기

이제 Tableau Desktop, Tableau Cloud 및 Tableau Server에서 축 애니메이션을 사용할 수 있습니다. 예를 들어 새 데이터 그룹을 포함하도록 비주얼리제이션을 필터링하면 새 값의 추가로 인해 축의 배율이 변경되는 것을 볼 수 있습니다. 축 애니메이션을 사용하면 컨텍스트의 배율 변경을 볼 수 있으므로 데이터에 대해 더 나은 결론을 내릴 수 있습니다. 자세한 내용은 [애니메이션 서식](https://help.tableau.com/current/pro/desktop/ko-kr/formatting_animations.htm)을 참조하십시오.

![범주를 필터링할 때 변경되는 축 애니메이션](/tableau/current/ko-kr/online/ko-kr/Img/axes_animations.gif)

### 고급 필터링 사용

이전에 Tableau Desktop에서만 제공되었던 고급 필터링을 이제 Tableau를 사용하는 모든 위치에서 사용할 수 있습니다. 와일드카드 필터링을 사용하여 필터 기준과 일치하는 문자열을 필터링할 수 있습니다. 조건 또는 상위 N 필터와 연동되는 수식을 작성할 수도 있습니다. 자세한 내용은 [범주형 데이터(차원) 필터링](https://help.tableau.com/current/pro/desktop/ko-kr/filtering.htm#filter-categorical-data-dimensions)을 참조하십시오.

### 메트릭에 대한 새로운 사용 권한 기능 설정

메트릭 만들기/새로 고침 사용 권한 기능이 통합 문서에 추가되었습니다. 자세한 내용은 사용 권한 항목에서 [사용 권한 기능 및 템플릿](https://help.tableau.com/current/online/ko-kr/permissions_capabilities.htm)을 참조하십시오.

2021.3 이전에 메트릭 만들기/새로 고침 기능은 전체 데이터 다운로드 기능을 통해 제어되었습니다. 2021.3 이전에 만들어진 통합 문서에서 전체 데이터 다운로드 기능이 있는 사용자에게는 메트릭 만들기/새로 고침 기능이 제공됩니다.

이 새로운 기능은 데이터에 대한 세분화된 제어를 제공하여 메트릭을 만들 수 있는 기능을 사용자에게 부여하는 동안 뷰의 전체 데이터를 보거나 다운로드할 수 있는 기능을 거부할 수 있도록 합니다.

### 새로운 사이트 설정 및 데이터 설명 실행 기능을 사용하여 데이터 설명에 대한 액세스 제어

이제 Tableau 관리자는 사이트 설정에서 데이터 설명의 가용성을 제어할 수 있습니다. 2021.3 이전에 데이터 설명을 사용하거나 사용하지 않도록 설정하는 기능은 tsm configuration set 옵션인 ExplainDataEnabled를 사용하여 서버 수준에서만 제어되었습니다.

이제 작성자는 데이터 설명 실행 사용 권한 기능을 사용하여 데이터 설명의 가용성을 통합 문서 수준에서 제어할 수 있습니다. 자세한 내용은 사용 권한 항목에서 [데이터 설명](https://help.tableau.com/current/online/ko-kr/permissions.htm#explain-data)을 참조하십시오.

**참고**: 보기 모드에서 데이터 설명을 사용할 수 있으려면 통합 문서 작성자가 데이터 설명 설정 대화 상자에서 **온라인으로 볼 때 이 통합 문서에서 데이터 설명을 사용할 수 있도록 허용** 옵션도 선택해야 합니다. 자세한 내용은 [데이터 설명에 대한 액세스 제어](https://help.tableau.com/current/online/ko-kr/explain_data_control_access.htm)를 참조하십시오.

### 항목당 태그 수 제한

새로운 설정을 사용하여 사용자가 Tableau 콘텐츠(예: 통합 문서 및 메트릭)와 외부 자산(예: 데이터베이스 및 테이블)에 추가할 수 있는 태그 수를 제한할 수 있습니다. 이 설정을 사용하면 태그로 인한 리소스 소비 문제가 발생하지 않습니다. 태그 제한을 낮추면 제한을 초과하는 새 태그를 추가할 수 없지만 제한 초과 시 항목의 기존 태그가 제거되지는 않습니다. 자세한 내용은 [사이트 설정 참조](https://help.tableau.com/current/online/ko-kr/sites_add.htm)를 참조하십시오.

### JDBC 또는 ODBC 연결 사용자 지정을 Bridge에 사용

[TDC(Tableau 데이터 원본 사용자 지정) 파일](https://help.tableau.com/current/pro/desktop/ko-kr/connect_customize.htm)을 사용하여 일반 JDBC 또는 ODBC 연결을 사용자 지정한 경우 [일반 JDBC 또는 ODBC 연결에 .tdc 파일 사용](https://help.tableau.com/current/online/ko-kr/to_sync_client_settings.htm#tdc)에 설명된 단계를 사용하여 이러한 사용자 지정 연결을 Bridge에도 사용할 수 있습니다.

### JSON 로그를 사용하여 Bridge 새로 고침 모니터링

Bridge 클라이언트의 JSON 로그 파일에 연결하여 새로 고침 작업을 모니터링할 데이터 원본과 뷰를 만듭니다. 자세한 내용은 [풀 구성](https://help.tableau.com/current/online/ko-kr/to_enable_bridge_live_connections.htm#json)를 참조하십시오.

### 데이터에 질문 작성자에게 피드백 제공

렌즈의 구조 또는 데이터에 질문에 사용할 때 가장 좋은 방법에 대한 질문이 있는 경우 작성자에게 직접 피드백을 보낼 수 있습니다.

1\. 데이터에 질문에 대한 쿼리 상자 왼쪽에서 "i" 아이콘을 클릭합니다.

![마우스오버한 정보 아이콘에 데이터에 질문 팁 도구 설명이 표시되어 있습니다.](/tableau/current/ko-kr/online/ko-kr/Img/ask_data_tips_button.png)

3\. 팁 대화 상자의 맨 아래에서 렌즈 작성자에게 문의를 클릭합니다.

이 옵션은 기본적으로 사용하도록 설정되지만 렌즈 작성자는 [렌즈에 대한 질문을 이메일로 받을 수 있도록 허용](https://help.tableau.com/current/online/ko-kr/ask_data_lenses.htm#Let)의 단계를 수행하여 이 옵션을 숨길 수 있습니다.  

### 이전에 예약된 용어를 데이터에 질문의 분석 기능에 사용

이전에는 데이터에 질문에서 데이터 원본 필드 이름 및 값에 있는 분석 용어가 무시되었습니다. 그러나 이제는 “평균”, “그룹”, “필터”, “제한”, “정렬” 및 “날짜”와 같은 용어가 다른 모든 형태의 데이터와 마찬가지로 처리됩니다. 따라서 콘텐츠 수정 없이 데이터 원본을 분석할 수 있습니다.

### 데이터에 질문에서 테이블 계산에 액세스

게시된 데이터 원본에 집계 또는 정렬을 수행하는 테이블 계산이 있는 계산된 필드가 포함되는 경우 데이터에 질문에서 이러한 필드가 다른 필드와 마찬가지로 인덱싱되고 분석됩니다. 데이터를 필터링하거나 제한하는 테이블 계산은 지원되지 않습니다.

### 데이터에 질문에서 긴 필드 값 사용

이제 데이터에 질문에서 이전 제한(10,000자)보다 높아진 최대 200,000자 길이의 필드 값이 인덱싱됩니다.

### Dremio에 대한 사용자 지정 OAuth 설정

버전 2021.3부터 Dremio에 대한 사용자 지정 OAuth를 설정할 수 있습니다. 자세한 내용은 [OAuth 연결](https://help.tableau.com/current/online/ko-kr/protected_auth.htm#custom)을 참조하십시오.

### Data Management

#### Tableau Catalog - Data Management의 일부

**상속된 설명이 웹 작성에 표시됨** - 필드에 대한 설명이 필드의 업스트림에 있는 경우 설명의 상속 출처에 대한 정보와 함께 웹 작성에 나타납니다. 자세한 내용은 Tableau Desktop 및 웹 작성 도움말에서 [게시된 데이터 원본의 필드 설명 입력](https://help.tableau.com/current/pro/desktop/ko-kr/qs_content_page.htm)을 참조하십시오.

**개인 공간의 자산이 인덱싱됨** - 개인 공간의 자산이 Tableau Catalog를 통해 인덱싱됩니다. 그러나 계보 도구를 통해 검색하는 사용자에게는 개인 공간의 통합 문서에 대한 정보 대신 **사용 권한 필요** 메시지가 표시됩니다.

**구독 이메일에 데이터 품질 경고가 표시됨** - 구독 이메일에 통합 문서 또는 뷰에 대한 데이터 품질 경고(업스트림 자산에 경고가 있는 경우)를 포함할 수 있습니다. 자세한 내용은 [데이터 품질 경고 구독](https://help.tableau.com/current/online/ko-kr/dm_dqw.htm#subscriptions)을 참조하십시오.

2021년 8월에 추가된 기능

### 데이터에 질문에서 색상별로 데이터 유형을 보고 간단한 제한 및 정렬 구문 사용

데이터에 질문(Ask Data)에서 쿼리를 만들 때 숫자, 텍스트 문자열, 테이블 등의 데이터 유형을 식별하는 유용한 색상별 아이콘이 표시됩니다. 필터를 제한하기 위한 구문과 정렬도 간소화되어 쿼리에 대한 데이터에 질문 해석이 보다 명확해집니다.

![필드명과 함께 모듈식 문구를 보여주는 데이터에 질문(Ask Data) UI입니다. ](/tableau/current/ko-kr/online/ko-kr/Img/ask_data_simple_phrasing.png)

### 데이터에 질문(Ask Data) 해석에 사용되는 요소 식별

사용자의 입력이 데이터에 질문의 해석에서 사용되는 방법에 대한 시각적 피드백이 추가되었습니다. 무시된 단어는 회색으로 표시됩니다. 남은 단어 위로 마우스오버하면 위의 해석에 포함되는 방식이 하이라이트됩니다.

![데이터에 질문 매핑입니다.](/tableau/current/ko-kr/online/ko-kr/Img/ask_data_mapping.gif)

### 데이터에 질문 렌즈에 대한 필드 설명 편집

렌즈 작성자는 사용자가 필드 위로 마우스오버할 때 나타나는 설명을 사용자 지정하여 대상 렌즈 사용자에게 필드 용도를 보다 잘 설명할 수 있습니다. 설명 입력을 변경하려면 필드명 오른쪽에 있는 연필 아이콘을 클릭합니다.

!['수익성 있는 주문?' 값이 선택되어 있고 '각 주문에 대한 수익성을 계산하는 세부 수준 식' 설명이 하이라이트된 대시보드입니다.](/tableau/current/ko-kr/online/ko-kr/Img/ask_data_description.png)

2021년 6월에 추가된 기능

### Tableau 및 MFA

보안 환경이 변화하고 사용자 자격 증명을 손상시킬 수 있는 위협이 점점 더 흔해짐에 따라 강력한 보안 조치를 구현하여 조직과 사용자를 보호해야 합니다. 조직에서 SSO(Single Sign-On) ID 공급자(IdP)와 직접 연동하지 않는 경우 Tableau 인증으로 MFA(다단계 인증)을 사용하여 사용자 로그인 프로세스를 보다 안전하게 보호할 수 있습니다.

자세한 내용은 다음 중 하나를 참조하십시오.

- 사이트 관리자인 경우 [다단계 인증 및 Tableau Cloud 정보](https://help.tableau.com/current/online/ko-kr/security_auth.htm#mfa_requirement)를 참조하십시오.
- 사용자인 경우 [다단계 인증 등록](https://help.tableau.com/current/online/ko-kr/to_signin.htm#mfa_register_user)을 참조하십시오.

### 데이터에 질문(Ask Data)을 위한 효율적인 사이트 설정

이제 데이터에 질문(Ask Data)을 위한 효율적인 사이트 설정을 통해 모든 데이터 원본에 대해 사이트 전체에서 기능을 사용하거나 사용하지 않도록 설정할 수 있습니다. 사이트 전체에서 사용하도록 설정한 경우 각 데이터 원본에 대해 인덱싱 빈도를 사용자 지정할 수 있습니다. 자세한 내용은 [사이트에 대한 데이터에 질문(Ask Data) 사용 또는 사용 안 함](https://help.tableau.com/current/online/ko-kr/ask_data_enable.htm)을 참조하십시오.

### 모음에서 항목 구성

모음은 사용자가 의미 있는 방식으로 콘텐츠를 구성할 수 있도록 하는 재생 목록과 같습니다. Viewer(뷰어), Creator 또는 Explorer는 모두 모음을 만들고 공유할 수 있습니다. 자세한 내용은 [모음에서 항목 구성](https://help.tableau.com/current/pro/desktop/ko-kr/collections.htm)을 참조하십시오.

모음에 대한 제한된 미리 보기에 참여했던 경우 공용 모음을 제어하는 사이트 설정이 더 이상 존재하지 않는다는 것을 참고하십시오. 이제 모음에 대한 사용 권한은 다른 콘텐츠 유형과 동일한 방식으로 제어됩니다. 자세한 내용은 [모음에 대한 사용 권한](https://help.tableau.com/current/online/ko-kr/permissions.htm#collections)을 참조하십시오.

### Salesforce 데이터로 통합 문서 만들기

이제 Salesforce 데이터를 Tableau Cloud에 통합하여 사이트의 사용자를 위한 스타터 콘텐츠를 만들 수 있습니다. Salesforce에 연결하면 Tableau가 바로 사용할 수 있는 통합 문서 및 데이터 원본을 게시하여 Sales 및 Service Cloud 분석을 바로 시작할 수 있습니다. 자세한 내용은 [Salesforce 데이터로 통합 문서 만들기](https://help.tableau.com/current/online/ko-kr/to_connect_salesforce.htm)을 참조하십시오.

### 웹 작성에서 추출에 대한 설정 구성

이제 웹 작성에서 만든 추출에 대한 설정을 구성할 수 있습니다. 필요한 경우 옵션을 구성하여 Tableau에 추출을 저장하고, 추출에 대한 필터를 정의하고, 추출의 데이터 양을 제한하는 방법을 지정합니다. 자세한 내용은 [웹에서 추출 만들기](https://help.tableau.com/current/online/ko-kr/datasource_extract.htm)를 참조하십시오.

### 웹의 Prep 흐름에 Einstein Discovery 예측 가져오기

버전 2021.2부터는 Einstein Discovery에 내장된 예측 모델을 웹의 Prep 흐름에 직접 가져올 수 있습니다.

**참고**: 이 기능을 사용하려면 Einstein Discovery에 액세스하도록 구성된 Salesforce 라이선스 및 사용자 계정이 있어야 합니다.

기계 학습과 인공 지능을 최대한 활용하여 흐름 데이터에 대한 대량 점수를 매기고 행 수준에서 예측 결과에 대한 새 필드를 생성할 수 있을 뿐 아니라, 예측 결과에 영향을 준 필드에 대한 데이터를 포함하도록 최상위 예측자 및 권장 개선 필드를 추가할 수 있습니다. 흐름에 예측 단계를 추가하고 Einstein Discovery에 로그인하여 배포된 모델 중에서 하나를 선택한 다음 흐름 데이터에 적용합니다. 그런 다음 흐름 출력을 생성하고 새 데이터 원본을 사용하여 Tableau에서 예측된 결과를 분석할 수 있습니다. 이 기능은 Tableau Prep Builder 버전 2021.1.3에서 처음 도입되었습니다. 자세한 내용은 Tableau Prep 도움말의 [흐름에 Einstein Discovery 예측 추가](https://help.tableau.com/current/prep/ko-kr/prep_predictions.htm) 및 [웹에서 흐름 만들기 및 상호 작용](https://help.tableau.com/current/online/ko-kr/web_author_flows.htm)을 참조하십시오.

### 한 사이트에 여러 분석 확장 프로그램 사용

버전 2021.2부터 이제 사이트마다 여러 분석 확장 프로그램 연결을 만들 수 있습니다. 즉, 언어 또는 연결 요구 사항이 다른 조직의 경우 한 Tableau Server 사이트 내의 여러 통합 문서가 서로 다른 연결을 사용하더라도 분석 확장 프로그램을 사용할 수 있습니다. 사이트에 분석 확장 프로그램을 구성하는 것에 대한 자세한 내용은 [분석 확장 프로그램에 대한 연결 구성](https://help.tableau.com/current/online/ko-kr/config_r_tabpy.htm)을 참조하십시오. 분석 확장 프로그램 사용에 대한 자세한 내용은 [Analytics 확장 프로그램에 식 전달](https://help.tableau.com/current/pro/desktop/ko-kr/r_connection_manage.htm)(Tableau Desktop 및 웹 작성 도움말)을 참조하십시오.  
  
**참고:** 2021.2부터 Einstein Discovery 분석 확장 프로그램은 여전히 사이트당 1개로 제한됩니다.

### 게시된 대시보드에서 데이터 설명의 설명 공유

데이터 설명의 새로운 사용자 인터페이스는 보다 광범위한 비즈니스 사용자를 위해 최적화되었습니다. 작성자(편집 권한이 있는 Creator 또는 Explorer)는 게시된 통합 문서의 대시보드 및 시트 Viewer(뷰어)를 위해 데이터 설명을 사용할 수 있습니다. Viewer(뷰어)는 뷰에서 관심 있는 마크를 선택하고 데이터 설명을 실행하여 이전보다 더 심도 있게 데이터를 탐색할 수 있습니다.

보기 모드의 데이터 설명 액세스는 기본적으로 설정되어 있지 않으므로 작성자가 이 옵션을 사용하도록 설정해야 합니다. 보기 모드에서 데이터 설명을 사용하도록 설정하는 방법에 대한 자세한 내용은 [데이터 설명에 대한 액세스 제어](https://help.tableau.com/current/online/ko-kr/explain_data_control_access.htm#EnableExplainData)을 참조하십시오.

데이터 설명에 대한 자세한 내용은 [데이터 설명을 통해 더 빠르게 통찰력 확보](https://help.tableau.com/current/online/ko-kr/explain_data.htm), [데이터 설명 시작](https://help.tableau.com/current/online/ko-kr/explain_data_basics.htm), [데이터 설명 사용을 위한 요구 사항 및 고려 사항](https://help.tableau.com/current/online/ko-kr/explain_data_requirements.htm#Control)를 참조하십시오.

### 사용자 지정 OAuth 구성

이제 사이트 관리자는 사이트에 대한 사용자 지정 OAuth 클라이언트를 구성하여 기본 OAuth 클라이언트를 재정의할 수 있습니다. 자세한 내용은 [사용자 지정 OAuth 구성](https://help.tableau.com/current/online/ko-kr/protected_auth.htm#custom_oauth_server)을 참조하십시오.

### Bridge를 사용하여 더 많은 데이터를 최신 상태로 유지

Bridge는 다음 커넥터를 추가적으로 지원합니다.

- Alibaba AnalyticsDB for MySQL
- Alibaba Data Lake Analytics
- Databricks
- Denodo
- Impala
- Kyvos

Bridge 연결에 대한 자세한 내용은 [Bridge와의 연결](https://help.tableau.com/current/online/ko-kr/to_sync_local_data.htm)을 참조하십시오.

### 새로운 관리자 인사이트 데이터 원본 탐색

새로운 관리자 인사이트 데이터 원본을 통해 Tableau Cloud 사이트에 대한 가시성을 높일 수 있습니다. 이제 그룹 데이터 원본에 연결하여 사용자의 그룹 멤버십을 식별하거나 사이트 콘텐츠 데이터 원본에 연결하여 사이트의 콘텐츠 항목에 대한 거버넌스 정보를 확인할 수 있습니다. 자세한 내용은 [관리자 인사이트를 사용하여 사용자 지정 뷰 만들기](https://help.tableau.com/current/online/ko-kr/adminview_insights.htm)를 참조하십시오.

### Tableau Catalog - Data Management의 일부

**필드 설명 추가** - 게시된 데이터 원본의 필드에 대한 설명을 추가한 다음 데이터 원본 페이지 계보 탭의 설명 열에 표시할 수 있습니다. 비주얼리제이션을 만들 때 데이터 탭에서 설명을 볼 수도 있습니다. 자세한 내용은 Tableau Desktop 및 웹 작성 도움말에서 [게시된 데이터 원본의 필드 설명 입력](https://help.tableau.com/current/pro/desktop/ko-kr/qs_content_page.htm#describe-fields-in-a-published-data-source)을 참조하십시오.

**데이터 품질 경고 업데이트**

- **경고 메시지에 서식 있는 텍스트 지원** - 데이터 품질 경고 메시지를 만들거나 편집할 때 텍스트에 굵게, 밑줄 및 기울임꼴 서식을 지정할 수 있으며 링크나 이미지를 포함할 수 있습니다. 자세한 내용은 [데이터 품질 경고 설정](https://help.tableau.com/current/online/ko-kr/dm_dqw.htm#how-to-set-a-quality-warning)을 참조하십시오.
- **경고에 필요한 메시지** - 데이터 품질 경고를 만들 때 사용자에게 표시할 메시지를 입력해야 합니다. (추출 새로 고침 또는 흐름 실패를 모니터링하도록 Tableau를 설정할 때 생성되는 경고에는 적용되지 않습니다.) 자세한 내용은 [데이터 품질 경고 설정](https://help.tableau.com/current/online/ko-kr/dm_dqw.htm#how-to-set-a-quality-warning)을 참조하십시오.

**상속된 설명이 Tableau Desktop에 표시됨** - 필드에 대한 설명이 필드의 업스트림에 있는 경우 설명의 상속 출처에 대한 정보와 함께 Tableau Desktop에 나타납니다. 자세한 내용은 Tableau Desktop 및 웹 작성 도움말에서 [게시된 데이터 원본의 필드 설명 입력](https://help.tableau.com/current/pro/desktop/ko-kr/qs_content_page.htm#describe-fields-in-a-published-data-source)을 참조하십시오.

**전체 테이블 이름이 나타남** - 테이블 페이지에 테이블의 전체 이름이 추가되었습니다.

**태그로 필터링** \- 이제 연결 대상 대화 상자에서 데이터베이스, 파일 및 테이블을 태그로 필터링할 수 있습니다.

**내장된 또는 내장되지 않은 자산 기준으로 필터링** - 외부 자산 페이지에서 내장된 또는 내장되지 않은 자산 범주별로 데이터베이스, 파일 및 테이블을 필터링할 수 있습니다.

### 웹에서 매개 변수 동작 만들기

이제 Tableau Cloud 및 Tableau Server 모두에서 매개 변수 동작을 만들 수 있습니다. 매개 변수 동작을 만들 때는 데이터가 비주얼리제이션에 표시되는 방식을 사용자 지정합니다. 또한 사용자가 비주얼리제이션과 직접 상호 작용하여 매개 변수 값을 변경할 수 있습니다. 자세한 내용은 [매개 변수 동작](https://help.tableau.com/current/pro/desktop/ko-kr/actions_parameters.htm)을 참조하십시오.

### 웹에서 집합 동작 만들기

이제 Tableau Cloud 및 Tableau Server 모두에서 집합 동작을 만들 수 있습니다. 집합을 사용하여 데이터의 하위 집합을 정의한 다음 집합 동작을 사용하여 뷰의 다른 데이터와 집합 멤버를 비교하는 방법을 제어합니다. 자세한 내용은 [집합 동작](https://help.tableau.com/current/pro/desktop/ko-kr/actions_sets.htm)을 참조하십시오.

2021년 4월에 추가된 기능

### Salesforce 인증

조직에서 Salesforce를 사용하는 경우 Tableau Cloud에서 OpenID Connect를 통한 Single Sign-On에 Salesforce 계정을 사용하도록 설정할 수 있습니다. Salesforce 인증을 사용하도록 설정하면 사용자가 Salesforce 로그인 페이지에서 자격 증명을 입력하게 되고 자격 증명은 Salesforce에서 관리 및 저장됩니다. 최소 구성이 필요할 수 있습니다. [Salesforce 인증](https://help.tableau.com/current/online/ko-kr/security_auth_sfdc.htm)을 참조하십시오.

2021년 3월에 추가된 기능

### 새롭게 설계된 알림 센터에서 새로운 댓글 및 공유 알림 보기

이제 Tableau 사이트의 오른쪽 위에 있는 종 아이콘을 선택하여 새로운 댓글 및 공유에 대한 알림을 볼 수 있습니다. 새롭게 설계된 알림 센터에는 흐름 및 추출 작업에 대한 업데이트도 표시됩니다. 이번 업데이트에서 이전 알림은 계속해서 이메일로 전송되지만 알림 센터에는 표시되지 않습니다. 이전 알림을 계속해서 이메일로 수신하려면 사이트 설정으로 이동합니다. 알림 관리에서 각 알림 유형에 대해 이메일을 선택합니다. 자세한 내용은 [Tableau 사이트 둘러보기](https://help.tableau.com/current/pro/desktop/ko-kr/navigating.htm)를 참조하십시오. 설정 정보는 [사이트 설정 참조](https://help.tableau.com/current/online/ko-kr/sites_add.htm)를 참조하십시오.

### Tableau Catalog - Data Management의 일부

**자동 데이터 품질 경고** - 추출 새로 고침 실패 및 흐름 실행 실패를 모니터링하도록 Tableau를 설정할 수 있습니다. 실패가 발생하면 데이터 품질 경고가 생성되고 사용자에게 표시됩니다. 자세한 내용은 [데이터 품질 경고 설정](https://help.tableau.com/current/online/ko-kr/dm_dqw.htm)을 참조하십시오.

**빠른 검색 결과 확장** - 이제 빠른 검색 결과에 외부 자산에 대한 태그가 포함됩니다.

#### Tableau 대시보드에 Einstein Discovery 예측 추가

새로운 Einstein Discovery 대시보드 확장 프로그램을 사용하면 사용자가 뷰에서 마크를 선택할 때 예측과 예측된 결과를 개선하기 위한 제안이 동적으로 업데이트됩니다. 작성자는 확장 프로그램 개체를 대시보드 캔버스로 끌어오고 확장 프로그램 갤러리에서 Einstein Discovery를 선택한 다음 Tableau Cloud에서 확장 프로그램을 구성할 수 있습니다. 자세한 내용은 [Tableau에서 Einstein Discovery 대시보드 확장 프로그램을 통해 예측 탐색](https://help.tableau.com/current/pro/desktop/ko-kr/einstein_discovery_dashboard_extension.htm)을 참조하십시오.

Salesforce 및 Tableau의 필요한 라이선스, 액세스 및 사용 권한에 대한 자세한 내용은 [액세스 요구 사항](https://help.tableau.com/current/pro/desktop/ko-kr/einstein_discovery_predictions.htm#Requirem)을 참조하십시오.

Einstein Discovery in Tableau에 대한 소개는 [tableau.com](https://www.tableau.com/ko-kr/)에서 [Einstein Discovery in Tableau](https://www.tableau.com/ko-kr/products/add-ons/einstein-discovery) 페이지 및 [데모](https://www.tableau.com/ko-kr/learn/webinars/einstein-discovery-tableau-demo)를 참조하십시오.

Einstein Discovery 대시보드 확장 프로그램을 사용하는 데 필요한 구성 단계에 대한 자세한 내용은 [Einstein Discovery 통합 구성](https://help.tableau.com/current/online/ko-kr/config_einstein_extensions.htm)을 참조하십시오.

2020년 12월에 추가된 기능

### 웹에서 추출 만들기

이제 Tableau Desktop을 사용하지 않고 웹 작성에서 직접 추출을 만들 수 있습니다. 자세한 내용은 [웹에서 추출 만들기](https://help.tableau.com/current/online/ko-kr/datasource_extract.htm)를 참조하십시오. 기존 통합 문서뿐만 아니라 새 통합 문서를 추출할 수 있습니다. 선택적으로 추출 생성을 백그라운드에서 실행할 수 있으며 완료되면 알림을 받을 수 있습니다. 이렇게 하면 추출이 생성되는 동안 작성 세션을 닫을 수 있으므로 시간이 오래 걸릴 수 있는 큰 추출에서 유용하게 사용할 수 있습니다.

### 웹에서 흐름 만들기 및 상호 작용

이제 Tableau Prep Builder, Tableau Server 또는 Tableau Cloud를 사용하여 데이터를 정리하고 준비하는 흐름을 만들 수 있습니다. 데이터에 연결하거나, 새 흐름을 만들거나, 기존 흐름을 편집하는 경우 작업하는 동안 몇 초마다 자동으로 저장됩니다. 사용자만 사용할 수 있는 초안 흐름을 만들거나 다른 사람이 사용할 수 있도록 흐름을 게시할 수 있습니다. 웹에서 바로 개별 흐름을 실행하거나, Data Management 기능이 있는 경우 Tableau Prep Conductor를 사용하여 일정에 따라 흐름을 자동으로 실행할 수 있습니다. 자세한 내용은 [웹에서 흐름 만들기 및 상호 작용](https://help.tableau.com/current/online/ko-kr/web_author_flows.htm)을 참조하십시오.

### 모음에서 항목 구성(제한적 미리 보기)

모음은 Tableau 콘텐츠를 구성할 수 있는 재생 목록과 같습니다. 개인적인 참조를 위해 비공개 모음을 만들거나 사이트의 다른 사용자가 볼 수 있는 공개 모음을 만들 수 있습니다. 자세한 내용은 [모음에서 항목 구성](https://help.tableau.com/current/pro/desktop/ko-kr/collections.htm)을 참조하십시오.

Tableau 관리자는 공개 모음 허용 사이트 설정을 변경하여 사용자가 모음을 공개로 설정할 수 있는지 여부를 제어할 수 있습니다.

모음은 Tableau Cloud의 제한적 미리 보기로 제공됩니다. 사이트가 미리 보기에 참여하지 않으면 모음이 표시되지 않습니다. 미리 보기에 참여하려는 Tableau 관리자인 경우 [여기에서 등록](https://www.surveymonkey.com/r/WPJSL6D)하십시오.

### Tableau Catalog 업데이트 - Data Management의 일부

Tableau Catalog는 Tableau Server 및 Tableau Cloud용으로 별도로 라이선스가 부여되는 Data Management 기능에 포함되어 있습니다. 자세한 내용은 [Tableau Catalog 정보](https://help.tableau.com/current/online/ko-kr/dm_catalog_overview.htm)를 참조하십시오.

이 릴리스에는 다음과 같은 기능이 포함되어 있습니다.

**데이터 품질 경고 기록 관리 뷰** - 사이트 관리자는 미리 구축된 관리 뷰인 데이터 품질 경고 기록을 사용하여 사이트에서 데이터 품질 경고가 어떻게 사용되고 있는지 확인할 수 있습니다. 자세한 내용은 [데이터 품질 경고 기록](https://help.tableau.com/current/online/ko-kr/dm_adminview_dqw.htm)을 참조하십시오.

**Tableau Desktop에서 품질 경고 세부 정보 보기** - Tableau Desktop 사용자는 데이터 탭의 경고 아이콘을 마우스오버하여 통합 문서의 데이터에 영향을 미치는 데이터 품질 경고와 관련된 세부 정보를 볼 수 있습니다. 자세한 내용은 [데이터 품질 경고 설정](https://help.tableau.com/current/online/ko-kr/dm_dqw.htm)을 참조하십시오.

**메트릭이 계보에 나타나고 데이터 품질 경고를 표시함** - 이제 데이터 품질 경고가 경고의 영향을 받는 메트릭에 나타납니다. 또한 계보 도구에 메트릭이 표시되므로 영향 분석을 수행할 때 메트릭이 데이터 변경에 의해 어떻게 영향을 받는지 확인할 수 있습니다. 자세한 내용은 [메트릭 만들기 및 문제 해결(사용 중지)](https://help.tableau.com/current/online/ko-kr/metrics_create.htm#metrics-appear-in-tableau-catalog)을 참조하십시오.

### Tableau Prep Conductor 업데이트 - Data Management의 일부

이제 Data Management는 Tableau Prep Conductor를 사용하여 흐름을 예약하고 모니터링하는 경우에만 필요합니다. 다른 흐름 관련 작업은 더 이상 Data Management를 요구하지 않습니다. 자세한 내용은 [Tableau Prep Conductor](https://help.tableau.com/current/online/ko-kr/prep_conductor_online_intro.htm)를 참조하십시오.

### 분석 확장 프로그램

분석 확장 프로그램을 사용하면 R 및 Python과 같은 언어와 다른 도구 및 플랫폼을 사용하여 통합 문서에서 Tableau 동적 계산을 확장할 수 있습니다. 이러한 설정 끝점을 사용하면 Tableau Cloud의 사이트에서 분석 확장 프로그램을 구성할 수 있습니다. 자세한 내용은 [분석 확장 프로그램에 대한 연결 구성](https://help.tableau.com/current/online/ko-kr/config_r_tabpy.htm)을 참조하십시오.

### 데이터에 질문 사용량 및 채택 관리 뷰

이제 새로운 데이터에 질문 사용량 관리 뷰를 사용하여 사용자가 사이트에서 데이터에 질문에 참여하는 방식을 확인할 수 있습니다. 대시보드에는 헤드라인 값 메트릭과 함께 상위 데이터에 질문 사용자, 데이터 원본 및 데이터 원본 소유자가 강조 표시됩니다. 자세한 내용은 [데이터에 질문 사용량](https://help.tableau.com/current/online/ko-kr/adminview_ask_data_usage.htm)을 참조하십시오.

2020년 9월 및 10월에 추가된 기능

### Bridge(레거시) 일정이 새 위치로 이동됨

데이터를 최신으로 유지하기 위해 Bridge(레거시) 일정을 사용해야 하는 추출 데이터 원본의 경우 데이터 원본 페이지의 동작 메뉴에 있는 새 위치에서 Bridge(레거시) 일정을 찾아 구성할 수 있습니다. 자세한 내용은 [사설망 새로 고침 일정 설정](https://help.tableau.com/current/online/ko-kr/to_sync_schedule.htm)을 참조하십시오.

![Bridge로 일정을 예약할 수 있는 옵션이 있는 Tableau Bridge 드롭다운 메뉴입니다.](/tableau/current/ko-kr/online/ko-kr/Img/bridge_schedule_leg_actions_menu.png)

**참고:** 권장 일정은 위치가 변경되지 않았으며 Online 새로 고침 일정과 계속 통합됩니다. 하지만 권장 일정은 이 통합을 더 잘 반영하기 위해 더 이상 "권장"으로 표시되지 않습니다. 여기에 설명된 모든 Bridge 관련 업데이트는 새로운 Online [일정 예약 환경](https://help.tableau.com/current/online/ko-kr/schedule_add.htm#Add)을 지원하기 위해 만들어졌습니다.

### 사용자 지정 추출 새로 고침 일정

이제 추출 새로 고침 일정을 완전히 사용자 지정할 수 있으며 더 이상 미리 채워진 일정 목록에서 선택할 필요가 없습니다. 이제 추출 새로 고침을 위해 사용자 지정된 시간별, 일별, 주별 및 월별 일정을 만들고 관리할 수 있습니다.

자세한 내용은 [Tableau Cloud에서 새로 고침 예약](https://help.tableau.com/current/online/ko-kr/schedule_add.htm)을 참조하십시오.

### 웹 페이지 개체 해제

대시보드의 웹 페이지 개체가 대상 URL을 표시하지 않도록 하려면 사이트 설정에서 웹 페이지 개체 사용을 선택 취소합니다.

2020년 8월에 추가된 기능

### 추출을 위한 사이트 표준 시간대 설정

사이트에서 추출 기반 데이터 원본의 기본 표준 시간대는 UTC(협정 세계시)입니다. 이제 사이트 관리자가 다른 표준 시간대를 선택하여 설정할 수 있습니다.

자세한 내용은 [시간 설정 변경](https://help.tableau.com/current/online/ko-kr/tz_for_extracts.htm)을 참조하십시오.

### 비활성 통합 문서에 대한 추출 새로 고침을 자동으로 일시 중단

리소스를 절약하기 위해 Tableau는 비활성 통합 문서에 대한 추출 새로 고침 작업을 자동으로 일시 중단할 수 있습니다. 이 기능은 전체 추출 새로 고침에만 적용되며 증분 추출 새로 고침에는 적용되지 않습니다. 이 기능은 매주 한 번 이상의 빈도로 실행되는 새로 고침 일정에만 적용됩니다.

자세한 내용은 [비활성 통합 문서 및 데이터 원본에 대한 추출 새로 고침을 자동으로 일시 중단](https://help.tableau.com/current/online/ko-kr/extract_auto_suspend.htm)을 참조하십시오.

### 로그인 시 역할 부여로 사용자 그룹의 라이선스 관리

관리자는 사용자 그룹에 대한 최소 사이트 역할을 설정하고 해당 사용자 그룹을 만들거나 수정할 때 로그인 시 역할 부여를 선택할 수 있습니다. 로그인 시 역할 부여를 사용하면 관리자가 그룹별로 사이트 역할 기능을 지정하고 실제로 필요할 때 사용자에게 라이선스를 프로비저닝할 수 있으므로 라이선스 관리에 필요한 수동 작업이 줄어듭니다. 사용자가 로그인할 때까지 라이선스 부여를 지연시킴으로써 관리자는 비활성 사용자에게 라이선스를 부여하지 않으면서 라이선스 프로비저닝을 간소화할 수 있습니다. 자세한 내용은 [로그인 시 라이선스 부여](https://help.tableau.com/current/online/ko-kr/grant_role.htm)를 참조하십시오.

### 아키이브를 위한 오래된 콘텐츠 태그

2020.2에 도입된 오래된 콘텐츠 관리 뷰에 이제 오래된 콘텐츠에 태그를 지정할 수 있는 기능이 추가되었습니다. 나중에 이 태그가 지정된 콘텐츠를 아카이브하도록 선택할 수 있습니다. 자세한 내용은 오래된 콘텐츠를 참조하십시오.

### Tableau Catalog 업데이트 - Data Management의 일부

Tableau Catalog는 Tableau Server 및 Tableau Cloud용으로 별도로 라이선스가 부여되는 Data Management에 포함되어 있습니다. Tableau Catalog에 대한 자세한 내용은 [Tableau Catalog 정보](https://help.tableau.com/current/online/ko-kr/dm_catalog_overview.htm)를 참조하십시오.

이 릴리스에는 다음과 같은 기능이 포함되어 있습니다.

**Tableau Desktop에서 데이터 품질 경고 확인** - Tableau Desktop에서 데이터 품질 경고가 있는 통합 문서를 열면 통합 문서 시트 페이지의 데이터 탭에 경고 아이콘(파란색 원 또는 느낌표가 있는 노란색 삼각형)이 나타납니다. 자세한 내용은 [데이터 품질 경고 설정](https://help.tableau.com/current/online/ko-kr/dm_dqw.htm)을 참조하십시오.

**'민감한 데이터' 경고 유형 추가** - 이 새로운 경고 유형을 사용하여 조직의 민감한 데이터에 대한 데이터 품질 경고를 설정할 수 있습니다. 자세한 내용은 [데이터 품질 경고 설정](https://help.tableau.com/current/online/ko-kr/dm_dqw.htm)을 참조하십시오.

**내장된 자산이 외부 자산에 나열됨** - 이제 외부 자산 페이지에 나열된 내장된 자산을 볼 수 있습니다. 자세한 내용은 [계보를 사용한 영향 분석](https://help.tableau.com/current/online/ko-kr/dm_lineage.htm#embedded-asset-appears-in-external-assets)을 참조하십시오.

**외부 자산 태그 지정** - 데이터베이스, 테이블 및 열에 태그를 추가할 수 있으며, 무엇보다 개인 식별 정보(PII)가 있는 테이블 및 열에 태그를 지정할 수 있습니다. 자세한 내용은 Tableau Desktop 및 웹 작성 도움말에서 [항목 태그](https://help.tableau.com/current/pro/desktop/ko-kr/tags.htm)를 참조하십시오.

### 웹 작성 및 뷰 상호 작용

웹 작성 및 웹의 뷰 상호 작용과 관련된 새로운 기능과 향상된 기능은 [Tableau 사용자의 새로운 기능](https://help.tableau.com/current/pro/desktop/ko-kr/whatsnew_previous_versions_desktop_webauthor.htm#version-20203) 및 [웹 작성 및 Tableau Desktop 기능 비교](https://help.tableau.com/current/pro/desktop/ko-kr/server_desktop_web_edit_differences.htm)에 나와 있습니다. 웹 작성 및 웹의 뷰 상호 작용과 관련된 항목은 [웹에서 Tableau 사용](https://help.tableau.com/current/pro/desktop/ko-kr/web_author_home.htm)에 나와 있습니다.

2020년 6월에 추가된 기능

### Tableau Bridge

**Bridge 업그레이드 또는 설치가 필요하지 않음 – 게시자용**

온프레미스 관계형 데이터에 연결되는 데이터 원본에서 배타적으로 작업하는 게시자의 경우 더 이상 현재 클라이언트를 유지하거나 최신 클라이언트로 업그레이드할 필요가 없습니다. 권장 일정(다음 글머리 기호)을 사용하여 새로 고침 일정을 마이그레이션하고 관리자가 하나 이상의 Bridge 2020.2 클라이언트를 설치 및 설정했다면 모든 설정이 완료된 것입니다. 자세한 내용은 [사설망 새로 고침 일정 설정](https://help.tableau.com/current/online/ko-kr/to_sync_schedule.htm)을 참조하십시오.

**통합 새로 고침 일정**

Bridge의 새로 고침 일정이 이제 Tableau Cloud 새로 고침 일정과 통합되었습니다. 게시자의 경우 권장 일정이라고 하는 통합 새로 고침 일정은 다음과 같은 의미입니다.

- 자신의 데이터 원본을 보다 정확하고 유연하게 관리할 수 있습니다.
- 연결 자격 증명 업데이트와 같은 특정 데이터 원본 관리 작업에 대한 사이트 관리자 의존도가 줄어듭니다.

![권장되는 새로 고침 일정을 포함하는 추출 새로 고침 예약 대화 상자입니다.](/tableau/current/ko-kr/online/ko-kr/Img/bridge_schedule_rec.png)

자세한 내용은 [Bridge 새로 고침 일정 및 Bridge 레거시 일정 비교](https://help.tableau.com/current/online/ko-kr/to_sync_schedule.htm#schedules)을 참조하십시오.

**사설 클라우드 데이터를 최신으로 유지**

Bridge를 사용하여 사설망 내부에서만 액세스할 수 있는 클라우드 데이터를 최신 상태로 유지하십시오. 자세한 내용은 [사설 클라우드 데이터에 연결](https://help.tableau.com/current/online/ko-kr/to_bridge_vpc.htm)을 참조하십시오.

**추출 새로 고침을 위한 풀링 사용**

클라이언트는 라이브 쿼리뿐만 아니라 추출 새로 고침을 네트워크의 모든 2020.2 클라이언트에 풀링할 수 있습니다. 사이트 관리자에게 추출 새로 고침 풀링은 다음과 같은 의미입니다.

- 가용성 제공, 처리량 및 지연 시간에 집중할 수 있습니다.
- 라이브 쿼리 및 추출 새로 고침 작업 부하의 특성과 일치하도록 클라이언트 풀의 구성을 최적화할 수 있습니다.

자세한 내용은 [풀 구성](https://help.tableau.com/current/online/ko-kr/to_enable_bridge_live_connections.htm)를 참조하십시오.

**업데이트된 설정 페이지**

사이트 관리자는 간소화된 Bridge 설정 페이지를 사용하여 풀에 포함하거나 제외할 클라이언트를 구성할 수 있고, 경고 아이콘을 표시하여 어떤 클라이언트를 최신 버전으로 업그레이드해야 하는지 쉽게 알 수 있습니다. 자세한 내용은 [풀 구성](https://help.tableau.com/current/online/ko-kr/to_enable_bridge_live_connections.htm#registered)를 참조하십시오.

![클라이언트 연결 상태를 표시하는 테이블입니다.](/tableau/current/ko-kr/online/ko-kr/Img/bridge_settings_pooling_warning.png)

**참고:** 경고 아이콘은 다운로드할 수 있는 최신 클라이언트가 있는 경우에만 표시됩니다. 경고 아이콘은 클라이언트 또는 관련 Bridge 데이터 원본에 문제가 있음을 나타내는 것이 아닙니다.

2020년 5월에 추가된 기능

### 추출 새로 고침을 위한 사이트 용량 업데이트

사이트 성능을 개선하고 일관된 일정 예약 환경을 보장하기 위해 사이트에는 일별 동시 추출 새로 고침 용량이 할당됩니다. 자세한 내용은 [Tableau Cloud 용량](https://help.tableau.com/current/online/ko-kr/to_site_capacity.htm)을 참조하십시오.

### 관계를 사용하여 다중 테이블 분석을 위한 데이터 결합

관계는 Tableau에서 다중 테이블 분석을 위해 데이터를 결합하는 새로운 유연한 방식입니다. 이제 데이터 원본은 새로운 논리적 계층에서 다중 테이블 데이터 모델을 지원합니다. Tableau는 데이터 원본에서 개별 테이블을 인식하고 각 테이블의 기본 세부 수준에서 집계를 수행합니다.

Creator는 관계를 사용하여 테이블을 결합할 수 있습니다. 논리적 테이블 간의 관계를 사용하면 평균이나 총계와 같은 집계를 제어하는 특수한 계산을 작성할 필요 없이 더 쉽게 올바른 세부 수준에서 다중 테이블 데이터를 탐색하고 분석할 수 있습니다.

관계를 위해 조인 유형을 지정할 필요는 없습니다. 분석 중에 Tableau가 필드와 워크시트의 분석 컨텍스트를 기반으로 적절한 조인 유형을 자동으로 선택합니다.

**참고**: Tableau Server 또는 Tableau Cloud 웹 작성의 데이터 원본 페이지에서 관계를 편집할 수 있으려면 통합 문서에서 내장된 데이터 원본을 사용해야 합니다. 게시된 데이터 원본의 데이터 모델을 편집할 수 없습니다.

다중 테이블 분석을 지원하면서 Tableau 인터페이스의 여러 부분이 변경되었습니다. 데이터 원본 페이지(캔버스, 데이터 그리드), 데이터 보기 창 및 워크시트의 데이터 패널이 모두 다중 테이블 분석 환경을 지원하도록 업데이트되었습니다. 자세한 내용은 [다양한 인터페이스 변경 사항](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_datamodel_whatschanged.htm#data-source-page-changes)을 참조하십시오.

**참고**: Tableau 2020.2 이상에서 데이터 보기 열 순서가 변경되었습니다. 이 변경은 관계 및 논리적 테이블을 지원하는 데 필요합니다. 자세한 내용은 [Tableau 2020.2 이상의 데이터 보기 열 순서 변경 사항](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_datamodel_whatschanged.htm#ViewDataColOrderChange)을 참조하십시오.

관계에 대한 자세한 내용과 데이터 원본 변경 내용에 대해서는 다음 항목을 참조하십시오.

- [2020.2에서 데이터 원본 및 분석의 변경된 기능](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_datamodel_whatschanged.htm)
- [2020.2의 관계, 데이터 모델 및 데이터 원본에 대한 질문](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_datamodel_faq.htm)
- [Tableau 데이터 모델](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_datamodel.htm)
- [데이터 연관](https://help.tableau.com/current/pro/desktop/ko-kr/relate_tables.htm) 및 [성능 옵션을 사용하여 관계 최적화](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_relationships_perfoptions.htm)
- [관계를 사용하는 다중 테이블 데이터 원본에서 분석이 작동하는 방식](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_multitable_analysis_overview.htm)
- [다중 테이블 분석 문제 해결](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_multitable_analysis_overview.htm#Troubles)
- [단계별 과정: 관계에 대한 두려움 극복](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_dont_be_scared.htm)

Tableau 블로그 게시물: [관계 1부: Tableau의 새로운 데이터 모델링 소개(영문)](https://www.tableau.com/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)도 참조하십시오.

### 데이터를 추적하는 메트릭 만들기

메트릭을 사용하여 데이터 변경 사항을 추적할 수 있습니다. 사용자는 뷰에서 메트릭을 만들고 해당 메트릭을 사용하여 일별 매출과 같은 주요 수치를 모니터링할 수 있습니다. 사용자가 메트릭을 만드는 방법에 대한 자세한 내용은 [메트릭 만들기 및 문제 해결(사용 중지)](https://help.tableau.com/current/online/ko-kr/metrics_create.htm)을 참조하십시오.

![그리드의 여러 메트릭](/tableau/current/ko-kr/online/ko-kr/Img/metrics_grid.png)

Tableau Cloud 관리자는 사용자가 메트릭을 만들 수 있게 하거나 사이트에서 메트릭을 사용하지 않도록 설정할 수 있습니다. 자세한 내용은 [메트릭에 대한 설정](https://help.tableau.com/current/online/ko-kr/metrics_admin.htm)을 참조하십시오.

### 사용자가 빠르게 집합의 멤버를 수정할 수 있도록 집합 컨트롤 추가

집합 컨트롤이 있으면 대상 사용자가 편집 모드를 사용할 필요 없이 집합의 멤버를 선택할 수 있습니다. 사용자는 뷰에서 카드와 직접 상호 작용하여 간단하게 집합 멤버를 추가하거나 제거할 수 있습니다. 집합 동작과 함께, 관심 집합을 쉽게 시각화할 수 있게 만드는 두 가지 강력한 보완 기능이 제공됩니다.

자세한 내용은 [집합 만들기](https://help.tableau.com/current/pro/desktop/ko-kr/sortgroup_sets_create.htm)를 참조하십시오. 또한 블로그 게시물 [집합 컨트롤이 있는 사용자 친화적인 패키지의 강력한 분석 기능(영문)](https://www.tableau.com/about/blog/2020/4/powerful-analytics-user-friendly-package-set-control)도 확인하십시오.

### 직접 비주얼리제이션과 상호 작용하여 집합의 값 추가 또는 제거

이제 집합 동작을 사용하면 작성자와 대상 사용자가 비주얼리제이션 자체를 사용하여 집합의 값을 증분식으로 추가하거나 제거할 수 있습니다. 비주얼리제이션과 상호 작용하여 포함하거나 제외할 마크를 선택하면 됩니다. 새로운 집합 컨트롤 기능과 함께, 데이터에 대한 심층 정보를 얻을 수 있는 두 가지 강력한 방법이 제공됩니다.

자세한 내용은 [집합 동작](https://help.tableau.com/current/pro/desktop/ko-kr/actions_sets.htm)을 참조하십시오.

### 브라우저에서 통합 문서 업로드 및 열기

이제 사용자가 Tableau Desktop, REST API 또는 TabCmd를 통해 게시하지 않고도 Tableau 통합 문서를 Tableau 사이트에 업로드할 수 있습니다. Tableau 사이트에서 Creator 또는 Explorer(게시 가능) 사이트 역할이 있는 사용자는 새로 만들기 > 통합 문서 업로드를 선택하여 .twb 또는 .twbx 파일(최대 50MB)을 프로젝트에 업로드할 수 있습니다. 자세한 내용은 [Tableau 사이트에 통합 문서 업로드](https://help.tableau.com/current/pro/desktop/ko-kr/upload.htm)를 참조하십시오.

![새 프로젝트, 통합 문서 또는 흐름을 만들거나 기존 통합 문서를 업로드하기 위한 옵션이 있는 메뉴입니다.](/tableau/current/ko-kr/online/ko-kr/Img/uploadworkbook.png)

### Tableau Cloud의 홈에서 대시보드 스타터 액세스

이제 사이트 관리자 Creator는 Tableau Cloud의 홈페이지에서 대시보드 스타터에 액세스할 수 있습니다. 이러한 미리 설계된 대시보드를 사용하여 Salesforce 또는 ServiceNow ITSM과 같은 공통 비즈니스 응용 프로그램에서 빠르게 데이터를 시각화할 수 있습니다. 자세한 내용은 [액셀러레이터를 사용하여 빠르게 데이터 시각화](https://help.tableau.com/current/online/ko-kr/accelerators.htm)를 참조하십시오.

### Tableau Catalog 업데이트 - Data Management의 일부

Tableau Catalog는 Tableau Server 및 Tableau Cloud용으로 별도로 라이선스가 부여되는 Data Management 기능에 포함되어 있습니다. Tableau Catalog에 대한 자세한 내용은 [Tableau Catalog 정보](https://help.tableau.com/current/online/ko-kr/dm_catalog_overview.htm)를 참조하십시오.

이 릴리스에는 다음과 같은 기능이 포함되어 있습니다.

**중요 경고의 표시 유형 높임** \- 데이터 품질 경고를 더 높은 표시 유형으로 설정하면 경고의 영향을 받는 비주얼리제이션의 사용자가 알림을 보게 되고 경고가 Tableau의 여러 위치에서 다른 항목보다 훨씬 잘 보이는 노란색으로 표시됩니다. 자세한 내용은 Tableau Desktop 및 웹 작성 도움말에서 [데이터 품질 경고 설정](https://help.tableau.com/current/online/ko-kr/dm_dqw.htm) 및 [뷰의 데이터 탐색 및 분석](https://help.tableau.com/current/pro/desktop/ko-kr/data_explore_analyze_interact.htm#use-data-details-to-see-visualization-information)의 "데이터 세부 정보를 사용하여 비주얼리제이션 정보 표시"를 참조하십시오.

**대시보드가 계보 패널에 나타남** - 계보에서 대시보드 항목을 선택하면 다운스트림 대시보드의 목록을 볼 수 있습니다. 자세한 내용은 [계보를 사용한 영향 분석](https://help.tableau.com/current/online/ko-kr/dm_lineage.htm)을 참조하십시오.

**인증 상태 및 데이터 품질 경고 기반 외부 자산 필터링** - 검색을 사용하여 외부 자산에 대한 선택 항목 범위를 좁힐 수 있을 뿐만 아니라, 이제 데이터베이스, 파일 및 테이블을 인증 상태 및 데이터 품질 경고를 기준으로 필터링할 수 있습니다.

**연결 시 더 많은 필터** \- 데이터에 연결할 때 연결 유형을 기반으로 데이터베이스 및 테이블을 필터링할 수 있습니다.

### 새로운 기능에 대한 추가 정보

웹 작성 및 웹의 뷰 상호 작용과 관련된 다른 새로운 기능과 향상된 기능은 [Tableau 사용자의 새로운 기능](https://help.tableau.com/current/pro/desktop/ko-kr/whatsnew_previous_versions_desktop_webauthor.htm#version-20202) 및 [웹 작성 및 Tableau Desktop 기능 비교](https://help.tableau.com/current/pro/desktop/ko-kr/server_desktop_web_edit_differences.htm)에 나와 있습니다. 웹 작성 및 웹의 뷰 상호 작용과 관련된 항목은 [웹에서 Tableau 사용](https://help.tableau.com/current/pro/desktop/ko-kr/web_author_home.htm)에 나와 있습니다.

2020년 2월에 추가된 기능

### 동적 매개 변수를 사용하여 자동으로 매개 변수 새로 고침

이제 매개 변수의 현재 값을 단일 값, 뷰 독립적 계산의 결과가 되도록 설정할 수 있습니다. 또한 데이터 원본 열을 기반으로 매개 변수의 값 목록(또는 도메인)을 새로 고칠 수 있습니다. 즉, 통합 문서가 열리고 Tableau가 매개 변수로 참조되는 데이터 원본에 연결할 때마다 통합 문서에서 해당 매개 변수를 참조하는 모든 자리가 최신 값 또는 도메인을 사용하게 됩니다.

자세한 내용은 [매개 변수 만들기](https://help.tableau.com/current/pro/desktop/ko-kr/parameters_create.htm)를 참조하십시오.

### 외부 ID 공급자를 통해 사용자 프로비저닝 및 그룹 동기화 자동화

IdP(ID 공급자)를 사용하여 Tableau Cloud의 사용자 추가 또는 제거와 그룹의 멤버 추가 또는 제거를 자동화할 수 있습니다. Tableau Cloud IdP 사용자 관리에서는 SCIM(System for Cross-domain Identity Management) 표준을 사용합니다. SCIM은 사용자 ID 정보의 교환을 자동화하기 위한 공개 표준입니다. 현재 다음과 같은 IdP에서 SCIM을 지원합니다.

- Okta
- OneLogin

SCIM은 Tableau Cloud와 같은 클라우드 응용 프로그램에서 사용자를 프로비저닝하는 데 사용됩니다. 클라우드 IdP에서는 사용자 ID를 중앙에서 관리하며, 여기에는 사용자를 응용 프로그램 및 그룹에 할당하는 작업이 포함됩니다. IdP에서는 SCIM 표준을 사용하여 다운스트림 응용 프로그램을 IdP를 통해 설정된 이러한 프로비저닝 할당과 동기화합니다. 이 방법으로 사용자를 관리하면 보안이 향상되고 Tableau Cloud 사이트 관리자가 사이트 사용자 및 그룹 멤버십을 관리하기 위해 수행해야 하는 수작업을 크게 줄일 수 있습니다.

자세한 내용은 [SCIM](https://help.tableau.com/current/online/ko-kr/scim_config_online.htm)를 참조하십시오.

### 로그인 기반 라이선스 관리 지원

로그인 기반 라이선스 관리를 사용하면 Tableau Server 및 Tableau Cloud에서 Creator 역할을 가진 사용자의 라이선스를 관리할 수 있습니다. Explorer 또는 Viewer(뷰어) 역할을 가진 사용자는 이 기능을 사용할 수 없습니다. Tableau Server 또는 Tableau Cloud과 함께 역할 기반 구독을 사용하는 경우 로그인 기반 라이선스 관리를 사용하면 별도의 Tableau Desktop 및 Tableau Prep Builder 제품 키가 필요하지 않으므로 라이선스 관리가 간소화됩니다. 온프레미스 Tableau Server의 경우 하나 이상의 제품 키만 관리하면 되며 Tableau Cloud의 경우 제품 키를 전혀 관리할 필요가 없습니다.

자세한 내용은 [로그인 기반 라이선스 관리를 사용하여 Tableau 활성화](https://help.tableau.com/current/online/ko-kr/license_lblm.htm)를 참조하십시오.

### 사용 권한 대화 상자 업데이트

새 사용 권한 대화 상자를 사용하여 더 빠르게 사용 권한을 설정하십시오. 새로운 사용 권한 [템플릿](https://help.tableau.com/current/online/ko-kr/permissions.htm#templates) 및 기능 그룹화는 공통적인 사용자 시나리오와 일치합니다. 사용 권한 규칙을 편집하는 것이 직접 편집하는 것보다 훨씬 쉽습니다. 편집 모드로 진입하려면 두 번 클릭하십시오. 미리 선택할 필요 없이 그룹과 사용자를 동시에 검색할 수 있습니다. 사용자 지정 사용 권한 규칙을 [복사](https://help.tableau.com/current/online/ko-kr/permissions.htm#copy-and-paste-permissions)하여 다른 그룹 또는 사용자에게 붙여 넣을 수 있습니다. 또한 새로운 설정을 사용하여 프로젝트 관리를 [프로젝트 리더](https://help.tableau.com/current/online/ko-kr/permissions.htm#set-a-project-leader)에게 보다 직관적으로 위임할 수 있습니다. 사용 권한에 대한 자세한 내용은 [사용 권한](https://help.tableau.com/current/online/ko-kr/permissions.htm)을 참조하십시오.

### 중첩 프로젝트 잠금

이제 훨씬 유연하게 사용 권한을 조절할 수 있습니다. 중첩된 프로젝트에서 독립적으로 프로젝트 사용 권한을 잠글 수 있습니다. 최상위 프로젝트는 사용 권한 모델이 서로 다른 프로젝트들에 대한 구성 컨테이너 역할을 합니다. 관리자가 아닌 사용자가 새 잠김 프로젝트를 만들 수 있습니다. 자세한 내용은 [콘텐츠 사용 권한 잠그기](https://help.tableau.com/current/online/ko-kr/permissions.htm#lock-content-permissions)를 참조하십시오.

### **지금 실행** 설정

이 새로운 설정을 사용하여 관리자는 사용자가 수동으로 추출 새로 고침, 흐름 실행 및 구독을 실행하는 것을 허용할지, 아니면 차단할지를 구성할 수 있습니다. 지금 실행 설정은 일반 설정 페이지에 있으며, 기본적으로 사용자가 수동으로 작업을 실행할 수 있도록 선택됩니다.

### Tableau Catalog 업데이트 - Data Management의 일부

Tableau Catalog는 Tableau Server 및 Tableau Cloud용으로 별도로 라이선스가 부여되는 Data Management 기능에 포함되어 있습니다. Tableau Catalog에 대한 자세한 내용은 [Tableau Catalog 정보](https://help.tableau.com/current/online/ko-kr/dm_catalog_overview.htm)를 참조하십시오.

이 릴리스에는 다음과 같은 기능이 포함되어 있습니다.

**커넥터 추가** - 더 많은 외부 자산의 데이터에 연결할 수 있습니다. Google Big Query, Google 드라이브, Google 스프레드시트, Box, Dropbox 및 OneDrive 커넥터에 대한 지원을 추가했습니다.

**통합 문서 만들기** - 외부 자산 페이지 또는 Catalog 지원 연결의 데이터베이스 또는 테이블 페이지에서 통합 문서를 만들 수 있습니다. 자세한 내용은 Tableau Desktop 및 웹 작성 도움말의 [Creator: 웹 작성 시작](https://help.tableau.com/current/pro/desktop/ko-kr/getstarted_web_authoring.htm#tableau-catalog-users-create-workbooks-from-external-assets)에서 "Tableau Catalog 사용자가 외부 자산에서 통합 문서 만들기"를 참조하십시오.

**인증 상태 및 데이터 품질 경고 기반 필터링** - 인증 상태를 기준으로 데이터 원본, 데이터베이스, 파일 및 테이블을 필터링하고, 연결을 기준으로 데이터 원본을 필터링하고, 데이터 품질 경고를 기준으로 데이터베이스 및 테이블을 필터링할 수 있습니다. 자세한 내용은 Tableau Desktop 및 웹 작성 도움말에서 [Creators: 웹에서 데이터에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/creator_connect.htm#open-the-connect-to-data-page)의 “데이터에 연결 페이지 열기” 또는 [Tableau Server 또는 Tableau Cloud를 사용하여 데이터에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/examples_tableauserver.htm#connect-from-tableau-desktop)의 "Tableau Desktop에서 연결"을 참조하십시오.

**데이터 세부 정보 패널 개선** -

- 지난 12주 동안 시트 또는 대시보드를 본 횟수를 사용하는 스파크라인을 볼 수 있습니다.
- 뷰에 경고가 있는 경우 쉽게 확인할 수 있습니다.
- 필드를 확장하여 필드 메타데이터(예: 설명 또는 계산)를 확인할 수 있습니다.
- 통합 문서의 필드가 설명을 상속하는 경우 설명이 제공되는 위치를 확인할 수 있습니다.
    
    자세한 내용은 Tableau Desktop 및 웹 작성 도움말에서 [뷰의 데이터 탐색 및 분석](https://help.tableau.com/current/pro/desktop/ko-kr/data_explore_analyze_interact.htm#use-data-details-to-see-visualization-information)의 "데이터 세부 정보를 사용하여 비주얼리제이션 정보 표시"를 참조하십시오.

2019년 10월에 추가된 기능

### 웹 작성 및 뷰 상호 작용

웹 작성 및 웹의 뷰 상호 작용과 관련된 새로운 기능과 향상된 기능의 포괄적인 목록에 대해서는 [Tableau 사용자의 새로운 기능](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#whatsnew_desktop.htm) 및 [웹 작성 및 Tableau Desktop 기능 비교](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#server_desktop_web_edit_differences.htm)에서 "웹에서 데이터 준비, 작성 및 보기" 아래에 나와 있는 기능을 참조하십시오. 웹 작성 및 웹의 뷰 상호 작용과 관련된 항목은 [웹에서 Tableau 사용](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#web_author_home.htm)에 나와 있습니다.

### 뷰에 대한 추천 항목

이제 Tableau Cloud는 사용자가 관련 콘텐츠를 쉽게 탐색할 수 있도록 뷰에 대한 추천 항목을 제공합니다. 이러한 추천 항목에 대해 자세히 알아보려면 [권장 뷰 검색](https://help.tableau.com/current/pro/desktop/ko-kr/recommendations.htm)을 참조하십시오.

설정 페이지의 뷰에 대한 추천 항목 아래에 있는 옵션을 조정하여 사이트에 추천 항목이 나타나는지 여부 또는 추천 항목 도구 설명에 사용자 이름이 나타나는지 여부를 제어할 수 있습니다.

### 테이블 비주얼리제이션 개선 사항

이제 작성자가 최대 50개 열이 있는 넓은 테이블을 만들 수 있습니다. 또한 불연속형 필드가 있는 넓은 테이블을 이제 가로로 스크롤할 수 있습니다. 자세한 내용은 [테이블 구조 정의](https://help.tableau.com/current/pro/desktop/ko-kr/formatting_tableoptions.htm)를 참조하십시오. 또한 [datavis.blog](https://datavis.blog/)에서 Tableau Public Ambassador Marc Reid가 작성한 [50열 테이블(영문)](https://datavis.blog/2019/10/07/50-column-tables/)에 대한 게시물도 참조하십시오.

### 웹에서 추출 만들기

이제 Tableau Desktop을 사용하지 않고 브라우저에서 추출을 만들 수 있습니다. 자세한 내용은 [웹에서 추출 만들기](https://help.tableau.com/current/online/ko-kr/datasource_extract.htm)를 참조하십시오. 또한 tabcmd에서 새로운 `createextracts` 및 `deleteextracts` 명령을 사용하여 게시된 통합 문서 또는 데이터 원본에 대한 추출을 만들거나 삭제할 수 있습니다. 자세한 내용은 [tabcmd 명령](https://help.tableau.com/current/online/ko-kr/tabcmd_cmd.htm)을 참조하십시오.

### 관리자 인사이트에서 뷰 로드 시간 얻기(베타)

관리자 인사이트의 최신 버전에 포함된 기능은 비주얼리제이션 로드 시간 드릴다운 대시보드와 TS 웹 요청 데이터 원본입니다. 이 두 리소스를 사용하면 뷰를 작성하는 사용자가 뷰를 사용하는 사용자의 환경을 보다 쉽게 이해할 수 있습니다. 자세한 내용은 [미리 작성된 통합 문서 탐색](https://help.tableau.com/current/online/ko-kr/adminview_insights.htm#dashboards) 및 [관리자 인사이트를 사용하여 사용자 지정 뷰 만들기](https://help.tableau.com/current/online/ko-kr/adminview_insights.htm#datasources)를 참조하십시오.

이 대시보드 및 데이터 원본은 _요청에 따라_ 릴리스 예정 베타 기능으로 사용할 수 있습니다. 베타 프로그램에 참여하거나 새 관리자 인사이트 콘텐츠와 관련된 의견 및 아이디어를 제공하려면 [Early Feedback](https://prerelease.tableau.com/key/online_admin) 사이트에 로그인하십시오.

### Tableau Bridge 클라이언트가 실행 중인 아닐 때 이메일 알림 사용 안 함

예약 새로 고침이 예약 범위 밖에서 실행되는 것으로 보이거나 실행 중이지 않은 클라이언트에 관련하여 받는 알림을 중지하려는 경우 이메일 알림을 사용하지 않도록 설정할 수 있습니다. 자세한 내용은 [Bridge 클라이언트 설정 변경](https://help.tableau.com/current/online/ko-kr/to_sync_change_computer_site.htm#notrunning)을 참조하십시오.

### 액세스 요청

이제 사용자가 프로젝트, 통합 문서 또는 뷰에 대한 보기 사용 권한이 없을 때 보기 액세스 권한을 요청할 수 있습니다. 다른 사용자가 콘텐츠에 대한 액세스를 요청하면 Tableau가 해당 콘텐츠에 대한 사용 권한을 제어하는 사용자에게 요청에 대한 정보와 액세스 변경에 대한 지침이 포함된 이메일을 보냅니다. 사용 권한 관리에 대한 자세한 내용은 [사용 권한](https://help.tableau.com/current/online/ko-kr/permissions.htm)을 참조하십시오.

### 사용자 정보 표시 유형 제한

사용자 표시 유형 사이트 설정을 사용하면 관리자가 Viewer(뷰어) 및 Explorer 사이트 역할이 있는 사용자가 사이트의 다른 사용자 및 그룹을 볼 수 있는지 여부를 관리할 수 있으며, 이 기능은 여러 클라이언트가 사용하는 사이트에서 중요할 수 있습니다. 사용자 표시 유형이 제한으로 설정되어 있으면 Explorer와 Viewer(뷰어)가 다른 사용자에 대한 정보(예: 별칭, 프로젝트 소유권, 댓글 등)를 볼 수 없습니다. Creator 및 관리자(사이트 관리자 Explorer 포함)는 계속 사용자 정보를 볼 수 있습니다. 기본적으로 사용자 표시 유형은 전체로 설정됩니다. 자세한 내용은 [사이트 사용자 표시 유형 관리](https://help.tableau.com/current/online/ko-kr/user_visibility.htm)를 참조하십시오.

### 사이트에 대한 데이터에 질문(Ask Data) 사용 또는 사용 안 함

사이트 관리자는 사이트 설정의 일반 영역에서 데이터에 질문(Ask Data)의 가용성을 제어할 수 있습니다. 자세한 내용은 [사이트에 대한 데이터에 질문(Ask Data) 사용 또는 사용 안 함](https://help.tableau.com/current/online/ko-kr/ask_data_enable.htm)을 참조하십시오.

### 샌드박스가 적용된 확장 프로그램 관리

이제 Tableau는 Tableau에서 호스팅하는 보호된 환경에서 실행되는 새로운 유형의 대시보드 확장 프로그램인 샌드박스가 적용된 확장 프로그램을 지원합니다. 네트워크 지원 확장 프로그램과 마찬가지로, 샌드박스가 적용된 확장 프로그램은 사용자 지정 대시보드 영역에서 실행되는 웹 응용 프로그램이며 [Tableau 확장 프로그램 API](https://tableau.github.io/extensions-api/)를 사용하여 대시보드의 다른 부분과 상호 작용할 수 있습니다. 네트워크 지원 확장 프로그램은 웹에 대한 전체 액세스 권한을 갖지만 샌드박스가 적용된 확장 프로그램은 Tableau 외부에서 데이터를 공유하거나 네트워크 호출을 수행할 수 없습니다. 샌드박스가 적용된 확장 프로그램은 Tableau 사용자 및 관리자를 위한 새로운 보안 수준을 제공합니다.

확장 프로그램 제어에 대해 자세히 알아보려면 [Tableau Cloud에서 대시보드 및 비주얼리제이션 확장 프로그램 관리](https://help.tableau.com/current/online/ko-kr/dashboard_extensions_server.htm)를 참조하십시오. 확장 프로그램 보안 및 배포 전략에 대해 자세히 알아보려면 Tableau Server 도움말에서 [확장 프로그램 보안](https://help.tableau.com/current/server/ko-kr/security_extensions.htm)을 참조하십시오.

2019년 9월에 추가된 기능

### 이탈리아어에 대한 지원이 추가됨

Tableau에 이탈리아어에 대한 지원이 추가되었습니다. 이제 11가지 언어 중 하나로 사용자 인터페이스를 표시하도록 Tableau를 설정할 수 있습니다.

- 중국어(간체)
- 중국어(번체)
- 영어(영국)
- 영어(미국)
- 프랑스어
- 독일어
- 이탈리아어
- 일본어
- 한국어
- 포르투갈어
- 스페인어

자세한 내용은 Tableau 사용자 도움말에서 [언어 및 로캘 변경](https://help.tableau.com/current/pro/desktop/ko-kr/useracct.htm#change-language-and-locale)을 참조하십시오.

모든 Tableau 제품에서 이탈리아어를 지원하는 것 외에도, 이러한 언어에서 도움말도 사용할 수 있습니다. 기본 설정 언어로 도움말을 읽으려면 Tableau 웹 사이트에서 [Tableau 도움말](https://www.tableau.com/ko-kr/support/help) 페이지의 맨 아래로 이동하여 바닥글에서 언어를 선택하십시오.

![언어 옵션 메뉴](/tableau/current/ko-kr/online/ko-kr/Img/language_footer_generic.png)

### Tableau Data Management

Data Management 기능은 새로운 라이선스를 통해 사용할 수 있으며, 이는 Tableau Server 또는 Tableau Cloud 환경에서 Tableau 콘텐츠 및 데이터 자산을 관리하는 데 도움이 됩니다. Tableau Prep Conductor 및 Tableau Catalog는 Data Management에 포함됩니다. 자세한 내용은 [Data Management 정보](https://help.tableau.com/current/online/ko-kr/dm_overview.htm)를 참조하십시오.

### Tableau Prep Conductor - Data Management의 일부

Tableau Prep Conductor는 Tableau Server 및 Tableau Cloud용으로 별도로 라이선스가 부여되는 Data Management 기능에 포함되어 있습니다. Tableau Prep Conductor는 Tableau Cloud의 예약 및 추적 기능을 활용합니다. 따라서 데이터가 변경되는 경우 Tableau Prep에 로그인하여 개별 흐름을 수동으로 실행하는 대신, 흐름 실행을 자동화하여 흐름 출력을 업데이트할 수 있습니다. 자세한 내용은 [Tableau Prep Conductor](https://help.tableau.com/current/online/ko-kr/prep_conductor_online_intro.htm)를 참조하십시오.

### Tableau Catalog 기능 - Data Management의 일부

Tableau Catalog는 Tableau Server 및 Tableau Cloud용으로 별도로 라이선스가 부여되는 Data Management 기능에 포함되어 있으며, 데이터 관리 영역에서 다양한 기능을 제공합니다. Tableau Catalog를 사용하면 데이터를 검색하고, 데이터 자산을 큐레이션하고, 데이터 품질을 알리고, 영향 분석을 수행하고, Tableau 콘텐츠의 계보를 추적할 수 있습니다. 자세한 내용은 [Tableau Catalog 정보](https://help.tableau.com/current/online/ko-kr/dm_catalog_overview.htm)를 참조하십시오.

### Tableau Metadata API

개발자이거나 Tableau Catalog를 통해 인덱싱되고 노출되는 메타데이터에 액세스하는 것에 관심이 있다면 [Tableau Metadata API 도움말](https://help.tableau.com/current/api/metadata_api/ko-kr/index.html)을 참조하십시오.

### 데이터 설명을 사용하여 뷰 탐색 및 검사

데이터 설명을 사용하여 비주얼리제이션에서 마크를 검사하고 식별하고 자세히 살펴보십시오. 데이터 설명은 선택한 마크에 대한 통계적 설명을 제안하여 데이터를 새로운 시각에서 살펴볼 수 있게 합니다. 여기에는 현재 뷰에 포함되지 않은 데이터 원본의 잠재적 관련 데이터가 포함됩니다.

편집 사용 권한이 있는 Creator 및 Explorer는 Desktop에서 뷰를 편집하거나 Tableau Cloud 또는 Tableau Server의 웹 환경에서 뷰를 편집할 때 데이터 설명을 사용할 수 있습니다.

설명은 마크 값에 영향을 줄 수 있는 데이터 요소에 대한 정보와 비주얼리제이션을 제공합니다. 그런 다음 추가 탐색을 위해 비주얼리제이션을 열 수 있습니다. 자세한 내용은 Tableau 사용자 도움말에서 [데이터 설명을 사용하여 뷰 검사](https://help.tableau.com/current/pro/desktop/ko-kr/explain_data.htm)를 참조하십시오.

![마크를 선택하고 데이터 설명을 선택하여 기초 데이터에 대해 자세히 알아보십시오.](/tableau/current/ko-kr/online/ko-kr/Img/explaindata_overview.gif)

### 데이터에 질문(Ask Data) 개선 사항

사용자는 이제 데이터에 질문(Ask Data)을 HTML 페이지에 내장하고, 기준 날짜 필터를 조정하고, 컨텍스트에서 상위 및 하위 이상값을 확인할 수 있습니다. 자세한 내용은 Tableau 사용자 도움말에서 [데이터에 질문(Ask Data)을 사용하여 자동으로 뷰 작성](https://help.tableau.com/current/pro/desktop/ko-kr/ask_data.htm)을 참조하십시오.

![대시보드의 일부에서 내장 아이콘이 하이라이트되어 있습니다.](/tableau/current/ko-kr/online/ko-kr/Img/ask_data_embed.png)

데이터 원본 소유자 및 Tableau 관리자는 이제 필드명뿐만 아니라 필드 값에 대한 동의어를 추가할 수 있습니다. 자세한 내용은 Tableau 사용자 도움말에서 [데이터에 질문(Ask Data)에 사용할 데이터 최적화](https://help.tableau.com/current/pro/desktop/ko-kr/ask_data_optimize.htm)를 참조하십시오.

![Industry(산업) 필드 세부 정보 창에 85개의 고유 값이 확장되어 산업 값과 그 동의어의 예가 나와 있습니다. 예를 들어, Lenders(대출 기관)와 Credit Unions(신용 조합)가 Banking(은행) 산업의 동의어로 표시되어 있습니다.](/tableau/current/ko-kr/online/ko-kr/Img/ask_data_value_synonyms_expanded.png)

### 작업 관리

이제 사이트 관리자가 작업을 보고, 모니터링하고, 관리할 수 있습니다. 자세한 내용은 [Tableau Cloud의 백그라운드 작업 관리](https://help.tableau.com/current/online/ko-kr/server_backgrounder_job_management.htm)를 참조하십시오.  

2019년 5월에 추가된 기능

### Tableau의 10가지 언어 중에서 선택

Tableau는 중국어(번체) 및 영어(영국)의 두 가지 새로운 언어에 대한 지원을 추가했습니다. 이제 10가지 언어 중 하나로 사용자 인터페이스를 표시하도록 Tableau를 설정할 수 있습니다.

- 중국어(간체)
- 중국어(번체)
- 영어(영국)
- 영어(미국)
- 프랑스어
- 독일어
- 일본어
- 한국어
- 포르투갈어
- 스페인어

자세한 내용은 Tableau 사용자 도움말에서 [언어 및 로캘 변경](https://help.tableau.com/current/pro/desktop/ko-kr/useracct.htm#change-language-and-locale)을 참조하십시오.

모든 Tableau 제품에서 두 가지 새로운 언어를 지원하는 것 외에도, 이러한 언어에서 도움말도 사용할 수 있습니다. 기본 설정 언어로 도움말을 읽으려면 Tableau 웹 사이트에서 [Tableau 도움말](https://www.tableau.com/ko-kr/support/help) 페이지의 맨 아래로 이동하여 바닥글에서 언어를 선택하십시오.

![언어 옵션 메뉴](/tableau/current/ko-kr/online/ko-kr/Img/language_footer.png)

### 도움말 디자인

모든 도움말 페이지의 오른쪽 하단에 파란색 피드백 보내기 아이콘이 표시되어 항목의 콘텐츠에 대한 피드백을 더욱 쉽게 보낼 수 있습니다. 아이콘을 클릭하고 항목이 도움이 되었는지 여부를 알려주고 개선이 필요한 항목에 대해 의견을 보내주십시오.  

### 관리자 인사이트를 사용하여 사용자 지정 관리 뷰 만들기

사이트에서 관리자 인사이트 프로젝트를 사용하도록 설정하여 Tableau Cloud 수용, 사이트 트래픽, 라이선스 할당 등에 대한 사용자 지정 관리 뷰를 만들 수 있습니다. 자세한 내용은 [관리자 인사이트를 사용하여 사용자 지정 뷰 만들기](https://help.tableau.com/current/online/ko-kr/adminview_insights.htm)를 참조하십시오.

### 완전하지 않은 추출 새로 고침에 대한 이메일 알림 구성

예약된 새로 고침이 Tableau Bridge에 의해 수행되는 추출 데이터 원본의 소유자는 완전하지 않은 새로 고침에 대한 이메일 알림을 자신에게 보내도록 Tableau Cloud를 구성할 수 있습니다. 자세한 내용은 [Bridge 클라이언트 설정 변경](https://help.tableau.com/current/online/ko-kr/to_sync_change_computer_site.htm#refresh-alert)을 참조하십시오.

### Tableau Bridge 개선 사항

다음은 Tableau Bridge 클라이언트 및 워크플로우의 몇 가지 추가적인 개선 사항입니다.

- 클라이언트 메뉴에서 Tableau Bridge 관련 관리 뷰에 액세스할 수 있습니다.
- 라이브 쿼리가 클라이언트에서 직접 지원되는지 여부를 빠르게 식별할 수 있습니다.
    
    ![사이트에서 라이브 연결이 사용되지 않은 상태로 데이터 원본에 연결된 Tableau Bridge입니다.](/tableau/current/ko-kr/online/ko-kr/Img/bridge_client_livequery_disabled.png)
- 클라이언트가 실행되고 있지 않기 때문에 예약된 새로 고침을 시작할 수 없는 경우 이메일 알림을 수신할 수 있습니다.  
    **참고:** Tableau Cloud를 2019.2로 업그레이드한 후 일부 데이터 원본 소유자에게 Tableau Bridge 클라이언트가 실행되지 않는다는 내용의 알림이 다수 표시될 수 있습니다. 자세한 내용은 [예약 새로 고침이 예약 범위 밖에서 실행되는 것으로 보임:](https://help.tableau.com/current/online/ko-kr/to_bridge_troubleshoot.htm#notrunning)을 참조하십시오.

### 데이터에 질문(Ask Data) 개선 사항

이제 사용자는 데이터에 질문(Ask Data)을 사용하여 대화형으로 질문하고, 간단한 계산을 적용하고, 여러 시트를 만들 수 있습니다. 자세한 내용은 Tableau 사용자 도움말에서 [데이터에 질문(Ask Data)을 사용하여 자동으로 뷰 작성](https://help.tableau.com/current/pro/desktop/ko-kr/ask_data.htm)을 참조하십시오.

![비주얼리제이션에 필드나 필터를 추가하기 위한 검색 필드입니다.](/tableau/current/ko-kr/online/ko-kr/Img/ask_data_adjust_textbox.png)

데이터 관리자 및 사이트 관리자의 경우:

- "year" 및 "date" 같은 단어들은 분석 함수에서 사용하도록 예약되며 필드명으로 사용하지 않아야 합니다.
- 필드명에 대한 동의어를 추가하는 기능은 이제 데이터 원본 소유자 및 Tableau 관리자로만 제한되어 사용자에게 보다 일관된 환경이 제공됩니다.
- 사용량 분석 대시보드에는 가장 많이 사용하는 쿼리, 상위 사용자 및 기타 유용한 정보가 표시됩니다.
    
    ![고유 사용자, 사용자 쿼리, 추천 결과, 시간별 사용량, 상위 사용자 및 상위 필드와 같은 데이터에 질문(Ask Data) 사용량 분석이 표시된 대시보드입니다.](/tableau/current/ko-kr/online/ko-kr/Img/ask_data_usage_viz.png)

자세한 내용은 Tableau 사용자 도움말에서 [데이터에 질문(Ask Data)에 사용할 데이터 최적화](https://help.tableau.com/current/pro/desktop/ko-kr/ask_data_optimize.htm)를 참조하십시오.

### 홈페이지 및 탐색 개선 사항

사용자 및 관리자는 새로운 탐색 변경 사항 및 페이지를 통해 더욱 쉽게 시작하고 관련 콘텐츠를 찾을 수 있습니다.

- 새로운 홈페이지를 사용하여 최근에 사용한 뷰에 액세스하고, 즐겨찾는 콘텐츠를 찾고, 사이트에서 인기 있는 항목을 확인할 수 있습니다. 시작 배너 및 동작은 쉽게 시작할 수 있도록 사용자의 사이트 역할에 맞게 조정됩니다.

![홈 페이지 콘텐츠 개요](/tableau/current/ko-kr/online/ko-kr/Img/home_overview.png)

- 전용 즐겨찾기 및 최근 항목 페이지를 통해 사용자가 가장 중요한 모든 콘텐츠에 액세스할 수 있습니다. 관련 콘텐츠를 찾으려면 각 페이지의 오른쪽에 있는 정렬 및 필터 옵션을 사용하십시오.
- 새로운 왼쪽 탐색 패널을 사용하면 사용자가 모든 사이트 콘텐츠를 한 곳에서 볼 수 있는 탐색 페이지를 비롯하여 사이트의 중요 페이지들로 빠르게 이동할 수 있습니다. 패널은 화면 크기에 따라 자동으로 조정되며 접을 수 있습니다.

![탐색 패널 축소](/tableau/current/ko-kr/online/ko-kr/Img/Site_menu.gif)

- 사용자가 비주얼리제이션을 보거나 만들 때 왼쪽 탐색 패널이 사라져 분석에 더 많은 공간을 사용할 수 있습니다. 축약된 머리글을 사용하여 더욱 쉽게 프로젝트 계층을 탐색하고, 사이트를 검색하고, 필요에 따라 즐겨찾기에 액세스할 수 있습니다.

자세한 내용은 Tableau 사용자 도움말의 [Tableau 사이트 둘러보기](https://help.tableau.com/current/pro/desktop/ko-kr/navigating.htm)를 참조하십시오.

### 알림 측면 패널

사용자가 뷰에서 알림을 선택하면 새 패널에 비주얼리제이션에 대한 기존 알림이 표시됩니다. 다른 사용자에게 표시되는 알림을 만들려면 알림을 만들 때 다른 사용자가 볼 수 있도록 설정을 선택합니다. 2019.2 이전에 만들어진 알림은 다른 사용자에게 표시되지 않지만 업데이트하면 다른 사용자에게 표시되게 할 수 있습니다. 자세히 알아보려면 Tableau 사용자 도움말의 [Tableau Cloud 또는 Tableau Server에서 데이터 기반 알림 보내기](https://help.tableau.com/current/pro/desktop/ko-kr/data_alerts.htm)를 참조하십시오.

### Viewer(뷰어) 역할에 대해 지원되는 사용자 지정 뷰

이전에는 사용자 지정 뷰를 만드는 데 Creator 또는 Explorer 라이선스가 필요했지만 이제는 Viewer(뷰어)로도 만들 수 있습니다. 자세한 내용은 Tableau 사용자 도움말에서 [사용자 지정 뷰 사용](https://help.tableau.com/current/pro/desktop/ko-kr/customview.htm)을 참조하십시오.

### 기본 사이트 시작 페이지 설정

관리자는 사이트의 모든 사용자에 대한 기본 시작 페이지를 설정할 수 있습니다. 사이트 사용자가 Tableau Cloud에 로그인하면 관리자가 설정한 시작 페이지가 나타납니다. 자세한 내용은 [모든 사용자의 기본 시작 페이지 설정](https://help.tableau.com/current/online/ko-kr/maintenance_startpg.htm)을 참조하십시오.

### 웹 작성 개선 사항

- 데이터 원본을 만들 때 매개 변수가 있는 저장 프로시저를 추가할 수 있습니다.
- 웹 작성의 상태 표시줄을 확인하여 전체 마크 수에 대한 선택된 마크 수, 행 및 열, 집계 등을 비롯한 뷰에 대한 정보를 찾을 수 있습니다. 상태 표시줄에 대한 자세한 내용은 Tableau 사용자 도움말에서 [상태 표시줄 정보](https://help.tableau.com/current/pro/desktop/ko-kr/environment_workspace.htm#StatusBar)를 참조하십시오.
- 필드 놓기 메뉴를 사용하여 필드의 집계를 변경할 수 있습니다. 카드나 선반에서 필드를 마우스 오른쪽 단추로 클릭하고 끌기(macOS의 경우 Option 키를 누른 채 마우스 왼쪽 단추를 클릭하고 끌기)를 사용하여 집계 유형을 선택합니다. 이렇게 하여 카드나 선반에 선택한 집계와 함께 필드를 놓습니다.
- 매개 변수를 만들고, 편집하고, 제거할 수 있습니다.

2019년 2월에 추가된 기능

### 향상된 콘텐츠 탐색

새로운 방법으로 공유 콘텐츠를 탐색할 수 있습니다. 프로젝트를 열면 프로젝트에 포함된 모든 콘텐츠(통합 문서, 뷰, 데이터 원본, 흐름 및 중첩된 프로젝트)가 단일 그리드 또는 목록에 표시됩니다. 서로 다른 콘텐츠 유형에 대한 개별 페이지를 탐색하지 않아도 되므로 콘텐츠를 더 쉽게 찾을 수 있습니다. 자세한 내용은 [Tableau 사이트 둘러보기](https://help.tableau.com/current/pro/desktop/ko-kr/navigating.htm)를 참조하십시오.

![혼합 콘텐츠 유형을 보여주는 프로젝트](/tableau/current/ko-kr/online/ko-kr/Img/mycontent_project.png)

### 데이터에 질문(Ask Data)을 사용하여 자동으로 비주얼리제이션 만들기

데이터에 질문(Ask Data)은 Tableau에서 질문을 입력하고 즉시 답변을 얻을 수 있는 완전히 새로운 데이터 상호 작용 방식을 도입합니다. 자동 데이터 비주얼리제이션의 형태로 답변이 제공되므로 필드를 수동으로 끌어서 놓거나 데이터 구조의 의미를 파악할 필요가 없습니다.

데이터에 질문(Ask Data)은 시계열 및 공간 분석 같은 주요 분석 개념을 지원하고 “last year(작년)”, “earliest(가장 빠른)” 및 “most popular(가장 인기 있는)” 같은 대화 구절을 이해하므로 정교한 질문을 자연스럽게 물을 수 있습니다.

데이터 원본에 직접 액세스할 수 있는 모든 사용자 역할(Creator, Explorer 및 Interactor)은 데이터에 질문(Ask Data)을 사용할 수 있습니다.

자세한 내용은 Tableau 사용자 도움말에서 [데이터에 질문(Ask Data)을 사용하여 자동으로 뷰 작성](https://help.tableau.com/current/pro/desktop/ko-kr/ask_data.htm)을 참조하십시오.

![국가별, 품종별 와인 총 가격을 나타낸 트리맵입니다.](/tableau/current/ko-kr/online/ko-kr/Img/ask_data_intro.png)

### 벡터 타일 배경 맵

이제 Tableau Cloud 또는 Tableau Public에서 만들거나 게시된 맵에서 벡터 타일을 사용하여 지리 데이터를 더 빠르게 탐색할 수 있습니다. 맵을 이동하고 확대/축소할 때 더 선명하고 부드럽게 표시되며 뷰에 맞춰 레이블 및 아이콘의 크기가 동적으로 조정되거나 모양이 변경됩니다. 새로운 벡터 타일 맵은 Tableau 배경 맵을 구동하는 기본 기술을 대체하여 더 원활하고 쾌적한 경험을 제공합니다. Tableau 맵에 대한 배경 지도 제작도 업데이트되었습니다.

![맵을 확대합니다.](/tableau/current/ko-kr/online/ko-kr/Img/MapZoom.gif)

### 웹 작성을 위한 새로운 클라우드 커넥터

Box, Dropbox, Google Drive, Google BigQuery 및 OneDrive 커넥터를 사용하여 Tableau Cloud 또는 Tableau Server를 데이터에 연결할 수 있습니다. 자세한 내용은 [Creator: 웹에서 데이터에 연결](https://help.tableau.com/current/online/ko-kr/creator_connect.htm)을 참조하십시오.

### 프로젝트 카드 이미지

프로젝트 카드에 프로젝트 카드 이미지를 표시하려면 해당 이미지를 프로젝트 설명의 마지막 항목으로 추가하고 **!**(느낌표)로 묶어야 합니다. 자세한 내용은 [프로젝트 이미지 추가](https://help.tableau.com/current/online/ko-kr/custom_projectimage.htm)를 참조하십시오.

### 일시 중단된 구독 알림

뷰 또는 통합 문서를 구독하는 경우 해당 콘텐츠의 이메일 스냅샷이 정기적인 간격으로 전송됩니다. 이제 구독 장애가 발생하는 경우 실패 알림을 다시 시작하거나 삭제하는 링크가 포함된 이메일 알림이 전송됩니다. 자세한 내용은 [뷰 또는 통합 문서에 대한 구독 만들기](https://help.tableau.com/current/online/ko-kr/subscribe_user.htm)을 참조하십시오.

### Tableau Cloud 및 Tableau Public에서 새로운 인구 통계 데이터 보기

Tableau Cloud 및 Tableau Public에는 Tableau Desktop과는 다른 새로운 인구 통계 데이터 원본이 있습니다. 맵에서 Tableau Desktop의 인구 통계 데이터 계층을 사용하고 Tableau Cloud 또는 Tableau Public에 맵을 게시하면 범례의 기간 및 값 나누기를 포함하여 약간의 차이를 확인할 수 있습니다. 또한 Tableau Desktop에서 "블록 그룹" 데이터 계층 옵션을 사용하는 맵은 Tableau Cloud 또는 Tableau Public에 게시될 때 자동으로 "인구 조사 표준 지역"로 업데이트됩니다. Tableau Desktop에 나타나는 다음 6개 인구 통계 데이터 계층은 Tableau Cloud 또는 Tableau Public에 맵을 게시할 경우 사라집니다.

- 인구 증가율 예측
- 세대 증가율 예측
- 주택 증가율 예측
- 실제 구매 수입(중앙값)
- 연간 건축물(중앙값)
- 거주 기간(연간 평균)

Tableau Desktop에서 Tableau Server로 맵을 게시해도 불일치가 발생하지 않습니다.

### 필터 기능 향상

Ctrl+클릭(Mac의 경우 control 클릭)을 사용하여 뷰의 다중 값 필터에서 여러 값을 선택합니다. 선택된 값은 연속형이 아닐 수 있으며 회색 하이라이트로 표시됩니다. 값을 선택한 후 해당 확인란 중 하나를 클릭하여 선택을 취소하거나 동시에 값을 선택할 수 있습니다.

### 웹 작성 개선 사항

- 웹 작성을 위한 새로운 클라우드 커넥터: Box, Dropbox, Google Drive, Google BigQuery 및 OneDrive 커넥터를 사용하여 Tableau Cloud 또는 Tableau Server를 데이터에 연결할 수 있습니다.
- 데이터 개선: Tableau Cloud 또는 Tableau Server의 새 데이터 원본에 연결하는 작성자는 이제 초기 SQL을 실행하고, 사용자 지정 SQL 쿼리에 연결하고, 조인의 필드 간 불일치를 확인하는 조인 계산을 추가할 수 있습니다.
- 이제 대시보드 항목을 보다 쉽게 구분할 수 있도록 레이아웃 패널의 항목 계층 영역이나 캔버스에서 각 개체에 대한 드롭다운 메뉴를 사용하여 항목의 이름을 바꿀 수 있습니다.
- 웹에 게시한 후 브라우저에서 기기 레이아웃 미리 보기를 클릭하여 데스크톱 컴퓨터, 태블릿 및 스마트폰에서 디자인이 어떻게 보이는지 확인할 수 있습니다.

새 기능과 관련된 정보는 Tableau Desktop 및 웹 작성 도움말의 [새로운 기능](https://help.tableau.com/current/pro/desktop/ko-kr/whatsnew_desktop.htm)에서도 찾을 수 있습니다.

### 관리 뷰를 사용하여 Tableau Bridge 추출 새로 고침 작업 검토 및 모니터링

관리 뷰를 사용하여 Tableau Bridge에서 수행된 추출 새로 고침 작업을 검토하고 모니터링할 수 있습니다. 자세한 내용은 [Bridge 추출](https://help.tableau.com/current/online/ko-kr/adminview_bridge_extract.htm)을 참조하십시오.

### Tableau Bridge의 추출 새로 고침에 대한 시간 제한 구성

오래 실행되는 새로 고침 작업으로 인해 다른 추출이 새로 고쳐지지 않는 것을 방지하려면 Tableau Bridge 클라이언트에서 수행되는 새로 고침 작업에 대한 시간 제한을 적용하면 됩니다. 자세한 내용은 [Bridge 클라이언트 설정 변경](https://help.tableau.com/current/online/ko-kr/to_sync_change_computer_site.htm#timeout)을 참조하십시오.

### Tableau Cloud에서 Tableau Bridge 클라이언트 버전 번호 찾기

사이트 관리자는 Tableau Cloud에서 사이트에 연결된 Tableau Bridge 클라이언트의 버전 번호를 확인할 수 있습니다.

![버전 열이 하이라이트된 클라이언트 상태 테이블입니다. ](/tableau/current/ko-kr/online/ko-kr/Img/to_sync_admin_client_version.png)

**참고:** 클라이언트의 버전 번호가 없는 경우 클라이언트가 설치된 컴퓨터에 로그온하고 이 클라이언트에서 Tableau Cloud에 로그인합니다. 그 후에도 버전 번호가 표시되지 않으면 최신 클라이언트로 업그레이드하십시오.

### 도움말 디자인

콘텐츠 탐색을 용이하게 하는 업데이트가 적용되었습니다. 예를 들어 새로운 오른쪽 메뉴를 사용하면 페이지의 서로 다른 항목을 빠르게 검사하고 선택할 수 있습니다.

2018년 10월에 추가된 기능

### 웹 작성 개선 사항

- 밀도 맵 및 차트를 작성합니다. 밀도 마크를 사용하여 데이터의 "중요 지점"을 식별하는 데 도움을 주는 맵 및 차트를 만듭니다.
- 대시보드에 이미지 개체를 추가합니다. 이미지를 쉽게 조정하고, 대상 URL을 추가하고, alt 텍스트를 추가하여 대시보드의 접근성을 향상시킬 수 있습니다.
- 대시보드에 탐색 단추를 추가합니다. 단추를 사용하여 사용자가 다른 대시보드, 시트 또는 스토리로 쉽게 이동하게 만들 수 있습니다. 선택적으로, 고유한 이미지로 단추를 사용자 지정하거나 안내하는 도구 설명 텍스트를 추가합니다.
- 워크시트 배경색을 없음으로 설정하여 워크시트를 투명하게 만듭니다.
- 크로스탭으로 복제를 선택하여 통합 문서에 새 워크시트를 삽입하고 원래 워크시트의 크로스탭 데이터 뷰로 시트를 채웁니다.
- 요소, 마크 및 영역 주석을 만들고, 이동하고, 크기 조정할 수 있습니다.

새 기능과 관련된 정보는 Tableau Desktop 및 웹 작성 도움말의 [새로운 기능](https://help.tableau.com/current/pro/desktop/ko-kr/whatsnew_desktop.htm)에서도 찾을 수 있습니다.

### 제품 도움말 검색, 탐색 및 레이아웃 개선 사항

제품 도움말 내의 검색 결과가 모든 Tableau 제품 및 도움말 문서의 결과를 포함하도록 확장되었습니다. 목차 배치 및 이동 경로와 같은 도움말 레이아웃 및 탐색 기능이 모든 제품군에서 보다 일관된 도움말 환경을 제공하도록 업데이트되었습니다.

### 행 수준에서 추출 데이터 보호

Tableau에서 행 수준 보안을 구현하는 기존 방법을 사용하여 행 수준에서 추출 데이터를 보호합니다. 자세한 내용은 Tableau 사용자 도움말의 [데이터 행 수준에서 액세스 제한](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#publish_userfilters.htm)을 참조하십시오.

2018년 7월에 추가된 기능

Tableau Cloud가 Linux 서버로 마이그레이션되었습니다. 자세한 내용은 Tableau 웹 사이트에서 [Tableau Cloud 포드 마이그레이션](https://www.tableau.com/ko-kr/support/online-upgrade#tpVxeRf3YBvOXQLW.99)을 참조하십시오.

### Tableau 도움말 변경 사항

제품 도움말 내의 검색 결과가 모든 Tableau 제품 및 도움말 문서의 결과를 포함하도록 확장되었습니다. 목차 배치 및 이동 경로와 같은 도움말 레이아웃 및 탐색 기능이 모든 제품군에서 보다 일관된 도움말 환경을 제공하도록 업데이트되었습니다.

### Tableau Bridge를 Tableau Desktop과 별개로 설치

2018.2 릴리스부터 Tableau Bridge를 Tableau Desktop과 별개로 설치할 수 있습니다. Tableau Bridge 요구 사항, 이전 Tableau Desktop 버전과의 호환성 및 Tableau Bridge 클라이언트 설치에 대한 자세한 내용은 [Tableau Bridge 설치](https://help.tableau.com/current/online/ko-kr/to_bridge_install.htm)를 참조하십시오.

### Tableau Bridge의 자동 재시작 없음

독립 실행형 Tableau Bridge 클라이언트는 자체적인 자동 재시작을 위한 자동 재시작 간격을 사용하지 않습니다. 이전 버전의 Tableau Bridge에서 필요한 자동 재시작 간격에 대한 자세한 내용은 Tableau 기술 자료에서 [Tableau Bridge FAQ(자주 묻는 질문)](https://kb.tableau.com/articles/HowTo/tableau-online-sync-client-frequently-asked-questions?lang=ko-kr)를 참조하십시오.

**참고:** Tableau Bridge 2018.1 이하에서 Tableau Bridge 2018.2로 업그레이드하는 경우 구성 파일에 남아 있는 자동 재시작 간격이 무시됩니다.

### Tableau Cloud의 글꼴 지원

Tableau Cloud에는 "웹에 적합한" 글꼴인 Arial, Courier New, Georgia, Tableau, Times New Roman, Trebuchet MS 및 Verdana가 포함됩니다.

Tableau Cloud에서 제공되지 않는 글꼴을 사용하는 비주얼리제이션은 Tableau Cloud에서 기본 시스템 글꼴을 사용하여 표시됩니다. 자세한 내용은 Tableau 웹 사이트에서 [게시한 후 글꼴이 예상대로 표시되지 않음](http://kb.tableau.com/articles/Issue/fonts-not-displaying-as-expected-after-publishing-to-public?lang=ko-kr) 기술 자료 문서를 참조하십시오.

### Tableau Bridge에서 응용 프로그램 모드를 사용하여 라이브 연결 확인

이제 Tableau Bridge에서 응용 프로그램 모드를 사용하여 라이브 연결을 확인할 수 있습니다. 즉, Windows에 로그온한 경우에만 라이브 쿼리를 실행하도록 선택할 수 있습니다(사이트 관리자가 이 옵션을 사용하도록 설정한 경우). 자세한 내용은 [Tableau Bridge 작동 방식](https://help.tableau.com/current/online/ko-kr/to_sync_local_data.htm#how-sync-works)을 참조하십시오.

### Tableau Cloud에서 대시보드 확장 프로그램 관리

대시보드 확장 프로그램은 사용자에게 Tableau에서 다른 응용 프로그램의 데이터와 직접 상호 작용하는 새로운 방법을 제공하는 웹 응용 프로그램입니다. Tableau에서 실행하도록 허용할 대시보드 확장 프로그램을 제어하고 확장 프로그램에 대한 데이터 액세스를 관리할 수 있습니다. 확장 프로그램 제어에 대해 자세히 알아보려면 [Tableau Cloud에서 대시보드 및 비주얼리제이션 확장 프로그램 관리](https://help.tableau.com/current/online/ko-kr/dashboard_extensions_server.htm)를 참조하십시오.

### @멘션을 사용하여 데이터 대화에 동료 포함

뷰에서 발견한 중요한 데이터에 관한 대화에 동료를 참여시키려면 댓글에서 동료 이름에 @멘션을 사용합니다. 이름을 입력하기 시작하면 일치하는 Tableau 계정을 가진 조직 사용자가 목록에 표시되고 이 목록에서 사용자를 선택할 수 있습니다. 자세한 내용은 Tableau 사용자 도움말에서 [뷰에 댓글 추가](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#comment.htm?)를 참조하십시오.

![댓글에서 언급할 개인의 이름을 추가하는 필드입니다.](/tableau/current/ko-kr/online/ko-kr/Img/comment_mention.png)

사이트 관리자는 사이트 설정의 일반 섹션에서 @멘션을 사용하지 않도록 설정할 수 있습니다.

### 웹 작성 개선 사항

- 대시보드 확장 프로그램을 사용하여 외부 응용 프로그램에 연결하면 대시보드 기능을 개선할 수 있습니다. Tableau 사용자 도움말에서 [대시보드 확장 프로그램 사용](https://help.tableau.com/current/pro/desktop/ko-kr/dashboard_extensions.htm)을 참조하십시오.
- 시각적 그리드를 사용하여 대시보드 항목을 정렬할 수 있습니다. Tableau 사용자 도움말에서 [대시보드 크기 및 레이아웃](https://help.tableau.com/current/pro/desktop/ko-kr/dashboards_organize_floatingandtiled.htm#Grid)을 참조하십시오.

- 바로 가기 키를 사용하여 웹에서 뷰를 빠르게 만들고 편집할 수 있습니다. Tableau 사용자 도움말에서 [바로 가기 키](https://help.tableau.com/current/pro/desktop/ko-kr/shortcut.htm#Shortcuts_webauth)를 참조하십시오.
- 다중 연결 데이터 원본을 만들고 서로 다른 데이터베이스의 데이터를 조인(교차 데이터베이스 조인)할 수 있습니다. Tableau 사용자 도움말에서 [데이터 조인](https://help.tableau.com/current/pro/desktop/ko-kr/joining_tables.htm)을 참조하십시오.
    
    ![주문 데이터 원본이 매출 데이터가 있는 데이터 원본에 연결되는 방법을 보여주는 연결 목록 및 다이어그램입니다.](/tableau/current/ko-kr/online/ko-kr/Img/online_crossjoin.png)
- 웹에서 동일한 데이터 연결의 데이터를 유니온할 수 있습니다. Tableau 사용자 도움말에서 [데이터 유니온](https://help.tableau.com/current/pro/desktop/ko-kr/union.htm)을 참조하십시오.
- 파일 기반 데이터 원본으로 작업할 때 데이터를 크로스탭 형식에서 열 형식으로 피벗할 수 있습니다. Tableau 사용자 도움말에서 [데이터 피벗(열을 행으로)](https://help.tableau.com/current/pro/desktop/ko-kr/pivot.htm)을 참조하십시오.
- Ctrl+C(Windows) 또는 Command+C(macOS)를 눌러 데이터 그리드에서 선택한 값을 복사할 수 있습니다. 또는 메타데이터 그리드에서 선택한 값을 복사하려면 마우스 오른쪽 단추로 클릭한 후 복사를 선택합니다.
- 스키마 검색을 사용하여 데이터 패널의 필드를 찾을 수 있습니다.
    
    ![데이터 패널의 검색 기능입니다.](/tableau/current/ko-kr/online/ko-kr/Img/search_schema_web.png)
- 정렬에 대한 제어 개선. 중첩된 정렬을 사용하여 각 패널의 컨텍스트 내에서 차원 값을 정렬할 수 있습니다. 더 이상 계산된 필드를 만들거나 차원을 결합할 필요가 없습니다. 자세한 내용은 Tableau 사용자 도움말에서 [비주얼리제이션의 데이터 정렬](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#sortgroup_sorting_computed_howto.htm#nested)을 참조하십시오.
    
    또한 뷰의 행 또는 열 선반에서 차원 필드를 마우스 오른쪽 단추로 클릭하여 정렬 대화 상자에 액세스할 수 있습니다.
- 뷰를 변경한 경우(예: 필터를 조정한 경우) 사용자 지정 뷰를 저장하지 않고 데이터 알림을 만들 수 있습니다.
- 이제 두 가지 방법을 사용하여 축 편집 대화 상자를 열 수 있습니다. 축의 상단 근처(세로 축) 또는 오른쪽(가로 축)으로 마우스오버하고 표시되는 드롭다운 화살표를 클릭합니다. 또는 축을 두 번 클릭합니다.
    
    ![분산형 차트 축의 아래쪽을 가리키는 화살표 아이콘 위로 커서를 마우스오버합니다.](/tableau/current/ko-kr/online/ko-kr/Img/editaxis_web_arrow1.png) ![아래쪽을 가리키는 화살표 아이콘이 확장되어 축 편집 옵션이 표시됩니다.](/tableau/current/ko-kr/online/ko-kr/Img/editaxis_web_arrow.png)
- 축에 대해 로그 배율을 선택할 때 대칭을 지정하여 0 또는 음수 값이 포함된 데이터를 로그 배율 축에 표시할 수 있습니다. 자세한 내용은 Tableau 사용자 도움말에서 [축 편집](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#formatting_editaxes.htm#Scale)을 참조하십시오.
    
    ![매출과 수익 간의 상관 관계를 보여주는 분산형 차트이며, 축 편집 대화 상자에서 눈금 옵션이 하이라이트되어 있습니다.](/tableau/current/ko-kr/online/ko-kr/Img/editaxis_symlog.png)
- (워크시트 또는 대시보드의) 뷰를 마우스 오른쪽 단추로 클릭하고 점 또는 마크 주석을 선택하여 주석을 만들고 삭제할 수 있습니다. 주석을 편집하거나 제거하려면 주석을 다시 마우스 오른쪽 단추로 클릭합니다.
    
    ![마크와 요소가 있는 맵이 마크에 주석을 달거나 요소에 주석을 달 수 있는 옵션과 함께 표시되어 있습니다.](/tableau/current/ko-kr/online/ko-kr/Img/annotate_web1.png) ![맵에서 주석이 달린 아이콘이 주석을 삭제하거나 편집할 수 있는 옵션과 함께 하이라이트되어 있습니다.](/tableau/current/ko-kr/online/ko-kr/Img/annotate_web.png)

### Tableau Cloud에 이미 게시된 추출의 계산 구체화

Tableau Cloud에 이미 게시된 추출의 계산을 소급적으로 구체화해야 하는 경우 tabcmd에서 `--addcalculations` 옵션을 사용하여 게시된 추출을 새로 고칠 수 있습니다. 추출의 계산 구체화에 대한 자세한 내용은 Tableau 사용자 도움말에서 [추출에서 계산 구체화](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#extracting_optimize.htm#materialize_on_server)를 참조하십시오. tabcmd 옵션에 대한 자세한 내용은 [refreshextracts workbook-name 또는 datasource-name](https://help.tableau.com/current/online/ko-kr/tabcmd_cmd.htm#id4cdb3410-1c41-4dad-b1d2-306542ac9b32)을 참조하십시오.

2018년 4월에 추가된 기능

### 이제 새로운 사용자 기반 한시적 라이선스를 사용할 수 있습니다.

이제 Tableau는 다양한 가격대에서 광범위한 웹 작성 및 기타 기능을 부여하는 다양한 유형의 사용자 기반 한시적 라이선스를 제공합니다. 이를 통해 조직은 다양한 사용자의 데이터 분석 및 비주얼리제이션 요구 사항에 맞게 보다 융통성 있는 라이선스를 제공할 수 있습니다. 자세히 알아보려면 [사용자 기반 라이선스](https://help.tableau.com/current/server/ko-kr/license_server_overview.htm#user-based)를 참조하십시오. 각 라이선스의 기능에 대한 자세한 내용은 [Tableau 가격](https://www.tableau.com/ko-kr/pricing)을 참조하십시오.

### 대시보드 스타터를 사용하여 신속한 클라우드 기반 데이터 분석

대시보드 스타터를 통해 Salesforce, ServiceNow, Oracle Eloqua, Marketo 등과 같은 클라우드 기반 시스템에서 데이터를 빠르게 작성하고 분석할 수 있습니다. 새로운 통합 문서를 만들고 핵심 비즈니스 메트릭에 맞게 조정된 여러 가지 아름답고 유용한 디자인 중에서 선택하십시오. 자세한 내용은 [액셀러레이터를 사용하여 빠르게 데이터 시각화](https://help.tableau.com/current/online/ko-kr/accelerators.htm)를 참조하십시오.

### 추가 Tableau Bridge 클라이언트를 구성하여 라이브 연결의 부하 분산 조정

사이트 관리자는 다른 컴퓨터에서 추가로 Tableau Bridge 클라이언트를 구성하여 라이브 쿼리의 부하를 분산시킬 수 있습니다. 자세한 내용은 [게시자가 온프레미스 데이터에 대한 라이브 연결을 유지 관리하도록 허용](https://help.tableau.com/current/online/ko-kr/to_enable_bridge_live_connections.htm#set-up-more-clients)을 참조하십시오.

### Tableau Bridge를 사용하여 진행 중인 예약된 추출 새로 고침 취소

진행 중인 추출 새로 고침을 취소해야 하는 경우가 있습니다. Tableau Bridge를 사용하여 일정에 따라 추출을 새로 고치도록 구성한 경우 진행 중인 추출 새로 고침을 취소할 수 있습니다. 자세한 내용은 [Tableau Bridge 데이터 원본의 예약 만들기](https://help.tableau.com/current/online/ko-kr/to_sync_schedule.htm#cancel)를 참조하십시오.

![사이트, 주문 및 모드에 대한 옵션이 있는 Tableau Bridge 창입니다.](/tableau/current/ko-kr/online/ko-kr/Img/bridge_cancelrefresh.png)

### 웹에서 데이터에 연결

Creator 사용자 라이선스가 있으면 브라우저에서 직접 데이터에 연결할 수 있습니다. Excel 또는 텍스트 기반 데이터 원본을 업로드하거나, 클라우드 데이터베이스 또는 엔터프라이즈의 서버에 저장된 데이터에 연결하거나, 사이트에 저장된 게시된 데이터에 연결합니다. 자세한 내용은 [Creator: 웹에서 데이터에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#creator_connect.htm)을 참조하십시오.

### 웹에서 데이터 준비

Creator 사용자 라이선스가 있으면 데이터 원본 탭을 사용하여 분석할 데이터를 준비합니다. 조인을 만들고, 새 데이터 원본을 추가하고, 데이터 해석기를 사용하여 데이터를 정리하는 등의 작업을 수행할 수 있습니다. 자세한 내용은 [Creator: 웹에서 데이터 준비](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#creator_data_prep.htm)를 참조하십시오.

### 내장된 뷰에 액세스할 수 있는 툴바 추가

작성자는 모든 사용자가 댓글을 추가하거나, 뷰를 다운로드하거나, 다른 사용자와 뷰를 공유할 수 있도록 액세스 가능한 툴바를 사용하도록 설정할 수 있습니다. 자세한 내용은 [접근성을 위한 뷰 작성](https://help.tableau.com/current/pro/desktop/ko-kr/accessibility_create_view.htm)에서 [뷰 게시 및 내장](https://help.tableau.com/current/pro/desktop/ko-kr/accessibility_create_view.htm#Publish)을 참조하십시오.

### 이전 버전의 Tableau에서 통합 문서 다운로드

![다운로드 형식을 선택할 수 있는 옵션이 있는 다운로드 아이콘입니다.](/tableau/current/ko-kr/online/ko-kr/Img/export1_92.png)

예를 들어 이전 버전의 Tableau Desktop에서 통합 문서를 열어야 하는 경우 다른 버전의 Tableau로 통합 문서를 다운로드해야 할 수 있습니다. 통합 문서를 현재 버전으로 다운로드하거나 이전 버전으로 다운그레이드하는 옵션이 있습니다. 버전 호환성에 대한 자세한 내용은 [통합 문서를 버전 간에서 호환되게 만들기](https://help.tableau.com/current/pro/desktop/ko-kr/publish_version_compatibility.htm)를 참조하십시오.

### 웹 작성 개선 사항

- 웹에서 뷰를 편집할 때 행 머리글의 너비와 열 머리글의 높이를 조정할 수 있습니다.
    
    ![머리글 크기를 왼쪽/오른쪽으로 조정하는 Tableau Cloud 크기 조정 머리글 아이콘입니다.](/tableau/current/ko-kr/online/ko-kr/Img/online_resizeheader2.png) ![머리글 크기를 위/아래로 조정하는 Tableau Cloud 크기 조정 머리글 아이콘입니다.](/tableau/current/ko-kr/online/ko-kr/Img/online_resizeheader1.png)
- 이제 대시보드에서 표현 방식을 사용할 수 있습니다.
- 주석을 두 번 클릭하여 해당 텍스트를 편집할 수 있습니다.
- 도구 설명 비주얼리제이션 워크시트를 숨기거나 표시할 수 있습니다. 도구 설명 비주얼리제이션인 대상 워크시트에서 숨기기를 클릭합니다. 도구 설명 비주얼리제이션 워크시트를 다시 표시하려면 원본 워크시트에서 모든 시트 숨기기 취소를 클릭합니다.
- 계층의 모든 값 필터 옵션을 사용하여 뷰에서 계층형 데이터를 필터링할 수 있습니다.
- 마크 카드에서 경로 속성을 클릭하여 라인 마크 유형을 스텝 라인이나 점프 라인으로 변경하십시오.
- 축을 두 번 클릭하여 축 설정을 편집할 수 있습니다.

2018년 2월에 추가된 기능

### 댓글 삭제로 토론 스레드 간소화

댓글이 필요하지 않거나 정확하지 않은 경우 빠르게 삭제할 수 있습니다. 오른쪽 위에 있는 X를 클릭하기만 하면 됩니다. 자세한 내용은 Tableau 사용자 도움말에서 [뷰에 댓글 추가](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#comment.htm)를 참조하십시오.

2018년 1월에 추가된 기능

Tableau Cloud 서버가 버전 10.5로 업그레이드되었습니다.

### 권장 데이터 원본

권장 데이터 원본에는 Tableau Server 및 Tableau Cloud에 게시된 Tableau Desktop 사용자 관련 데이터 원본이 표시됩니다. 이러한 추천 항목은 조직에서 현재 사용자와 사용 방식이 유사한 다른 사용자가 사용한 게시된 데이터 원본에 기반합니다.

정확한 추천 항목을 최신 상태로 유지하기 위해 서버가 매일 다음 사항을 검사합니다.

- 새로운 콘텐츠 - 새 데이터 원본이나 업데이트된 데이터 원본을 예로 들 수 있습니다.
- 새로운 사용 현황 정보 - 예를 들어 Laura Rodriquez가 Food Catering 데이터 원본을 사용했고 Henry Wilson이 Monthly Sales 데이터 원본을 사용했다는 정보가 여기에 포함됩니다.

권장 데이터 원본에 대한 자세한 내용은 Tableau 사용자 도움말에서 [인증되거나 권장되는 데이터 원본 및 테이블 사용](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#datasource_recommended.htm)을 참조하십시오.

### 중첩된 프로젝트

이제 더 넓은 영역에서 콘텐츠를 하위 섹션으로 분리하려는 경우 프로젝트 계층을 만들 수 있습니다. 예를 들어 부서별 프로젝트를 만들 수 있습니다. 각 최상위 프로젝트에서 대상 독자가 사용하는 방식에 따라 콘텐츠를 분리할 수 있습니다. 예를 들어 인증된 데이터에 연결하는 작업과 진행 중인 공동 작업을 분리할 수 있습니다. 자세한 내용은 다음 문서를 참조하십시오.

- [프로젝트를 사용하여 콘텐츠 액세스 관리](https://help.tableau.com/current/online/ko-kr/projects.htm)
- [웹에서 Tableau 탐색](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#navigating.htm "별도의 브라우저 탭에서 문서 열기") 문서의 **프로젝트 탐색**

### 추출에서 새로운 .hyper 형식 사용

이제 추출을 만들 경우 새로운 .hyper 형식이 사용됩니다. 이 새로운 형식의 추출은 이전의 데이터 엔진과 동일한 분석 및 쿼리 성능을 제공하는 동시에 더 큰 추출을 지원하는 개선된 데이터 엔진을 활용합니다. 마찬가지로 .tde 추출에 추출 작업을 수행하면 추출이 .hyper 추출로 업그레이드됩니다. 자세한 내용은 [.hyper 형식으로 추출 업그레이드](https://help.tableau.com/current/online/ko-kr/extracting_upgrade.htm)를 참조하십시오.

### 값이 계산되는 방식의 변경 사항

데이터 원본의 효율성과 확장성을 개선하고 상용 데이터베이스와 일치하는 결과를 생성하기 위해 버전 10.5에서 데이터 원본의 값이 다르게 계산될 수 있습니다. 일부 경우 이러한 변화로 인해 버전 10.4(및 이전)와 버전 10.5(및 이후) 간에서 뷰의 값과 마크에 차이가 발생할 수 있습니다. 이 변화는 추출 데이터 원본에 적용되며 다중 연결 데이터 원본, 파일 기반 데이터에 대한 라이브 연결을 사용하는 데이터 원본, Google 스프레드시트 데이터에 연결하는 데이터 원본, 클라우드 기반 데이터 원본, 추출 전용 데이터 원본 및 WDC 데이터 원본에도 적용될 수 있습니다. 자세한 내용은 Tableau 사용자 도움말의 [뷰의 값 및 마크 변경](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#extracting_data.htm#semantics)을 참조하십시오.

### Desktop 운영 체제 요구 사항(64비트가 32비트 대체)

버전 10.5부터 Tableau Desktop, Tableau Reader 및 Tableau Public(데스크톱)은 64비트 운영 체제에서만 실행됩니다. 버전 10.4가 32비트 Windows 운영 체제를 지원하는 Tableau Desktop, Tableau Reader 및 Tableau Public의 마지막 버전입니다.

### 웹 작성의 새로운 기능

- 대시보드에 텍스트 개체를 추가하고 편집할 수 있습니다.
- 워크시트 및 대시보드 제목을 편집할 수 있습니다. 제목을 두 번 클릭하여 제목 편집 대화 상자를 열 수 있습니다.
- 추세선을 편집하고 추세 모델의 설명을 표시할 수 있습니다. 추세 모델을 표시하려면 추세선을 마우스오버합니다. 웹에서 추세선을 편집하려면 추세선을 클릭한 후 마우스오버하여 편집 메뉴가 나타나면 클릭합니다.
- 이제 추세선에 거듭제곱 옵션이 포함됩니다.
- 데이터 패널에서 한 차원을 다른 차원에 끌어다 놓아 계층을 만들 수 있습니다.
- 필드의 기본 색상 속성을 설정할 수 있습니다.
- 수량형 색상 범례에서 고급 설정을 사용할 수 있습니다(날짜는 포함되지 않음).
- 웹에서 축을 편집할 수 있습니다. 웹에서 축 편집 대화 상자를 열려면 뷰에서 축을 두 번 클릭하십시오. 축 편집 대화 상자에서 사용할 수 있는 옵션에 **이중 축 동기화**, 축 범위 지우기(**재설정**) 및 눈금 편집이 포함됩니다. 필드의 상황에 맞는 메뉴(행 또는 열 선반에서 측정값 필드를 마우스 오른쪽 단추로 클릭)에서도 **이중 축** 사용 여부를 설정할 수 있습니다.

### 필터링된 검색이 기본적으로 숨겨짐

이제 필터링된 검색 옵션이 페이지 오른쪽에 위치하고 기본적으로 숨겨집니다. 필터 패널이 열려 있으면 이 토글이 어두운 아이콘(![필터 유형 슬라이더 아이콘입니다.](/tableau/current/ko-kr/online/ko-kr/Img/qs_content_filters_icon01.png))으로 표시되고, 필터 패널이 닫혀 있으면 밝은 아이콘(![필터 유형 슬라이더 아이콘입니다.](/tableau/current/ko-kr/online/ko-kr/Img/qs_content_filters_icon02.png))으로 표시됩니다. 검색에 대한 자세한 내용은 [콘텐츠 검색](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#search.htm)을 참조하십시오.

필터링된 검색을 사용하려면 ![필터 유형 슬라이더 아이콘입니다.](/tableau/current/ko-kr/online/ko-kr/Img/qs_content_filters_icon02.png) 아이콘을 클릭합니다.

![필터를 전환하여 검색 상자를 표시합니다.](/tableau/current/ko-kr/online/ko-kr/Img/filtered_search_toggle.gif)

2017년에 추가된 기능

## 2017년 9월에 추가된 기능

Tableau Cloud 서버가 버전 10.4로 업그레이드되었습니다.

### 데이터 기반 알림

데이터가 비즈니스의 중요한 임계값에 도달하면 데이터 기반 알림이 사용자가 지정한 주요 인물에게 이메일 알림을 자동으로 보냅니다. 이러한 알림을 만들고 관리하는 방법에 대한 자세한 내용은 Tableau 사용자 도움말에서 [데이터 기반 알림 보내기](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#data_alerts.htm)를 참조하십시오.

### 데이터 원본 인증

인증을 사용하면 큐레이션을 통해 데이터 원본의 수준을 올릴 수 있습니다. 사이트 관리자와 프로젝트 리더는 조직의 보안 및 규정 준수 표준이나 사용자가 정의한 다른 표준을 충족하는 데이터 원본을 인증할 수 있습니다. 자세한 내용은 [인증을 사용하여 신뢰할 수 있는 데이터를 쉽게 찾을 수 있도록 지원](https://help.tableau.com/current/online/ko-kr/datasource_certified.htm)을 참조하십시오.

### Tableau Bridge의 라이브 연결 지원

사이트 관리자가 Tableau에서 액세스를 요청하지 않고 Tableau Bridge의 라이브 쿼리 기능을 사용할 수 있습니다. Tableau Bridge를 사용하여 온프레미스 관계형 데이터에 대한 라이브 연결을 유지하고 예약된 추출 새로 고침을 수행할 수 있습니다. 자세한 내용은 [Tableau Bridge를 사용하여 데이터 새로 고침 옵션 확장](https://help.tableau.com/current/online/ko-kr/to_sync_local_data.htm)을 참조하십시오.

### 뷰의 댓글 기능 향상

댓글 기능이 새로운 데이터 발견으로 이어지는 대화를 유도하도록 완전히 새롭게 설계되었습니다. 새로운 댓글 패널은 뷰 아래쪽이 아니라 오른쪽에 나타나기 때문에 토론과 데이터를 동시에 볼 수 있습니다. 프로필 이미지도 자동으로 나타나므로 다른 사용자를 빠르게 식별할 수 있습니다. 필터링된 뷰를 다른 사용자와 공유하려면 댓글과 함께 대화형 스냅샷을 추가하여 설명 중인 데이터를 하이라이트하십시오.

데스크톱 브라우저에서 추가한 모든 댓글은 Tableau Mobile에도 나타나며, 반대의 경우에도 마찬가지입니다. 따라서 이동 중에 동료와 쉽게 의견을 나눌 수 있습니다. 댓글이 포함된 통합 문서를 수정해도 뷰 이름이 동일하기만 하면 댓글이 뷰에 유지됩니다. 자세한 내용은 [뷰에 댓글 추가](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#comment.htm)를 참조하십시오.

### 뷰를 본 사용자 확인

뷰의 소유자는 조직에서 뷰를 본 사용자를 빠르게 확인할 수 있습니다. 기본 사이트 페이지의 맨 위에서 뷰를 클릭합니다. 그런 다음, 관심이 있는 특정 뷰를 마우스오버하고 오른쪽 위의 메뉴에서 이 뷰를 본 사용자를 선택합니다.

### 내장된 뷰의 WCAG 규격 드롭다운 필터

이제 내장된 뷰에서 액세스하는 단일 값(드롭다운) 및 다중 값(드롭다운) 필터가 WCAG 규격을 준수합니다. 자세한 내용은 [접근성을 위한 데이터 뷰 작성](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#accessibility_overview.htm) 및 [접근성을 위한 뷰 작성](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#accessibility_create_view.htm)을 참조하십시오.

### 웹 작성의 새로운 기능

#### 대시보드 간격의 정확성을 개선하는 테두리 및 배경색 컨트롤

이전에 빈 개체를 사용하여 대시보드 레이아웃을 조정한 경험이 있다면 새로운 간격 컨트롤이 제공하는 놀라운 이점을 확인하게 될 것입니다. 여백을 사용하여 대시보드에서 항목을 정확한 위치에 배치하고 테두리 및 배경색을 사용하여 시각적으로 하이라이트할 수 있습니다. 자세한 내용은 [항목 주위에 여백, 테두리 및 배경색 추가](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#dashboards_organize_floatingandtiled.htm)를 참조하십시오.

#### 웹에서 뷰 툴바 설정

이전 릴리스에서는 웹에서 작성할 때 맵 뷰에서 작업할 때에만 뷰 툴바를 보고 사용할 수 있었습니다. 이제 웹 작성 시 통합 문서의 모든 뷰 또는 대시보드에 대해 뷰 툴바를 설정할 수 있습니다. 상단 메뉴에서 워크시트 > 뷰 툴바 표시를 선택하고 옵션을 선택합니다.

#### 그룹 편집

Tableau 버전 10.4부터 그룹을 편집할 수 있습니다. 그룹을 편집하려면 데이터 패널에서 그룹 필드를 마우스 오른쪽 단추로 클릭하고 그룹 편집을 선택합니다. 열리는 그룹 편집 대화 상자에서 기존 그룹의 멤버를 추가하거나 제거할 수 있으며 그룹 필드에서 새 그룹을 만들 수 있습니다. 또한 기타 그룹을 포함하도록 선택할 수 있습니다. 자세한 내용은 [데이터 그룹화](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#sortgroup_groups_creating.htm)를 참조하십시오.

#### 별칭 만들기

Tableau 버전 10.4부터 차원 멤버에 대한 별칭을 만들어 뷰에 서로 다른 레이블을 표시할 수 있습니다. 필드에 대한 별칭을 만들려면 **데이터** 패널에서 차원을 마우스 오른쪽 단추로 클릭하고 별칭을 선택합니다. 별칭 편집 대화 상자의 **값(별칭)** 아래에서 멤버를 선택하고 새 이름을 입력합니다. 자세한 내용은 [별칭을 만들어 뷰의 멤버 이름 바꾸기](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_fieldproperties_aliases_ex1editing.htm)를 참조하십시오.

#### 라인 서식

웹에서 작성할 때 통합 문서의 모든 라인을 빠르게 변경할 수 있습니다. 서식 > 통합 문서를 선택한 다음 통합 문서 서식의 라인 섹션을 확장하고 선택 항목을 결정합니다. 자세한 내용은 [통합 문서 수준에서 서식 지정](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#formatting_workbook.htm)을 참조하십시오.

## 2017년 7월에 추가된 기능

### 구독 일정에 대한 사용자별 표준 시간대

이전에 구독 일정은 하나의 표준 시간대로 제한되었지만 이제 사용자가 원하는 표준 시간대를 선택할 수 있습니다. 브라우저 창의 맨 위에서 자신의 이름을 클릭한 다음 **내 계정 설정**을 선택합니다. 그런 다음 **구독 표준 시간대**에서 일정을 만들 때 사용할 표준 시간대를 선택합니다.

## 2017년 6월에 추가된 기능

### 모든 추출 새로 고침에 대한 기본 작업 우선 순위

모든 Tableau Cloud 고객을 위한 공정한 프로세스 분배를 보장하기 위해 사이트 관리자가 일정이 예약된 추출 새로 고침의 우선 순위를 설정하는 기능을 제거했습니다. 이전에 설정된 우선 순위는 기본값으로 돌아갑니다.

## 2017년 5월에 추가된 기능

Tableau Cloud 서버가 버전 10.3으로 업그레이드되었습니다.

### Tableau Cloud 동기화 클라이언트가 Tableau Bridge로 변경

**제한적 릴리스, 요청별.** Tableau Online 동기화 클라이언트에 몇 가지 새로운 기능이 추가되었으며 새로운 이름이 지정되었습니다. Tableau Bridge를 사용하여 온프레미스 데이터에 대한 라이브 연결 유지하십시오. Bridge는 동기화 클라이언트가 추출 새로 고침을 위해 제공한 모든 기능을 가지고 있습니다. 기존 일정은 동기화 클라이언트에서 정의된 대로 계속 실행됩니다. 

라이브 쿼리 기능은 현재 요청에 의해서만 사이트 관리자가 사용할 수 있습니다. 자세한 내용은 [Tableau Bridge를 사용하여 데이터 새로 고침 옵션 확장](https://help.tableau.com/current/online/ko-kr/to_sync_local_data.htm)을 참조하십시오.

### ID 공급자의 암호화된 SAML 어설션

Tableau Cloud는 이제 ID 공급자의 암호화된 SAML 어설션을 지원합니다. SAML SSO(Single Sign-On) 구성에 대해 자세히 알아보려면 [사이트에서 SAML 인증 사용](https://help.tableau.com/current/online/ko-kr/saml_config_site.htm)을 참조하십시오.

### 지원 사용자를 위한 사이트 액세스

Tableau Cloud 관리자는 승인된 Tableau 지원 기술자가 고객 지원 사례의 문제를 쉽게 해결할 수 있도록 Tableau Cloud 사이트에 액세스하도록 허용할 수 있습니다. 자세한 내용은 [지원 액세스 사용](https://help.tableau.com/current/online/ko-kr/enable_support_access.htm)을 참조하십시오.

### 새롭게 설계된 도움말

버전 10.3부터 Tableau Desktop 도움말을 Tableau 도움말이라고 합니다. Tableau 도움말에는 Tableau Desktop, Tableau Server 및 Tableau Cloud의 데이터 분석 및 사용과 관련된 모든 도움말 항목이 포함되어 있습니다. 이 도움말은 Tableau에서 통합 문서 또는 데이터 원본을 만들고 게시하는 사용자와 뷰를 보고 상호 작용하며 공유하려는 사용자를 위한 도움말입니다.

이 변경 사항에 대한 의견과 콘텐츠를 개선하는 방법에 대한 의견이나 제안을 환영합니다. 페이지 맨 위에 있는 피드백 표시줄("이 페이지가 도움이 되셨나요?")를 사용하여 댓글 필드를 열고 의견을 제출해 주십시오.

[웹에서 Tableau 사용](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#web_author_home.htm)에서는 Tableau Server 및 Tableau Cloud 도움말에 있던 항목에 대한 링크를 제공합니다.

### 웹 작성의 새로운 기능

버전 10.3부터, Tableau Server 및 Tableau Cloud에 대한 웹 작성 항목은 [Tableau 도움말](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm)에서 찾을 수 있습니다.

#### 데이터 원본 저장

이제 게시된 통합 문서에 내장된 데이터 원본을 Tableau Server 및 Tableau Cloud에서 다른 사용자가 연결할 수 있는 별도의 게시된 데이터 원본으로 저장하는 옵션을 사용할 수 있습니다. 데이터 원본을 저장할 때 통합 문서를 업데이트하여 새로 저장된 데이터 원본에 연결하도록 선택할 수 있습니다.

![현재 차원을 새로 고침, 닫기, 저장 및 보기 위한 옵션이 있는 드롭다운 메뉴입니다.](/tableau/current/ko-kr/online/ko-kr/Img/datasource_saveonweb1.png) ![서버에서 공유할 수 있도록 데이터 원본 '매출 목표'를 저장할지 묻는 대화 상자입니다.](/tableau/current/ko-kr/online/ko-kr/Img/datasource_saveonweb2.png)

#### 수량 색상 범례 편집

이제 웹 작성에서 연속형 색상 범례의 색상표를 편집할 수 있습니다. 마크 카드에서 또는 범례의 드롭다운 화살표를 클릭하여 색상 편집 대화 상자를 열 수 있습니다.

<table><tbody><tr><td><b>마크 카드:</b></td><td><b>범례:</b></td></tr><tr><td><img src="https://help.tableau.com/current/online/ko-kr/Img/editquantiativecolors_markscard.png" alt="마크 카드에서 하이라이트된 색상 편집 단추와 단추를 클릭하면 열리는 색상 편집 대화 상자입니다."></td><td><img src="https://help.tableau.com/current/online/ko-kr/Img/editquantiativecolors_legend.png" alt="수익 차트에서 색상을 사용자 지정하는 옵션이 있는 색상 편집 대화 상자와 대화 상자를 여는 아래쪽 화살표 메뉴를 보여주는 차트 범례의 스냅샷입니다."></td></tr></tbody></table>

또한 16진수 값을 입력하여 시작 및 끝 색상에 대한 사용자 지정 색상을 설정할 수 있습니다.

![수익 차트의 색상을 사용자 지정할 수 있는 옵션이 있는 색상 편집 대화 상자입니다.](/tableau/current/ko-kr/online/ko-kr/Img/editquantiativecolors_hex.png)

#### 개별 범례의 색상 편집

뷰에서 측정값에 대한 개별 색상 범례를 만드는 경우 더 이상 기본 색상표만 사용하거나, Tableau Desktop에 뷰를 게시할 때 각 색상 범례에 할당된 색상표만 사용하도록 제한되지 않습니다.

웹 작성 모드에서 이제 각 범례에 대해 다양한 색상표를 선택할 수 있습니다. 범례의 드롭다운 화살표를 클릭하여 색상 편집 대화 상자를 연 다음 색상표를 선택합니다. 또한 16진수 값을 사용하여 사용자 지정 시작 및 끝 색상을 설정할 수 있습니다.

![범례의 상황에 맞는 메뉴가 확장되어 범례의 색상표를 편집할 수 있는 옵션이 표시됩니다.](/tableau/current/ko-kr/online/ko-kr/Img/LPM_separatecolor.png)

#### 맵과 상호 작용하는 방식 사용자 지정

웹 작성 모드에서 이제 맵 옵션 대화 상자를 사용하여 다음과 같은 방법으로 대상 독자가 맵 뷰와 상호 작용하는 방식을 사용자 지정할 수 있습니다.

- 맵 배율 표시
- 맵 검색 숨기기
- 뷰 툴바 숨기기
- 이동 및 Zoom 해제

자세한 내용은 [맵과 상호 작용하는 방식 사용자 지정](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#maps_customize_interaction.htm)을 참조하십시오.

#### 웹의 숫자 서식

이제 Tableau Server 및 Tableau Cloud에서 뷰의 측정값에 대한 기본 숫자 서식을 지정할 수 있습니다. 자세한 내용은 Tableau Server 또는 Tableau Cloud의 숫자 및 Null 값 서식을 참조하십시오.

![숫자 서식을 자동, 표준 숫자, 사용자 지정 숫자, 표준 통화, 사용자 지정 통화, 백분율, 공학용 또는 사용자 지정으로 지정할 수 있는 옵션이 있는 드롭다운 메뉴입니다.](/tableau/current/ko-kr/online/ko-kr/Img/format_numbers_web2.png)

#### 스토리 만들기

이제 웹 작성에서 데이터를 설명하거나, 컨텍스트를 제공하거나, 의사 결정과 결과의 관계를 보여주거나, 설득력 있는 사례를 구성하는 스토리를 만들 수 있습니다. 자세한 내용은 [스토리 만들기](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#story_create.htm)를 참조하십시오.

![Tableau Cloud의 스토리입니다.](/tableau/current/ko-kr/online/ko-kr/Img/story_web.png)

#### 구간차원 만들기 및 편집

Tableau Server 및 Tableau Cloud에서 Tableau Desktop과 비슷한 방법으로 연속형 측정값에서 구간차원을 만들고 편집할 수 있습니다. 자세한 내용은 [연속형 측정값에서 구간차원 만들기](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#calculations_bins.htm)를 참조하십시오.

#### 뷰에서 표현 방식으로 필드 끌기

관심 차원 및 측정값을 선택하고 뷰 영역으로 끌어옵니다. 특정 용도에서 이 레코드를 식별하는 데 사용되는 "표현 방식" 뷰가 자동으로 만들어집니다. 계속해서 다른 표현 방식 옵션을 클릭하여 다른 뷰 유형을 적용할 수 있습니다.

![필드를 뷰에 끌어 놓으면 표현 방식 상자가 표시됩니다.](/tableau/current/ko-kr/online/ko-kr/Img/showme_drag_web.gif)

#### 뷰에서 연속형 계층 드릴업 및 드릴다운

연속형 계층이 있는 뷰에서 연속형 축의 머리글 근처를 마우스오버하여 + 및 - 컨트롤을 표시합니다. 클릭하여 드릴다운하거나 드릴업합니다.

![웹에서 드릴다운하거나 드릴업합니다.](/tableau/current/ko-kr/online/ko-kr/Img/drillupdown_web1.gif)

## 2017년 3월에 추가된 기능

### Google 인증

Google 인증을 사용하면 Tableau Cloud에서 간편하게 Google ID 및 암호를 사용할 수 있으며, Tableau Cloud에 액세스할 때 로그인 프롬프트의 수가 줄어듭니다. 사이트 관리자가 중앙 위치에서 이러한 자격 증명을 관리할 수 있으므로 더 이상 암호를 여러 번 재설정할 필요가 없습니다. Google 인증에 대한 자세한 내용은 [인증](https://help.tableau.com/current/online/ko-kr/security_auth.htm)을 참조하십시오.

### 사용자 지정 구독 일정

구독 일정은 표준 옵션 집합으로 제한되었지만 이제 원하는 일정으로 이메일을 받을 수 있습니다. 자세한 내용은 [뷰 구독](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#subscribe_user.htm)을 참조하십시오.

![다양한 구독 빈도 옵션을 제공하는 데이터 구독 양식입니다.](/tableau/current/ko-kr/online/ko-kr/Img/self_subscribe_whatsnew.png)

## 2017년 2월에 추가된 기능

Tableau Cloud 서버가 버전 10.2로 업그레이드되었습니다.

[Tableau Server의 새로운 기능](https://help.tableau.com/current/server/ko-kr/whatsnew_server.htm)에 있는 다음 항목이 Tableau Cloud에도 적용됩니다.

- 접근성 준수 지원
    
    이 항목의 기능은 접근 가능한 뷰를 만들고 Tableau Cloud 또는 Tableau Server에 게시하는 Tableau Desktop 작성자를 위한 것입니다.
- 웹 작성 개선 사항

2016년에 추가된 기능

## 2016년 11월에 추가된 기능

Tableau Cloud 서버가 버전 10.1로 업그레이드되었습니다.

### 웹 작성 개선 사항

- 뷰의 머리글 표시 또는 숨기기.
- 대시보드에 대한 읽기 전용 기기 레이아웃 보기.

### 전체 화면 보기

뷰를 확장하려면 툴바 맨 오른쪽에 있는 전체 화면을 클릭합니다. 뷰를 이전 크기로 되돌리려면 Esc 키를 누릅니다.

![창을 확장하여 화면을 가득 채우는 옵션입니다.](/tableau/current/ko-kr/online/ko-kr/Img/full_screen.png)

### 우선 순위가 높은 알림에 대한 구독 보내기

우선 순위가 높은 정보가 존재할 때만 뷰에 데이터가 포함되도록 구성되어 있다면 새로운 구독 옵션인 뷰가 비어 있는 경우 보내지 않음을 선택합니다. 자세한 내용은 [뷰 구독](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#subscribe_user.htm) 및 [구독 설정 관리](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#useracct.htm)를 참조하십시오.

### tabcmd 다운로드를 위한 새 위치

이제 tabcmd 설치 프로그램을 Tableau 웹 사이트의 [Tableau Server Releases](https://www.tableau.com/ko-kr/support/releases/server) 페이지에서 사용할 수 있습니다. 이 위치에서 항상 최신 버전의 tabcmd를 찾을 수 있습니다.

tabcmd 다운로드는 릴리스 정보의 버전 번호 아래에 있습니다.

Tableau Cloud 도움말의 링크도 변경되었습니다. 이 링크에 책갈피를 지정한 경우 [tabcmd 설치](https://help.tableau.com/current/online/ko-kr/tabcmd.htm#tabcmd-install) 시 업데이트할 수 있습니다.