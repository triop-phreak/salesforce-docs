---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc728284c02b2c1cba57fdc138e66975379f68d33475aa30b478bb49a86fe786
title: 데이터 설명을 통해 더 빠르게 통찰력 확보
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/explain_data.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/explain_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3c685645ec44f167e9e96e6f32788b5d1c377e17bd4233abbe68c75c3b49b5fc
description: Use Explain Data to inspect marks and uncover outliers and correlations in a viz.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터 설명을 통해 더 빠르게 통찰력 확보

데이터 가이드에서 데이터 설명을 사용하면 데이터를 탐색할 때 비주얼리제이션의 마크를 검사하고 식별하고 자세히 살펴보는 데 도움이 됩니다. 데이터 설명을 사용하면 대시보드, 시트 또는 선택한 마크를 분석하여 기초 데이터에서 가능한 이상값과 상관 관계를 확인할 수 있습니다. 데이터 설명은 통계 모델을 구축하고 현재 뷰에서 사용되지 않는 데이터 원본의 잠재적인 관련 데이터를 포함하여 비주얼리제이션의 개별 마크에 대해 가능한 설명을 제안합니다.

데이터 설명 실행 및 설명 탐색에 대한 자세한 내용은 [데이터 설명 시작](https://help.tableau.com/current/public/desktop/ko-kr/explain_data_basics.htm)을 참조하십시오.

**참고**: 이 항목에서는 Tableau 2021.2 이상 버전에서 데이터 설명이 작동하는 방법에 대해 설명합니다. 이전 버전의 Tableau가 있는 경우 [버전 2021.1의 데이터 설명 도움말](https://help.tableau.com/v2021.1/pro/desktop/ko-kr/explain_data.htm "Tableau 버전 2021.1에서 이 도움말 항목의 이전 버전으로 연결되는 링크")에서 해당 항목을 읽어 보십시오.

다양한 뷰를 작성할 때 데이터를 보다 깊게 탐색하고 더 나은 질문에 답할 수 있도록 데이터 설명을 새로운 출발점으로 사용하십시오. 자세한 내용은 [데이터 설명을 통해 분석 효과를 높이는 방법](#How)을 참조하십시오. 데이터 원본을 데이터 설명과 함께 사용할 때 더 흥미롭게 만드는 특성에 대한 자세한 내용은 [데이터 설명 사용을 위한 요구 사항 및 고려 사항](https://help.tableau.com/current/public/desktop/ko-kr/explain_data_requirements.htm)을 참조하십시오.

## 데이터 설명에 액세스

데이터 설명은 사이트 수준으로 기본적으로 사용하도록 설정됩니다. 서버 관리자(Tableau Server)와 사이트 관리자(Tableau Cloud)는 사이트에 대한 데이터 설명의 사용 여부를 제어할 수 있습니다. 자세한 내용은 [사이트에 대한 데이터 설명 사용 또는 사용 안 함](https://help.tableau.com/current/public/desktop/ko-kr/explain_data_enable.htm)을 참조하십시오.

통합 문서를 편집할 수 있고 통합 문서에 대한 데이터 설명 실행 사용 권한 기능이 있는 작성자는 편집 모드에서 데이터 설명을 실행할 수 있습니다. 데이터 설명 실행 기능을 가진 모든 사용자는 Tableau Cloud 및 Tableau Server의 보기 모드에서 데이터 설명을 실행할 수 있습니다.

사이트 관리자가 허용한 경우 보기 모드에서 이메일 또는 Slack을 통해 다른 Tableau Cloud 및 Tableau Server 사용자와 설명을 공유할 수 있습니다. 자세한 내용은 [사용자가 이메일 및 Slack을 통해 설명을 공유할 수 있도록 Tableau 구성](https://help.tableau.com/current/public/desktop/ko-kr/explain_data_control_access.htm#ConfigureSlackEmail)을 참조하십시오.

작성자는 데이터 설명 설정을 사용하여 데이터 가이드 패널에 표시되는 설명 유형을 제어할 수 있습니다.

데이터, 설명 유형 및 필드에 대한 액세스를 제어하는 방법에 대한 자세한 내용은 [데이터 설명에 대한 액세스 제어](https://help.tableau.com/current/public/desktop/ko-kr/explain_data_control_access.htm)를 참조하십시오.

## 데이터 설명을 통해 분석 효과를 높이는 방법

데이터 설명은 데이터의 관계를 드러내고 설명하는 도구입니다. 하지만 관계를 발생시키는 원인과 데이터를 해석하는 방법은 알려주지 않습니다. **사용자는 데이터의 전문가입니다.** 사용자 전문 분야 지식과 직관은 다양한 뷰를 사용하여 보다 자세하게 탐색할 흥미로운 특성을 결정할 때 핵심적인 역할을 합니다. 관련 정보는 [데이터 설명 작동 방식](https://help.tableau.com/current/public/desktop/ko-kr/explain_data_explained.htm) 및 [데이터 설명 사용을 위한 요구 사항 및 고려 사항](https://help.tableau.com/current/public/desktop/ko-kr/explain_data_requirements.htm)을 참조하십시오.

데이터 설명 작동 방식과 데이터 설명을 사용하여 분석을 보완하는 방법에 대한 자세한 내용은 다음 Tableau Conference 프레젠테이션을 참조하십시오.

- [분석가와 통계 전문가: 데이터 설명 실무(1시간)(영문)](https://www.tableau.com/ko-kr/events/tc/2019/analyst-statistician-explain-data-practice)
- [데이터 설명 활용(45분)(영문)](https://www.tableau.com/ko-kr/events/tc/2019/leveraging-explain-data)

## 이 섹션의 다른 문서