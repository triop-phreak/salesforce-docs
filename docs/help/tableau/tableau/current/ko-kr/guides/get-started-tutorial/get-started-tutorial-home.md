---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aaf16252076cf8580c71d108f040be566f9962284d467e42ce48d1323aff80fc
title: "자습서: Tableau Desktop 시작하기"
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/guides/get-started-tutorial/get-started-tutorial-home.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/ko-kr/get-started-tutorial-home.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a32ec100ba320c2d2002a3c2401d45bc2c4bb32725da0293c5abff5d1ff601af
description: Overview of the Get Started with Tableau Desktop tutorial and its story.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 자습서: Tableau Desktop 시작하기

##### 데이터에 연결하고, 데이터 비주얼리제이션을 만들고, 결과를 프레젠테이션하고, 다른 사용자와 심층 정보를 공유하는 방법을 학습합니다.

이 자습서는 Tableau Desktop의 특징과 기능을 안내합니다. 이 자습서를 진행하는 동안 Tableau 통합 문서에 여러 비주얼리제이션을 만들 것입니다. 수행할 단계와 작업할 통합 문서는 대형 소매 체인의 본사에서 근무하는 직원에 대한 스토리에 기반합니다. 이 스토리는 영업 및 영업 실적에 대한 질문을 하고 답을 찾아가는 단계를 통해 전개됩니다.

Tableau Desktop에서 데이터에 연결하고, 일부 유용한 뷰를 작성, 프레젠테이션 및 공유하고, 주요 기능을 적용하는 방법을 배웁니다. 단계를 완료하는 데는 1~3시간이 소요될 수 있습니다.

## 스토리 소개...

여러분은 대형 소매 체인의 직원입니다. 방금 분기별 매출 보고서를 받은 여러분의 상관은 어떤 제품의 경우 다른 제품보다 매출이 우수하고, 일부 영역의 매출이 예상보다 저조하다는 것을 알게 되었습니다. 상관은 수익에 관심을 둡니다. 여러분이 할 일은 전체 매출과 수익성을 살펴보고 이러한 수치의 원인이 된 항목을 찾는 것입니다.

또한 상관은 개선이 필요한 영역을 식별하고 결과를 프레젠테이션을 통해 팀에 알려 줄 것을 요청했습니다. 팀은 여러분이 조사한 결과를 탐색하고 회사의 제품 라인에 대한 매출 및 수익성을 개선하는 조치를 취할 수 있습니다.

여러분은 Tableau Desktop을 사용하여 제품 데이터에 대한 단순한 뷰를 작성하고, 지역별 매출 및 수익성을 매핑하고, 결과에 대한 대시보드를 작성한 다음 프레젠테이션 스토리를 만들 것입니다. 그 다음에는 원거리에 있는 팀이 볼 수 있도록 결과를 웹에 공유할 것입니다.

**자세한 내용** 섹션을 확장하면 배경과 예제를 볼 수 있습니다. 한 번 해보십시오.

자세히 알아보기: 데이터에 연결

처음에는 샘플 – 슈퍼스토어 데이터 원본을 사용하여 단계를 수행합니다. 자습서에서 해당 방법을 볼 수 있습니다. Tableau Desktop의 핵심 기능에 익숙해진 후에는 고유한 데이터로 이 단계를 수행해 보십시오.

슈퍼스토어 데이터 집합을 다운로드해야 하는 경우 [Tableau Public 샘플 데이터](https://public.tableau.com/ko-kr/app/learn/sample-data) 페이지에서 액세스할 수 있습니다.

<table class="table-list"><thead><tr><th><h2 is="heading-item" :level="2" id="단계">단계</h2></th><th></th></tr></thead><tbody><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/ko-kr/get-started-tutorial-connect.htm" class="xref">1단계: 데이터에 연결</a></h5><div class="mobile-hide">시작 페이지의 모든 항목과 데이터 연결 방법을 학습합니다.</div></td><td class="table-list__link"><p><a href="https://help.tableau.com/current/guides/get-started-tutorial/ko-kr/get-started-tutorial-connect.htm" class="link">단계로 이동</a></p></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/ko-kr/get-started-tutorial-drag.htm" class="xref">2단계: 끌어놓기 방식으로 살펴보기</a></h5><div class="mobile-hide">Tableau 작업 영역을 익히고, Tableau 언어를 학습하고, 데이터 검토를 시작합니다.</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/ko-kr/get-started-tutorial-drag.htm" class="link">단계로 이동</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/ko-kr/get-started-tutorial-focus.htm" class="xref">3단계: 결과를 집중적으로 보기</a></h5><div class="mobile-hide">상세한 질문을 하고 추가 도구를 사용하여 뷰를 구체화하고 데이터에 대한 심층 정보를 얻습니다.</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/ko-kr/get-started-tutorial-focus.htm" class="link">단계로 이동</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/ko-kr/get-started-tutorial-explore.htm" class="xref">4단계: 데이터를 지리적으로 탐색</a></h5><div class="mobile-hide">데이터를 맵에 그려 추세를 파악하는 방법을 학습합니다.</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/ko-kr/get-started-tutorial-explore.htm" class="link">단계로 이동</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/ko-kr/get-started-tutorial-drilldown.htm" class="xref">5단계: 세부 정보로 드릴다운</a></h5><div class="mobile-hide">데이터의 세부 정보로 드릴다운하고 상위 필터를 생성하는 방법을 학습합니다.</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/ko-kr/get-started-tutorial-drilldown.htm" class="link">단계로 이동</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/ko-kr/get-started-tutorial-build.htm" class="xref">6단계: 심층 정보를 표시하는 대시보드 작성</a></h5><div class="mobile-hide">대시보드를 작성하고 형식을 지정하여 이전에 만든 비주얼리제이션을 표시하는 방법을 학습합니다.</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/ko-kr/get-started-tutorial-build.htm" class="link">단계로 이동</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/ko-kr/get-started-tutorial-story.htm" class="xref">7단계: 프레젠테이션 스토리 작성</a></h5><div class="mobile-hide">결과를 프레젠테이션할 스토리를 작성하고 형식을 지정하는 방법을 학습합니다.</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/ko-kr/get-started-tutorial-story.htm" class="link">단계로 이동</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/ko-kr/get-started-tutorial-share.htm" class="xref">8단계: 결과 공유</a></h5><div class="mobile-hide">Tableau Server 또는 Tableau Cloud에서 결과를 조직과 공유하거나 Tableau Public에서 전 세계와 공유합니다.</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/ko-kr/get-started-tutorial-share.htm" class="link">단계로 이동</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/ko-kr/get-started-tutorial-next.htm" class="xref">학습 라이브러리</a></h5><div class="mobile-hide">이제 위의 추가 리소스를 통해 데이터에 수행할 수 있는 더 많은 기능을 학습해 보십시오.</div></td><td class="table-list__link"><p><a href="https://help.tableau.com/current/guides/get-started-tutorial/ko-kr/get-started-tutorial-next.htm" class="link">라이브러리로 이동</a></p></td></tr></tbody></table>