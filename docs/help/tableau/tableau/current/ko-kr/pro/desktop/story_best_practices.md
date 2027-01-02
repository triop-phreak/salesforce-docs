---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 91530fede62eb59caef6501a2567a43e214995c41175141f5f52cd44316a0ba4
title: 좋은 스토리를 만드는 최상의 방법
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/story_best_practices.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/story_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 715416315585b1cc027ae9c157668e6bd78c7f24c08eebfd89d989f31bf4b816
description: Best practices for telling great data stories in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 좋은 스토리를 만드는 최상의 방법

좋은 데이터 스토리는 데이터와 사실을 생생하게 전달합니다. 이 문서에는 Tableau의 스토리포인트 기능을 가장 적절하게 사용하는 것과 관련된 팁이 나와 있습니다.

## 스토리의 목표

스토리 작성을 시작하기 전에 스토리의 목표와 Viewer(뷰어)에게 전달할 내용을 생각하는 시간을 가져보십시오. 행동을 요구할지, 단순히 설명할지, 사례를 소개할지에 따라 다른 스토리를 작성해야 합니다.

사례를 소개하는 경우 데이터 요소를 먼저 설명하고 결론을 알려줄지, 결론은 먼저 말한 후에 뒷받침하는 데이터 요소를 보여줄지를 결정합니다. 후자의 접근 방식은 시간이 없는 대상에게 적절합니다.

마지막으로 종이나 화이트보드에 스토리의 개요를 작성하여 순서에 문제가 있는지 빠르게 확인해 보십시오.

## 7가지 유형의 데이터 스토리

스토리 기능을 사용할 때는 스토리포인트의 순서를 작성하게 됩니다. 각 스토리포인트에는 뷰, 대시보드 또는 텍스트가 포함될 수 있습니다. 예를 들어 스토리 내내 동일한 뷰를 보여주면서 텍스트 주석과 다양한 필터를 다양한 스토리포인트에 적용하여 설명을 보충할 수 있습니다.

