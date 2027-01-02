---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a0108c6d0d36573183ebb5abb4b0877ab51fcc8bf0af5cc9bdfc292085fa6957
title: 업로드 시간 줄이기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/perf_reduce_upload_times.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/perf_reduce_upload_times.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0f1ded89e84684339793a64056201d061109b7e4176bbc469f8adf32658cef9d
description: Reduce upload times when publishing workbooks to Tableau Server.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 업로드 시간 줄이기

통합 문서를 만들고 성능 기록을 분석하여 통합 문서의 속도가 최적화되었는지 확인했습니다. 이제 통합 문서를 Tableau Server에 게시할 준비가 되었습니다. Tableau Server 업로드 시간을 줄이는 것이 항상 가능한 것은 아니지만 다음과 같은 몇 가지 사항을 고려해 보십시오.

### 패키지 통합 문서 게시 지양

통합 문서(.twb 파일)와 데이터 원본을 함께 패키지 통합 문서(.twbx 파일)로 게시하는 것보다 별도로 게시하는 것이 가장 좋습니다. 이렇게 해도 통합 문서 및 데이터 원본을 처음 업로드할 때 속도가 이러한 항목을 함께 게시할 때보다 더 빠르지 않지만 통합 문서를 다시 게시할 때는 속도가 더 빠르며(데이터 원본을 다시 게시할 필요가 없는 경우) 새 통합 문서를 만들 때 사용할 수 있도록 데이터 원본이 온라인으로 제공됩니다. 추출인 데이터 원본의 경우 자동 새로 고침을 예약할 수도 있습니다.

### 추출을 보다 작게 만들기

Tableau 추출의 경우 추출을 보다 작게 만들어 업로드 속도를 높일 수 있습니다. 추출을 만들 때 다음을 고려하십시오.

- 추출에서 사용하지 않는 필드 제거
- 샘플링 및 필터링을 사용하여 추출을 보다 작게 만들기
- 표시된 차원에 대한 데이터 집계

### 참고 항목

[데이터 추출](https://help.tableau.com/current/pro/desktop/ko-kr/extracting_data.htm)

[데이터 원본 게시](https://help.tableau.com/current/pro/desktop/ko-kr/publish_datasources.htm)