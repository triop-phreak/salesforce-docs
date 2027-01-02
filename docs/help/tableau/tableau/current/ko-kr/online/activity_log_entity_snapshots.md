---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 85906404a311dfb3d6489f638ba466e661973a4dedb3e51474689cf90e6af9c0
title: 엔터티 스냅샷 사용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/activity_log_entity_snapshots.md
canonical_url: https://help.tableau.com/current/online/ko-kr/activity_log_entity_snapshots.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 02f0bd49a398b9e1dfc7f42a44a245bdca8fc6eb1d6dfb84257c66d7b421a101
description: 엔터티 스냅샷은 Cloud 관리자에게 사이트를 구성하는 콘텐츠, 사용자 및 관계에 대한 표 형식 레코드를 제공합니다
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 엔터티 스냅샷 사용

엔터티 스냅샷은 Cloud 관리자에게 사이트를 구성하는 콘텐츠, 사용자 및 관계에 대한 표 형식 레코드를 제공합니다. 표준 이벤트 로그는 특정 시점에 발생한 내용을 기록하는 반면, 엔티티 스냅샷은 해당 시점에 존재했던 모든 것의 전체 상태를 포착합니다. 엔터티 스냅샷은 TCM(Tableau Cloud Manager) REST API를 통해서만 사용할 수 있으며, 작업 로그 S3 통합을 통해서는 사용할 수 없습니다.

엔터티 스냅샷을 사용하면 배포를 모니터링 및 최적화하고, 콘텐츠 관리를 자동화하고, 사이트가 보안 및 규정 준수 요구 사항을 충족하는지 확인할 수 있습니다.

## 시작하기 전에

- Tableau Enterprise 또는 Tableau+ 라이선스가 있어야 합니다.
- TCM의 Cloud 관리자 역할을 보유하고 있어야 합니다.
- TCM REST API 세션을 인증하려면 PAT(개인용 액세스 토큰) 또는 UAT(통합 액세스 토큰)를 구성해야 합니다.

## 엔터티 스냅샷과 이벤트 로그 비교

엔터티 스냅샷과 이벤트 로그는 모두 유용한 관리 도구이지만 서로 다른 용도로 사용됩니다. 어떤 데이터 유형이 사용 사례에 적합한지 판단하려면 다음을 고려하십시오.

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">엔터티 스냅샷</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">이벤트 로그</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>용도</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">특정 시점의 사이트 콘텐츠, 사용자 및 관계의 전체 상태를 포착합니다.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">테넌트와 사이트 전체에서 발생하는 동작과 작업을 포착합니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>업데이트 빈도</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">60분마다</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau(기본값): 1일</p><p>Advanced Management, Tableau Enterprise 및 Tableau+: 15분 미만</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>데이터 보존</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">14일</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau(기본값): 14일</p><p>Advanced Management, Tableau Enterprise 및 Tableau+: 최대 365일</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>형식</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Parquet 파일로 제공되는 표 형식 데이터 집합</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">JSON 텍스트 파일로 제공되는 반정형 이벤트 레코드</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><b>액세스</b></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Tableau Cloud Manager REST API</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Tableau Cloud Manager REST API 또는 Amazon S3</td></tr></tbody></table>

## 엔터티 스냅샷 검색

엔터티 스냅샷을 검색하려면 Tableau Cloud Manager REST API의 `List entity snapshots for site` 및 `Get entity snapshots for site` 플랫폼 데이터 메서드를 사용하면 됩니다. 자세한 내용은 [플랫폼 데이터](https://help.tableau.com/current/api/cloud-manager/ko-kr/docs/platform_data.html)를 참조하십시오.

검색 프로세스는 다음 단계로 구성됩니다.

1. PAT 또는 UAT를 사용하여 세션을 인증합니다.
2. 사이트 LUID(로컬 고유 식별자)를 식별합니다.
3. 스냅샷 파일의 다운로드 URL을 생성합니다.

## 스냅샷 스키마 이해

각 스냅샷 다운로드에는 테이블 집합이 포함되어 있으며, 각 테이블은 사이트의 특정 엔터티 유형(예: 통합 문서, 사용자 또는 프로젝트)을 나타냅니다. 각 테이블에서 사용할 수 있는 특성을 이해하려면 통합 또는 대시보드를 작성하기 전에 스키마 정의를 검토하십시오. 엔터티 스냅샷 테이블의 전체 목록은 [엔터티 스냅샷 참조](https://help.tableau.com/current/online/ko-kr/activity_log_entity_snapshots_reference.htm)를 참조하십시오.

## 스냅샷 데이터 통합

스냅샷 파일을 다운로드한 후 다음 단계를 완료하여 데이터를 저장하고 워크플로우에 통합하십시오. GitHub에서 사용할 수 있는 오픈 소스 도구인 [Tableau Cloud 플랫폼 데이터 로더](https://github.com/tableau/tabcloud_platform_data_loader)를 사용하여 이 프로세스를 자동화할 수도 있습니다.

1. **중앙 집중식 저장소로 복사**: Amazon S3, Azure 또는 Google Cloud Storage와 같은 클라우드 리포지토리에 파일을 업로드합니다. 원하는 경우 로컬 파일 저장소를 사용할 수도 있습니다.
2. **데이터 웨어하우스로 가져오기**: Snowflake, Amazon Redshift 또는 Google BigQuery와 같은 데이터 웨어하우스로 데이터를 가져옵니다.
3. **모니터링 대시보드 만들기**: 기록된 스냅샷 데이터와 Tableau 또는 기타 분석 도구의 작업 로그 이벤트를 결합하여 규정 준수 및 사이트 성능 대시보드를 구축할 수 있습니다. 이러한 대시보드는 행 수준 보안을 통해 관리자가 아닌 사용자와도 공유할 수 있습니다.

엔터티 스냅샷의 새로 고침은 60분마다 수행되며 14일간 보존됩니다. 작업 로그 이벤트의 업데이트 빈도 및 데이터 보존 기간에 대한 자세한 내용은 [이벤트 업데이트 빈도 및 데이터 보존](https://help.tableau.com/current/online/ko-kr/activity_log_overview.htm#update-frequency-and-data-retention)을 참조하십시오.