---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 581bf4025b25b4fb64c0e9b993a11aadab5e3a85b1bca81831f1554fab5c8bdc
title: 저장된 자격 증명을 사용하여 데이터 새로 고침
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/to_fresh_data_saved_credentials.md
canonical_url: https://help.tableau.com/current/online/ko-kr/to_fresh_data_saved_credentials.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac45193efd3f1aa5c3a78b881bc759e4e13aa42c7d1bc98a0c07044cf08ac493
description: Refresh data using saved credentials embedded in the data connection.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 저장된 자격 증명을 사용하여 데이터 새로 고침

Salesforce, Google Analytics, Google BigQuery, OneDrive, Dropbox, Quickbooks Online, Anaplan, Oracle Eloqua 및 ServiceNow ITSM에 대해 데이터를 최신으로 유지하려면 다음을 수행해야 합니다.

1. 데이터 연결에 자격 증명을 내장합니다. 단계는 이 항목에 설명되어 있습니다.
2. 데이터 원본 또는 통합 문서에 추출이 포함된 경우 새로 고침 일정에 추출을 추가할 수 있습니다. 새로 고침을 예약하는 단계에 대해서는 [Tableau Cloud에서 새로 고침 예약](https://help.tableau.com/current/online/ko-kr/schedule_add.htm)을 참조하십시오.
    
    데이터 원본 또는 통합 문서에 데이터에 대한 직접(라이브) 연결이 포함된 경우 데이터가 항상 최신 상태이며 데이터를 새로 고치는 예약된 작업을 만들 필요가 없습니다.

## 데이터 연결에 자격 증명 내장

다음과 같은 단계에 따라 연결에 자격 증명을 내장할 수 있습니다.

1. Tableau Cloud에 로그인하고 데이터 원본 페이지로 이동합니다.
2. 새로 고치려는 연결이 포함된 데이터 원본을 선택하고 작업 메뉴에서 연결 편집을 선택합니다.
3. 연결 편집 대화 상자의 옵션은 선택한 데이터 원본에 따라 달라집니다. 사용 가능한 옵션을 검토하고 요구 사항에 맞는 옵션을 선택하십시오.
    
    사용자에게 <커넥터 이름> 자격 증명 입력 메시지 표시를 선택한 경우 수동으로 데이터를 새로 고쳐야 합니다. 이 작업은 사용자에게 Tableau Desktop에서 데이터 원본을 다시 게시하거나 Tableau Cloud에서 새로 고침 작업을 시작하도록 요청하여 수행할 수 있습니다.

## 커넥터별 자격 증명 정보

### OAuth 자격 증명 사용

Google 애널리틱스, Google BigQuery, Google 스프레드시트, OneDrive, Dropbox, Salesforce 및 QuickBooks Online에 대한 데이터 연결의 경우 OAuth 액세스 토큰을 사용하여 보안 데이터 연결이 실행됩니다. 자격 증명이 있는 경우(또는 수동으로 액세스 권한을 해지한 경우) Tableau Cloud에서 데이터에 로그인하고 Tableau Cloud 액세스를 승인하여 액세스 토큰을 만듭니다. 새 계정을 추가할 때 로그인 페이지가 나타납니다. 로그인하면 제출한 자격 증명에 대한 새 액세스 토큰이 만들어집니다.

참고: Dropbox는 OAuth 자격 증명을 사용하지만 Tableau는 현재 Google 계정을 사용한 Dropbox 인증을 지원하지 않습니다.

공유 자격 증명을 내장할 수 있으며, 사용자 그룹에 대한 전용 데이터베이스 계정을 사용하는 경우 편리하게 사용할 수 있습니다. 그렇지 않은 경우 개별 사용자의 자격 증명을 내장할 수 있습니다. 계정 토큰을 만드는 데 사용한 계정에 새로 고침 작업을 실행할 수 있는 액세스 권한이 있어야 합니다.

### 다른 자격 증명 사용

Anaplan, Oracle Eloqua 및 ServiceNow ITSM은 각각 저장된 자격 증명(예: 사용자 이름 및 암호)을 사용한 데이터 연결을 지원합니다.

### Salesforce 보안 토큰 사용

표준 Salesforce 자격 증명을 내장한 경우 데이터에 액세스하려면 Salesforce에 보안 토큰을 제공해야 할 수 있습니다. 예를 들어 조직의 신뢰할 수 있는 IP 목록에 포함되지 않은 IP 주소에서 Salesforce 연결에 액세스하려는 경우가 있습니다. 이 경우 데이터 연결에 사용되는 암호에 이 보안 토큰을 추가해야 합니다.

보안 토큰이 만료될 수 있습니다. 보안 토큰이 만료되어 Tableau가 Salesforce 연결을 새로 고칠 수 없는 경우 다음과 같은 사용자에게 알림이 표시됩니다.

- 관련 통합 문서 및 데이터 원본의 작성자
- 관련 데이터 원본에 연결하는 통합 문서의 작성자
- 사이트 관리자

서버에서 데이터 연결을 편집하여 만료된 보안 토큰을 갱신할 수 있습니다.

Salesforce 인증 및 보안 토큰에 대한 자세한 내용은 Salesforce.com의 _SOAP API 개발자 가이드에서_ [보안 및 API(영어)](https://developer.salesforce.com/docs/atlas.ko-kr.api.meta/api/sforce_api_concepts_security.htm)를 참조하십시오.