---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c79a8936995cbf37f7c3c8753e6cfffaca57975390353d10238eebbae4ebf998
title: "5단계: Slack 및 메트릭 인사이트 요약 설정 및 관리"
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/tableau-next/tableau_next_setup_guide_slack_insights.md
canonical_url: https://help.tableau.com/current/tableau-next/ko-kr/tableau_next_setup_guide_slack_insights.htm
source_site: help.tableau.com
content_type: documentation
content_hash: da775fb17cf34d4f3aaf0a26efb116c08df7118ee93d9fb58b3965d910cfe43f
description: "Step 5 of Tableau Next setup: set up Slack and metric insight summaries."
products:
  - Tableau Next
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 5단계: Slack 및 메트릭 인사이트 요약 설정 및 관리

> [!WARNING]
> 
> 2025년 10월 14일 기준으로 Data Cloud의 브랜드가 Data 360으로 변경되었습니다. 전환하는 과정에서 응용 프로그램 및 설명서에서 Data Cloud를 언급한 내용이 나타날 수도 있습니다. 이름만 새롭게 변경될 뿐, 기능과 내용은 변경되지 않습니다.

**이 단계는 누가 수행합니까?** Tableau Next 관리자, Salesforce 관리자, Slack 관리자 또는 Slack 조직 소유자

**이 단계 정보:** 선택 사항이지만, Slack 및 메트릭 인사이트 요약을 연결하면 사용자는 Slack에서 Tableau Next 메트릭 미리 보기가 있는 링크를 공유할 수 있습니다.

## Tableau Next에 대한 Slack 통합 사용

**이유:** Slack을 통해 대시보드 및 메트릭을 공유할 수 있습니다.

**참고:** Slack을 Salesforce에 연결하려면 Slack 조직 소유자 또는 관리자가 Salesforce 관리자와 협력해야 합니다.

수행하는 방법

1. [Salesforce에 Slack을 연결합니다](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack#connect-slack-to-salesforce).
    
    1. Slack에서: Slack에서 Salesforce 연결 요청
    2. Salesforce에서: Salesforce에서 요청 승인
    3. Slack에서: Slack에서 연결 활성화
2. Tableau Next에서 관리를 클릭한 다음 설정을 클릭합니다.
3. 일반 페이지에서 Slack 및 Tableau Next를 사용한 공동 작업을 사용하도록 설정합니다.

자세히 알아보기: [Tableau Next에 대한 Slack 통합 사용](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm)

## 메트릭 인사이트 요약 사용

**이유:** 메트릭 인사이트 요약은 사용자가 팔로우하는 Tableau Next 메트릭에 대한 인사이트를 제공합니다.

수행하는 방법

1. 메트릭 인사이트 요약을 사용하도록 설정합니다.
    
    1. Tableau Next에서 관리를 클릭한 다음 설정을 클릭합니다.
    2. '일반' 페이지에서 '메트릭 인사이트 요약'을 사용하도록 설정합니다.
2. 'Tableau Next 메트릭 팔로우' 사용자 권한을 할당합니다.
    
    1. '설정'에서 '빠른 찾기' 상자에 '사용자'를 입력하고 사용자를 선택합니다.
    2. 사용자를 선택합니다.
    3. 편집을 클릭합니다.
    4. Tableau Next 메트릭 팔로우 사용자 권한을 사용하도록 설정합니다.
    5. 저장을 클릭합니다.

자세히 알아보기: [메트릭 인사이트 요약 사용](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_metric_insight.htm)

## 수고하셨습니다!

축하합니다! 사용자가 작업 흐름에서 메트릭과 메트릭 요약을 보고 공유할 수 있도록 Tableau Next 및 Slack을 연결했습니다.

_계속해서_ [6단계: Data Cloud에서 데이터 연결, 변환 및 조화](https://help.tableau.com/current/tableau-next/ko-kr/tableau_next_setup_guide_data_cloud.htm) 진행

## 리소스

- [메트릭 인사이트 요약 사용](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_metric_insight.htm)
- [Tableau Next에 대한 Slack 통합 사용](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm)
- [Salesforce에 Slack 연결](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack#connect-slack-to-salesforce)