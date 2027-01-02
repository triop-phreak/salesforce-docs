---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b8ecc0ef667965939735d51831cadefe3323020dfc968eae2a8dae6953ea7e9a
title: 데이터 관리
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/to_publish.md
canonical_url: https://help.tableau.com/current/online/ko-kr/to_publish.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 78d0a2118ff17338c50bb01db5794e101a7a28f267a2d12da84cb430cc61ae7b
description: Plan and manage publishing content to your Tableau Cloud site.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터 관리

로고 및 인증 옵션을 사용하여 Tableau Cloud 사이트를 구성한 후 귀하와 귀하의 사용자가 Tableau 데이터를 공유하는 방식으로 _콘텐츠_ 프레임워크를 구성할 수 있습니다. Tableau Cloud 사이트에 콘텐츠(데이터, 보고서 등)를 채우려면 귀하 또는 조직의 데이터 전문가가 콘텐츠를 _게시_해야 합니다. 라이선스 유형에 따라 사용자는 Tableau Desktop 또는 Tableau Cloud 웹 편집 환경에서 콘텐츠에 연결하고 콘텐츠를 게시할 수 있습니다.

게시할 수 있는 콘텐츠 유형에는 사용자가 여러 통합 문서 간에서 공유할 수 있는 독립 실행형 데이터 원본과 _내장된_ 데이터 연결 및 해당 데이터에 기반한 비주얼리제이션이 포함된 통합 문서가 포함됩니다. 각 유형에는 장단점이 있으며, 이에 대해서는 아래의 [게시 리소스](#publishing-resources-user-help-links)에 설명되어 있습니다.

## 조직의 게시 요구 사항 결정

사이트 관리자는 게시에 사용할 사이트를 열기 전에 Tableau Cloud 사용 수준에 맞게 준비가 적절하게 되어 있는지 확인해야 합니다.

- 몇 명의 사용자가 모두 동일한 데이터를 공유하는 환경처럼, 데이터 액세스와 관련된 엄격한 요구 사항이 없는 경우 [게시 리소스](#publishing-resources-user-help-links)로 이동하여 게시 단계를 시작하고 게시 및 콘텐츠 관리 방법을 조정할 수 있습니다.
- 사용자들이 조직의 서로 다른 영역 간에서 Tableau를 사용하거나 Tableau 사용자 모집단이 대규모인 경우 [게시 리소스](#publishing-resources-user-help-links)를 사용하여 테스트 환경을 만들고 액세스 및 검색 문제를 해결하는 것이 좋습니다. 실제로 사용하면서 방법을 조정할 수도 있지만 많은 수의 활성 사용자에게 사이트를 개방한 후에는 이렇게 하는 것이 쉽지 않습니다.
    
    고려할 수 있는 추가적인 요소의 예로는 권한 부여(액세스할 수 있는 사용자와 액세스할 수 있는 대상에 대한 사용 권한), 데이터 보안 및 규정 준수 요구 사항, 사용자가 데이터를 게시하거나 찾을 위치를 파악할 수 없는 경우 관리자에게 도움을 요청할 필요성을 최소화하는 것 등이 있습니다. 자세한 내용은 [관리되는 셀프 서비스에 대해 프로젝트, 그룹, 그룹 집합 및 사용 권한 구성](https://help.tableau.com/current/online/ko-kr/projects_data_gov.htm)을 참조하십시오.

### 게시 프로세스 요약

Tableau Desktop에서 Tableau Cloud에 업로드할 통합 문서 또는 데이터 연결을 열고 서버 메뉴로 이동하여 게시합니다.

게시 단계 중에 Tableau Cloud에 로그인하려면 Tableau Cloud 주소(https://online.tableau.com) 및 사용자 자격 증명을 입력합니다.

게시 단계를 수행하는 동안 조직의 사용자에게 데이터 원본 또는 통합 문서에 대한 액세스를 어떻게 제공할지와 관련된 결정을 내려야 합니다. 경우에 따라 몇 가지 복잡한 계층이 필요할 수 있으며 이러한 계층이 연동되는 방식을 이해하는 것이 도움이 될 수 있습니다. 다음 목록의 항목을 사용하여 필요한 복잡성의 수준을 결정하고 적절한 게시 지침을 설정할 수 있습니다.

### 게시 리소스

이러한 리소스는 Tableau 사용자 도움말의 일부이며 새 브라우저 창에서 열립니다.

- **게시 개념**
    
    [통합 문서 게시 준비](https://help.tableau.com/current/pro/desktop/ko-kr/publish_workbooks_prepare.htm)
    
    [데이터 원본 및 통합 문서 게시](https://help.tableau.com/current/pro/desktop/ko-kr/publish_overview.htm)
    
    [게시된 데이터 원본을 위한 최상의 방법](https://help.tableau.com/current/pro/desktop/ko-kr/publish_datasources_about.htm)
- **비공식적 공동 작업을 위한 기본 게시 단계**
    
    [통합 문서 공유를 위한 간단한 단계](https://help.tableau.com/current/pro/desktop/ko-kr/publish_workbooks_share.htm)
- 규정 및 보안 표준을 준수하고, "단일 출처" 데이터를 만들고, 모범 사례를 사용하기 위한 포괄적인 데이터 원본 계획 및 게시 단계
    
    [데이터 원본 계획](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_plan.htm "연결된 문서가 새 브라우저 탭에서 열립니다.")
    
    [데이터 원본 게시](https://help.tableau.com/current/pro/desktop/ko-kr/publish_datasources.htm)
    
    [통합 문서 게시](https://help.tableau.com/current/pro/desktop/ko-kr/publish_workbooks_howto.htm)

## Tableau Cloud 저장소 제한

사이트의 통합 문서 및 추출에 대한 저장소 제한은 1TB입니다. 저장소 제한은 구성할 수 없습니다. 더 많은 저장 공간이 필요한 기업의 경우 Tableau+ 또는 Tableau Enterprise 라이선스가 좋은 옵션일 수 있습니다. 자세한 내용은 [라이선스 모델 이해](https://help.tableau.com/current/online/ko-kr/license_product_keys.htm)를 참조하십시오.

Tableau Cloud에 대한 추가 기술 사양은 Tableau 웹 사이트에서 [기술 사양](https://www.tableau.com/ko-kr/products/techspecs#online)을 참조하십시오.

## Tableau Cloud 데이터 연결 지원

기초 데이터베이스에 대한 직접(라이브) 또는 추출 연결을 사용하여 데이터 원본 및 통합 문서를 게시할 수 있습니다. 또한 연결 유형 중 하나나 둘 모두를 사용하는 다중 연결 데이터 원본을 게시할 수 있습니다. 통합 문서 또는 데이터 원본에 정의된 데이터베이스 연결에 따라 Tableau Cloud에서 데이터를 게시하고 최신 상태로 유지하는 방법이 결정됩니다.

연결 유형을 잘 알고 있으며 구체적인 데이터 유형 목록과 지원되는 연결에 대해 자세히 알고 싶다면 [데이터를 최신으로 유지](https://help.tableau.com/current/online/ko-kr/to_keep_data_fresh.htm)를 참조하십시오. 그렇지 않으면 계속 읽으십시오.

### Tableau Cloud에 대한 직접(라이브) 연결을 지원하는 커넥터 유형

라이브 연결을 사용하는 경우 게시된 통합 문서 및 데이터 원본이 항상 기초 데이터베이스의 최신 내용을 반영합니다.

Tableau Cloud는 다음과 같은 라이브 연결을 지원합니다.

- Google BigQuery, Amazon Redshift 데이터 또는 클라우드 플랫폼(예: Amazon RDS, Microsoft SQL Azure 등)에서 호스팅되는 SQL 기반 데이터
    
    클라우드 데이터에 대한 직접 연결의 경우 대개 Tableau Cloud을 데이터 공급자의 인증 목록에 추가해야 합니다.
- Tableau Bridge를 사용하여 연결을 유지 관리하는 경우 온-프레미스 관계형 데이터(예: SQL Server 또는 Oracle)
    
    Tableau Bridge에 대해 자세히 알아보려면 [Tableau Bridge를 사용하여 데이터를 최신 상태로 유지](https://help.tableau.com/current/online/ko-kr/qs_refresh_local_data.htm)를 참조하십시오.

게시된 콘텐츠에 액세스하는 모든 사용자가 기초 데이터를 볼 수 있도록 라이브 연결에 데이터베이스 자격 증명을 내장할 수 있습니다. 그렇지 않으면 사용자에게 고유한 데이터베이스 자격 증명을 제공하도록 요구할 수 있습니다. 이 경우 사용자가 서버에서 게시된 콘텐츠를 열 수 있는 경우에도 기초 데이터베이스를 보려면 데이터베이스에 로그인해야 합니다.

### 추출 연결을 지원하는 커넥터 유형

Tableau가 연결할 수 있는 모든 유형의 데이터에 대해 사용자는 내장된 데이터베이스 자격 증명을 사용하여 추출을 게시하고 되풀이 되는 새로 고침 일정을 설정할 수 있습니다.

연결 설정을 세밀하게 제어하려면 게시 프로세스를 시작하기 전에 Tableau Desktop에서 추출을 만들 수 있습니다. 데이터의 표본을 게시하거나 증분식으로 새로 고치는 기능을 설정하려는 경우 이 작업을 수행할 수 있습니다. 그렇지 않으면 Tableau가 게시 중에 추출을 만들며 전체 새로 고침만 수행할 수 있게 됩니다.

게시 단계가 완료되면 데이터 새로 고침 일정을 설정하는 단계가 안내됩니다. Tableau 데이터 원본 또는 통합 문서가 클라우드의 기초 데이터에 연결하는 경우 새로 고침이 Tableau Cloud에서 직접 실행됩니다. 기초 데이터가 로컬 네트워크에 있는 경우 Tableau Bridge를 사용합니다.

Tableau Bridge에 대해 자세히 알아보려면 [Tableau Bridge를 사용하여 데이터를 최신 상태로 유지](https://help.tableau.com/current/online/ko-kr/qs_refresh_local_data.htm)를 참조하십시오.

## 이 섹션의 다른 문서