다음 표에는 7가지 데이터 스토리 접근 방식에 대한 설명과 각 접근 방식에 대한 예제가 나열되어 있습니다. 각 데이터 스토리 유형은 Tableau Public의 [데이터 스토리 예제 통합 문서](http://public.tableau.com/profile/ben.jones#!/vizhome/WorldPopulationDay/1_ChangeOverTime?:embed=y&amp;:display_count=yes)에도 설명되어 있습니다. 단일 스토리에 여러 접근 방식을 사용할 수도 있습니다. [예제 - 추세를 살펴보는 스토리](https://help.tableau.com/current/pro/desktop/ko-kr/story_example.htm)를 참조하십시오.

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>데이터 스토리 유형</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>설명</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/ko-kr/Img/story_best_practices_changeovertime.png" alt="시간이 지남에 따라 변화하는 데이터 스토리 유형입니다."></p><p style="text-align: center;">시간대별 변화</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>기능: </b> 시간순으로 추세를 설명합니다.</p><p><b>설명의 시작점:</b> 발생 원인 또는 계속되는 이유, 방지 방법 방지 방법</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/ko-kr/Img/story_best_practices_drilldown.png" alt="드릴다운 데이터 스토리 유형입니다."></p><p style="text-align: center;">드릴다운</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>기능:</b> 대상이 특정 범주의 상황을 보다 쉽게 이해할 수 있도록 컨텍스트를 설정합니다.</p><p><b>설명의 시작점:</b> 이 인물, 장소 또는 사물이 다른 이유, 이 인물, 장소 또는 사물의 성과 또는 성능 비교</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/ko-kr/Img/story_best_practices_zoomout.png" alt="축소 데이터 스토리 유형입니다."></p><p style="text-align: center;">축소</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>기능:</b> 대상의 관심사를 더 큰 영역으로 확장하면서 그 관계를 설명합니다.</p><p><b>설명의 시작점</b>: 미시적 관심사와 거시적 결과와의 관계 비교, 한 영역이 거시적 결과에 미치는 영향</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/ko-kr/Img/story_best_practices_contrast.png" alt="두 주제 간의 대조를 보여주는 데이터 스토리입니다."></p><p style="text-align: center;">대조</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>기능:</b> 둘 이상의 주제가 어떻게 다른지 보여줍니다.</p><p><b>설명의 시작점:</b> 이 항목이 다른 이유, A의 성능을 B와 동일한 수준으로 만드는 방법, 
 노력을 기울여야 할 영역과 성능이 양호한 영역</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/ko-kr/Img/story_best_practices_intersections.png" alt="교차 데이터 스토리 유형입니다."></p><p style="text-align: center;">교차</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>기능:</b> 한 범주가 다른 범주를 능가할 때 발생하는 중요한 변화를 하이라이트합니다.</p><p><b>설명의 시작점:</b> 이러한 변화의 요인, 좋은 변화와 나쁜 변화,  이러한 변화가 계획의 다른 측면에 미치는 영향</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/ko-kr/Img/story_best_practices_factors.png" alt="요인 데이터 스토리 유형입니다."></p><p style="text-align: center;">요소</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>기능:</b> 주제를 유형 또는 범주로 분류하여 설명합니다.</p><p><b>설명의 시작점</b>: 노력을 더 기울여야 할 특정 범주, 이러한 항목이 주요 메트릭에 미치는 영향</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/ko-kr/Img/story_best_practices_outliers.png" alt="이상값 데이터 스토리 유형입니다."></p><p style="text-align: center;">이상값</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><b>기능:</b> 비정상적이거나 너무 많은 차이가 있는 항목을 보여줍니다.</p><p><b>설명의 시작점:</b> 이 항목이 다른 이유</p></td></tr></tbody></table>

## 간결함

흔히 실수는 하나의 스토리에 너무 많은 뷰와 대시보드를 담으려는 데서 비롯됩니다. 이렇게 하면 Viewer(뷰어)가 봐야 할 스토리포인트가 너무 많아집니다.

각 스토리포인트를 명확하게 표현하는 것도 중요합니다. 스토리를 보지 않은 다른 사람의 관점에서 스토리를 본다고 생각해 보십시오. 모든 요소는 목적에 부합해야 합니다. 캡션, 제목, 범례 또는 격자선이 꼭 필요한 것은 아닙니다. 과감하게 지우십시오.

<table class="table--plain"><tbody><tr><th style="text-align: center;">이전</th><th style="text-align: center;">이후</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/ko-kr/Img/story_best_practices_declutter_before.png" alt="복잡한 데이터 스토리입니다."></td><td><img src="https://help.tableau.com/current/pro/desktop/ko-kr/Img/story_best_practices_declutter_after.png" alt="정리된 데이터 스토리입니다."></td></tr></tbody></table>

## 대시보드에서 '다음에 맞춤' 사용

대시보드는 Tableau 스토리의 일반적인 재료입니다. 스토리에 포함할 대시보드에 대시보드 패널의 크기 아래에 있는 다음에 맞춤 옵션을 사용할 수 있습니다. 이 옵션을 사용하면 만들고 있는 스토리에 적합한 크기로 대시보드 크기가 변경됩니다.

![대시보드를 표시하는 데 필요한 고정된 크기를 나열하는 드롭다운 메뉴입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/story_fit_to_story.png)

## 빠른 로드 시간을 위한 계획

아무리 훌륭한 스토리라도 게시 후 로드 시간이 너무 길면 소용이 없습니다. 사람들은 기다리는 것을 싫어합니다.

로드 시간이 느려지는 흔한 원인 중 하나는 필터링입니다. 필터는 분석되는 데이터의 양을 제한하는 데 효과적이지만 동시에 쿼리 성능에도 영향을 미칩니다. 예를 들어 제외 필터는 이 항목만 유지 필터보다 느려지는 경향이 있습니다. 제외 필터의 경우 유지할 항목만 로드하는 것이 아니라 차원에 대한 모든 데이터를 로드하기 때문입니다. [Tableau 작업 순서](https://help.tableau.com/current/pro/desktop/ko-kr/order_of_operations.htm)를 이해하는 것도 로드 시간을 줄이는 데 도움이 됩니다.

작성자가 결정해야 할 가장 중요한 성능 관련 사항 중 몇몇은 첫 번째 뷰 또는 스토리를 만들기 전의 데이터 준비 단계에서 시작됩니다. 잠시 시간을 내어 작업하는 데이터를 자세히 살펴보시기 바랍니다. Tableau Desktop 온라인 도움말의 [데이터베이스 수준에서 데이터 파악](https://help.tableau.com/current/pro/desktop/ko-kr/perf_data.htm) 및 [데이터 테스트 및 추출 사용](https://help.tableau.com/current/pro/desktop/ko-kr/perf_extracts.htm)에서 데이터 작업과 관련된 고려 사항 및 효과적인 작업 방법에 대한 팁을 확인하십시오.