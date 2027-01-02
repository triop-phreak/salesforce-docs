---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 10406fb930c7629ce846bec36555c46bf85d7e11d784ebd5b7fb99843e01b9d2
title: 작업 로그
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/activity_log_overview.md
canonical_url: https://help.tableau.com/current/online/ko-kr/activity_log_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d3a3b5431548cb9caac2c61a89138f3854f843bfcc5999feb528e1ac97ca6923
description: Overview of Activity Log tenant and site events used to audit Tableau Cloud activity, with retention details.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 작업 로그

> [!TIP]
> 
> **중요:** 2026년 3월 16일과 3월 31일 사이에 Tableau Cloud의 작업 로그 기능이 Hyperforce로 마이그레이션되었습니다.필요한 정책 업데이트 및 새 폴더 구조에 대한 자세한 내용은 [Hyperforce 마이그레이션 정보](https://help.tableau.com/current/online/ko-kr/activity_log_setup.htm#hyperforce-migration)를 참조하십시오.

Tableau Cloud은 테넌트 및 사이트 작업에 대한 이벤트 로그를 JSON 텍스트 파일 형식으로 기록합니다.보유한 라이선스 버전에 따라 로그에 액세스하는 방법, 로그 업데이트 빈도 및 데이터 보존 기간이 결정됩니다.자세한 내용은 [이벤트 업데이트 빈도 및 데이터 보존](#update-frequency-and-data-retention)을 참조하십시오.

이러한 로그를 통해 다음을 수행할 수 있습니다.

- **이벤트 데이터 보기 및 분석:**Tableau Cloud에 대한 상세 이벤트 데이터에 액세스하여 규정 준수 정보를 수집하고 테넌트와 사이트의 작업을 추적할 수 있습니다.모든 이벤트에는 타임스탬프와 작업자 ID 그리고 관련 있는 경우 영향받는 콘텐츠 ID가 포함됩니다.
- **사용 권한 변경 사항 감사:** 사용자를 그룹에 추가하거나 제거하고, 프로젝트 간에 콘텐츠를 이동하고, 콘텐츠 사용 권한을 명시적으로 변경하는 등의 사용 권한 변경 사항을 추적하고 감사할 수 있습니다.이는 규정 준수를 위한 강력한 통제를 구현하는 데 필수적입니다.
- **관리자 인사이트 보완:** 관리자 인사이트와 관리자 뷰를 통해 제공되는 정보를 강화하여 사이트 작업과 사용량 메트릭을 추적할 수 있습니다.Splunk나 Amazon EventBridge와 같은 모니터링 도구에 작업 로그 데이터를 통합하면 로그 필드를 쿼리하여 사용자가 수행한 마지막 10개 동작, 콘텐츠에서 마지막으로 이벤트를 수행한 사용자, 콘텐츠에서 수행한 마지막 동작과 같은 질문에 답할 수 있습니다.작업 로그 데이터를 Snowflake, Data Bridge, Google BigQuery와 같은 클라우드 데이터 웨어하우스로 가져와서 분석할 수도 있습니다.

Tableau Enterprise 또는 Tableau+ 라이선스가 있는 경우 Tableau Cloud Manager REST API를 통해 엔터티 스냅샷에 액세스할 수도 있습니다.엔터티 스냅샷은 특정 시점의 사이트 콘텐츠, 사용자 및 관계의 전체 상태를 포착하는 별도의 데이터 유형입니다.엔터티 스냅샷은 작업 로그 S3 통합을 통해서는 사용할 수 없습니다.자세한 내용은 [엔터티 스냅샷 사용](https://help.tableau.com/current/online/ko-kr/activity_log_entity_snapshots.htm)을 참조하십시오.

## 작업 로그 이벤트 액세스

작업 로그를 살펴보기 전에 Tableau Cloud의 다양한 이벤트 유형과 이에 액세스하는 방법을 이해하는 것이 중요합니다.

### tenant 이벤트

tenant 이벤트에는 TCM(Tableau Cloud Manager) 내에서 발생하는 변경 내용이 기록됩니다.이 이벤트에는 사이트에서 사용자 사이트 역할 할당, 사이트 역할 용량 제한 변경, 사이트 전체의 라이선스 소비 모니터링 등의 작업이 포함됩니다.Cloud 관리자 역할이 있는 사용자는 TCM REST API라고도 하는 플랫폼 데이터 메서드를 사용하여 tenant 이벤트를 가져올 수 있습니다.더 자세한 내용은 TCM REST API 참조서의 [플랫폼 데이터](https://help.tableau.com/current/api/cloud-manager/ko-kr/docs/platform_data.html)를 참조하십시오.

tenant 이벤트의 전체 목록은 [작업 로그의 tenant 이벤트 유형 참조](https://help.tableau.com/current/online/ko-kr/activity_log_tenant_schema.htm)를 참조하십시오.

### site 이벤트

site 이벤트에는 Tableau 사이트 내에서 발생하는 변경 사항이 기록됩니다.이 이벤트에는 로그인 성공 및 실패, 사용 권한 변경, 콘텐츠와 사용자 상호 작용 등의 작업이 포함됩니다.

두 가지 방법으로 site 이벤트를 가져올 수 있습니다.

- **TCM REST API:** 플랫폼 데이터 메서드를 사용합니다.이 API를 사용하려면 Cloud 관리자여야 합니다.더 자세한 내용은 TCM REST API 참조서의 [플랫폼 데이터](https://help.tableau.com/current/api/cloud-manager/ko-kr/docs/platform_data.html)를 참조하십시오.
- **Amazon S3:** 분석을 위해 로그 데이터를 Amazon S3(Simple Storage Service) 버킷으로 전송하도록 작업 로그를 구성합니다.자세한 내용은 [작업 로그 설정](https://help.tableau.com/current/online/ko-kr/activity_log_setup.htm)을 참조하십시오.

site 이벤트의 전체 목록은 [작업 로그의 site 이벤트 유형 참조](https://help.tableau.com/current/online/ko-kr/activity_log_schema.htm)를 참조하십시오.

## 이벤트 업데이트 빈도 및 데이터 보존

라이선스 버전에 따라 로그 업데이트 빈도 및 데이터 보존 기간의 값이 다릅니다.

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Tableau(기본값)</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Advanced Management, Tableau Enterprise 및 Tableau+</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>액세스 방법</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Cloud Manager REST API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau Cloud Manager REST API</p><p>고객 관리형 Amazon S3 버킷</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>업데이트 빈도</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1일*</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">15분 미만</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>데이터 보존</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">14일</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>365일</p><ul><li><p>TCM REST API 플랫폼 데이터 메서드에 대한 데이터 보존은 2025년 12월 2일부터 시작되었습니다.Tableau 라이선스 버전에서 Enterprise 또는 Tableau+ 라이선스로 업그레이드하는 경우 최대 365일의 기록 데이터에 액세스할 수 있습니다.</p></li><li><p>Amazon S3의 데이터 보존 기간은 버킷의 S3 수명 주기 구성에 따라 결정됩니다.자세한 내용은 AWS 도움말에서 <a href="https://docs.aws.amazon.com/ko_kr/AmazonS3/latest/userguide/how-to-set-lifecycle-configuration-intro.html" target="_blank">버킷에서 S3 수명 주기 구성 설정</a>을 참조하십시오.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"></tr><tr class="TableStyle-Basic-Border-Body-Body1"></tr></tbody></table>

**\*참고:** 로그는 매일 일괄 처리되며 일반적으로 전날 작업에 대한 로그가 자정을 몇 시간 지난 후 도착합니다.가용 시간은 사이트 포드의 현지 표준 시간대를 기준으로 합니다.예를 들어 prod-useast-a에서 호스팅되는 사이트에서는 동부 표준시를 기준으로 로그를 볼 수 있게 됩니다.

## 이 섹션의 다른 문서