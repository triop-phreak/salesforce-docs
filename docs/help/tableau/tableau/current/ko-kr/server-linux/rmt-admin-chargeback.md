---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bc2e22ab08523e1a78663f70f4e01dc4143d67464f209c7585b9f4eec6afe19c
title: 차지백 보고서
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/rmt-admin-chargeback.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/rmt-admin-chargeback.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3eb6e00bfe63164612e3e82a04cded517502a342d8b92bcf311c73a2aa7f0c4e
description: Use chargeback reports to show Tableau usage per project or site in RMT.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 차지백 보고서

차지백 보고서는 개별 프로젝트 또는 사이트의 사용량을 보여주며 _Admin_(관리) 메뉴를 통해 허용되는 사용자에게 제공됩니다. 이 보고서는 생성된 추출을 사용하여 Tableau 통합 문서로 생성됩니다. 따라서 사용자는 필요에 따라 보고서를 수정하거나 추출을 재사용할 수 있습니다.

_Chargeback Overview_(차지백 개요) 워크시트는 사이트 및/또는 프로젝트를 기반으로 다양한 메트릭의 분석을 보여 줍니다.

![개요](/tableau/current/ko-kr/server-linux/ko-kr/Img/rmt-rpts-chgback_overview.png)

개요

총 비용 필드를 사용하고 각 메트릭의 비용 가중치를 조정하여 달러 금액을 사용자 지정할 수 있습니다.

프로젝트 또는 사이트를 클릭하면 해당 프로젝트/사이트에 대한 사용자 지정된 송장 형식의 세부 정보 보고서로 이동합니다.

![세부 정보](/tableau/current/ko-kr/server-linux/ko-kr/Img/rmt-rpts-chgback_detail.png)

세부 정보

## 보안

사용자 액세스는 _Generate Chargeback Reports_(차지백 보고서 생성) 서버 역할을 통해 제어됩니다.

## 데이터 생성

차지백 보고서의 데이터는 매일 집계되며 다음과 같은 메트릭이 데이터 집합에 포함됩니다.

| 메트릭 | 설명 |
| --- | --- |
| Extract File Usage(추출 파일 사용량) | 매일 한 번 수집되는 추출 파일의 크기(킬로바이트)입니다. 기본 보고서에서 이 메트릭은 프로젝트/사이트 간의 비율/비교를 위해 전체 시간의 총계로 계산됩니다. |
| Extract Query Duration(추출 쿼리 기간) | 추출 파일에 대해 실행되는 쿼리의 일별 총 실행 시간을 나타내는 시간(밀리초)입니다. |
| Extract Refresh Task Duration(추출 새로 고침 작업 기간) | 추출 새로 고침 백그라운드 작업의 일별 총 실행 시간을 나타내는 시간(밀리초)입니다. |
| Query Duration(쿼리 기간) | 쿼리의 일별 총 실행 시간을 나타내는 시간(밀리초)입니다. 추출 및 비추출 쿼리가 모두 포함됩니다. |
| View Request Duration(뷰 요청 기간) | 뷰 렌더링 요청의 일별 총 실행 시간을 나타내는 시간(밀리초)입니다. 뷰 렌더링을 차단한 모든 데이터 쿼리의 기간이 포함됩니다. |

### 이 작업을 수행할 수 있는 사용자

Resource Monitoring Tool 관리자 또는 **서버/환경 관리** 역할이 있는 Resource Monitoring Tool 사용자