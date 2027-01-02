---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d8e9b60fb22bd23777967c06e1a0e30c01b5626715c9c1dc553095493ea05564
title: 리소스 관리
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/blueprint/bp_resource_management.md
canonical_url: https://help.tableau.com/current/blueprint/ko-kr/bp_resource_management.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 27645fd55ab834c5bf29c4717f4a75e87eb6c2114a335585b87c3a4a45f3424a
description: Blueprint guidance on resource management through stale content, size, and load-time audits.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 리소스 관리

> [!TIP]
> 
> 이 콘텐츠는 조직이 데이터를 사용하여 영향력을 높이는 방법을 분석 및 개선하는 데 도움을 주는 성숙도 프레임워크인 Tableau Blueprint의 일부입니다. 여정을 시작하려면 [평가](https://www.tableau.com/ko-kr/learn/webinars/tableaus-blueprint-self-assessment)를 수행하십시오.

참고: 이 항목의 내용은 Tableau Server에만 적용됩니다.

사이트 관리자는 [Tableau 사용자 참여 및 채택 측정](https://help.tableau.com/current/blueprint/ko-kr/bp_measure_user_engagement.htm)에 설명된 대로 사이트에서 최신 관련 콘텐츠를 유지 관리해야 하며, 서버 관리자는 [Tableau 모니터링](https://help.tableau.com/current/blueprint/ko-kr/bp_monitoring.htm)에 설명된 대로 전체 서버 및 서버 리소스의 사용 방식을 감독해야 합니다. 표준을 정의한 후 문서화하여 [Tableau 활성화 인트라넷](https://help.tableau.com/current/blueprint/ko-kr/bp_enablement_intranet.htm)에 게시해야 합니다. 자세한 내용은 [Tableau 커뮤니케이션](https://help.tableau.com/current/blueprint/ko-kr/bp_communications.htm)에 설명되어 있습니다. 시스템 성능은 모두의 책임이라는 점을 기억하십시오.

## 오래된 콘텐츠 감사

예약된 새로 고침을 사용하여 콘텐츠를 게시했지만 보는 사용자가 없으면, Tableau Server에서 시스템 리소스만 소비되고 사용자가 더 중요한 콘텐츠를 찾기가 어려워질 수 있습니다. 사용되지 않는 콘텐츠도 Tableau Server에 백업 및 복원 시간을 늘립니다. 오래된 콘텐츠를 매년 2~4회 제거해야 합니다. 자세한 내용은 [오래된 콘텐츠](https://help.tableau.com/current/server/ko-kr/adminview-stale-content.htm)를 참조하십시오.

## 크기 감사

통합 문서 및 데이터 원본 크기에 대한 정책을 설정하여 콘텐츠를 모니터링합니다. 공간 사용량 통계 뷰에 [데이터 기반 알림](https://help.tableau.com/current/pro/desktop/ko-kr/data_alerts.htm)을 설정하여 추출된 데이터 원본과 함께 다운로드 및 게시한 기본 버전의 관리자 뷰 통합 문서를 사용하여 어떤 통합 문서와 데이터 원본이 예상 크기 제한을 초과하는지 식별하십시오. 예를 들어, 추출 크기가 1GB 미만일 것을 표준으로 설정한다면 이보다 큰 추출에 대해 알림이 생성됩니다.

## 로드 시간 감사

통합 문서 로드 시간에 대한 정책을 설정하여 콘텐츠를 모니터링합니다. 추출된 데이터 원본과 함께 다운로드 및 게시한 기본 버전의 관리자 뷰 통합 문서를 사용하여 긴 뷰 로드 시간에 대한 [데이터 기반 알림](https://help.tableau.com/current/pro/desktop/ko-kr/data_alerts.htm)을 설정하십시오. 로드 시간이 긴 통합 문서의 경우, [Tableau Desktop](https://help.tableau.com/current/pro/desktop/ko-kr/perf_record_create_desktop.htm) 또는 [Tableau Server](https://help.tableau.com/current/server/ko-kr/perf_record_create_server.htm)의 성능 레코더를 사용하여 이벤트 및 시간에 대해 자세히 알아보십시오.