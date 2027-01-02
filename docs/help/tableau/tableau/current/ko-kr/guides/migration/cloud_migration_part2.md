---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2656971ab7127320d8aa3b8451e61f2cd37d9f0812bd24e3c9254906ee4fff52
title: Tableau Cloud 사이트 만들기 및 구성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/guides/migration/cloud_migration_part2.md
canonical_url: https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 416843dda6dd259c17ec3ce36035552559193175e1d78c91874b0755b2a86417
description: 본 문서는 Tableau Cloud 수동 마이그레이션 가이드입니다
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Cloud 사이트 만들기 및 구성

본 문서는 [Tableau Cloud 수동 마이그레이션 가이드](https://help.tableau.com/current/guides/migration/ko-kr/emg_intro.htm)입니다. 이 가이드에서는 사용자가 100명 미만인 Tableau Server 배포를 Tableau Cloud로 수동으로 마이그레이션하는 방법을 설명합니다.

이 가이드에 설명된 마이그레이션 프로세스는 계정 관리자와 협력하여 Tableau 라이선스를 Server에서 Cloud로 전환하는 것으로 시작됩니다. 마이그레이션 전에 Tableau Cloud를 테스트하고 싶다면 언제든지 [Tableau Cloud 평가판](https://www.tableau.com/ko-kr/products/trial)을 사용할 수 있습니다.

## 1단계: Tableau 계정 관리자와 협력하여 라이선스 전환

마이그레이션의 첫 번째 단계는 계정 관리자와 협력하여 라이선스를 Server에서 Cloud로 전환하는 것입니다. 이 작업이 완료되면 두 제품 모두에 60일 동안 액세스할 수 있습니다. 사용자가 100명 이하인 대부분의 고객은 일주일 이내에 이 마이그레이션 프로세스를 완료하므로 전환할 때 두 제품 모두에 액세스할 수 있는 충분한 시간이 있어야 합니다. 시간이 더 필요한 경우 계정 관리자와 함께 작업할 수 있습니다.

## 2단계: 추가 Tableau Cloud 사이트 만들기

Tableau Server에서 여러 사이트를 만든 경우 [Tableau Cloud Manager](https://help.tableau.com/current/online/ko-kr/cloud_manager_intro.htm)를 사용하여 Tableau Cloud에서 동일한 사이트를 만들고 싶을 수 있습니다. 클라우드 관리자의 경우 [사이트를 추가](https://help.tableau.com/current/online/ko-kr/cloud_manager_sites.htm)하여 콘텐츠 환경을 분리하고, 사용자와 라이선스를 관리하고, 사용 권한을 제어할 수 있습니다. 만들 수 있는 Tableau Cloud 사이트 수는 구매한 Tableau 버전에 따라 다릅니다.

추가 사이트를 만든 후 각 사이트에 대해 이 항목의 나머지 단계를 계속 진행하십시오.

## 3단계: 인증 방법 지정

기본 인증 방법은 사용자 이름 및 비밀번호(TableauID)입니다. TableauID 사용자가 Tableau Cloud에 안전하게 액세스하려면 다단계 인증이 필요합니다. 또한 대부분의 업계 표준 SSO(Single Sign-On) 옵션을 지원합니다. [인증](https://help.tableau.com/current/online/ko-kr/security_auth.htm)에서 자세한 내용을 참조하여 조직에 가장 적합한 인증 방법을 결정하십시오.

## 4단계: 사이트에 익숙해지기

[사이트 설정](https://help.tableau.com/current/online/ko-kr/sites_add.htm)을 살펴보고 조직의 요구 사항에 맞게 적절하게 구성되었는지 확인합니다.

## 5단계: 데이터 연결 구성

Tableau Cloud가 데이터에 연결하는 방식은 데이터가 저장된 위치에 따라 다릅니다. 각 방법마다 필요한 준비가 다를 수 있으며 아래에 설명되어 있습니다. 어떤 옵션이 적합한지 확실하지 않은 경우 계정 관리자에게 문의하십시오.

### 공개적으로 사용 가능한 클라우드 데이터

예를 들어 공개적으로 사용 가능한 클라우드 데이터에는 Google Drive, Dropbox, OneDrive, Snowflake 등이 있습니다.

연결이 데이터베이스인 경우 Tableau Cloud를 사용하여 쿼리해야 할 수 있습니다. 연결을 사용하도록 설정하려는 경우 [Tableau Cloud에 게시된 클라우드 데이터에 대한 액세스 권한 부여](https://help.tableau.com/current/pro/desktop/ko-kr/publish_tableau_online_ip_authorization.htm)를 참조하십시오.

Excel 및 .csv 파일과 같은 플랫 파일의 경우 이러한 파일을 Google Drive, Dropbox 또는 OneDrive와 같은 클라우드 저장소에 저장하는 것이 좋습니다. 그런 다음 Tableau Cloud에서 데이터에 대한 직접 연결을 사용하도록 설정할 수 있습니다. 그밖의 경우 로컬에 저장된 플랫 파일에 대한 연결을 유지하도록 Tableau Bridge를 구성해야 합니다.

### 온프레미스, 로컬 파일 또는 프라이빗 클라우드 데이터

로컬 파일, 프라이빗 클라우드 데이터 및 온프레미스 데이터는 예를 들어 SQL Server, Oracle 또는 로컬 Excel 파일일 수 있습니다.

데이터를 비공개 상태로 유지해야 하는 경우 [Tableau Bridge](https://help.tableau.com/current/online/ko-kr/to_bridge_install.htm)를 설치하고 구성해야 합니다. Tableau Bridge는 Tableau Cloud와 방화벽 뒤의 데이터 간에 안전한 통신을 제공합니다. 데이터에 액세스할 수 있는 별도의 컴퓨터에서 방화벽 뒤에 Bridge를 설치합니다. [Bridge 클라이언트 정보](https://help.tableau.com/current/online/ko-kr/to_bridge_client.htm)를 참조하십시오.

선택 사항: Excel, CSV 등 로컬 파일의 경우 Tableau Bridge를 사용하는 대신 Google Drive, Dropbox, Onebox와 같은 클라우드 저장소에 저장할 수 있습니다.

## 마이그레이션 워크플로우

이 가이드는 Tableau Cloud로 마이그레이션하기 위한 단계별 프로세스에 따라 구성되어 있습니다.

1. [마이그레이션 계획](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part1.htm)
2. **현재 위치:** Tableau Cloud 사이트 만들기 및 구성
3. [가상 연결 마이그레이션](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part2-5.htm)
4. [데이터 원본, 통합 문서 및 Prep 흐름을 Tableau Cloud로 마이그레이션](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part3.htm)
5. [Tableau Cloud용 새로 고침 일정 다시 만들기](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part4.htm)
6. [마이그레이션된 사용자에 대한 사용 권한 및 콘텐츠 액세스 구성](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part5.htm)
7. [Tableau Cloud에 나머지 사용자 추가](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part6.htm)
8. [최종 사용자 마이그레이션 검사 목록](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part7.htm)