---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8df8af120ffc4fdd17b7dcffb292cbb4a126d444e12bfbf211b6dafb658a0aae
title: 대시보드 기반 사용자 지정 포털
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/portal_dashboard.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/portal_dashboard.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 04b86af848c41b7a62bca4dbe57bd5c3a0ad72388af79e5ffc01f756653c0ad1
description: Build a dashboard-based custom portal to create a branded content experience.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 대시보드 기반 사용자 지정 포털

**참고:** 이 개요는 Tableau Visionary인 Mark Jackson의 작업을 바탕으로 작성되었습니다. 프로세스에 대한 자세한 내용은 [Mark의 블로그](http://ugamarkj.blogspot.sg/2013/12/customizing-tableau-server-experience.html)를 참조하십시오.

[표준 Tableau Cloud 또는 Tableau Server 인터페이스](https://help.tableau.com/current/pro/desktop/ko-kr/navigating.htm)는 대부분의 조직에서 효과적으로 작동합니다. 그러나 API 개발자 기술이 없는 상태에서 회사 브랜드의 환경을 만들고 싶다면 Tableau 대시보드를 기반으로 사용자 지정 포털을 만들 수 있습니다. 사용자 지정 포털을 만들면 특정 부서 또는 작업 역할에 대한 콘텐츠를 구성하고, 데이터를 보다 완벽하게 활용하는 데 도움이 되는 교육을 추가할 수도 있습니다. Tableau 콘텐츠의 볼륨이 증가하면 사용자 지정 포털의 안내에 따라 사용자가 직접 필요한 데이터로 이동하고 관련된 뷰 및 Tableau Server 검색에 바로 액세스하여 쉽게 탐색할 수 있습니다.

## 포털 디자인 그리기

Tableau 외부에서 종이나 와이어프레이밍 응용 프로그램을 사용하여 시작합니다. 조직의 구조와 각 사용자 그룹에 적용되는 Tableau 뷰의 수를 고려하십시오. 콘텐츠를 바로 가리키는 단일 수준의 탐색만 필요합니까? 아니면 개별 사용자 그룹 또는 보고서 유형에 대한 탐색 링크를 제공하는 기본 페이지에서 시작되어 관련 대시보드 및 뷰가 포함된 두 번째 수준으로 이동하는 포털이 필요합니까?

![의료진, 시설 및 연관 데이터의 상호 연결성을 보여주는 다이어그램입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/portal_sketch.png)

디자인에 대한 주요 이해 관계자와 데이터 소비자의 동의를 얻은 후 다음 단계로 이동할 수 있습니다.

## 로고 및 탐색 요소에 대한 이미지 수집

초기 모형을 다듬으면서 이미지를 구상한 다음 클립아트 라이브러리 또는 승인된 브랜드 그래픽에서 이미지를 수집하거나 Photoshop 또는 SnagIt과 같은 응용 프로그램을 사용하여 처음부터 새로운 이미지를 만듭니다. 일반적인 차트 유형에 대한 탐색 축소판을 만들려는 경우 PowerPoint를 사용하는 것도 좋습니다.

![Health Group 포털 로고입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/portal_logo.png)

## 텍스트, 이미지 및 선택한 시트를 대시보드에 배치

다양한 장치의 요소 배치 및 배율을 예측하기 쉽게 [바둑판식 레이아웃](https://help.tableau.com/current/pro/desktop/ko-kr/dashboards_organize_floatingandtiled.htm#Tiled_vs._Floating_Layouts)을 사용하여 포털 대시보드가 포함된 통합 문서를 만듭니다. 그런 다음 텍스트 및 이미지 개체를 추가하고 강조하고 싶은 데이터 뷰에 대한 시트도 포털 전면에 추가합니다. 이러한 대시보드 요소 간의 간격을 조정하려면 빈 개체를 삽입하고 빈 개체의 크기를 조정합니다. 자세한 내용은 [대시보드 만들기](https://help.tableau.com/current/pro/desktop/ko-kr/dashboards_create.htm#Add_objects)를 참조하십시오.

**팁:** 자주 사용하거나 최근에 만든 콘텐츠를 보여 주는 동적 요소의 경우 [사용자 지정 관리 뷰](https://help.tableau.com/current/server/ko-kr/adminview_postgres.htm)에 따라 시트를 포함합니다.

## 대시보드 요소를 콘텐츠에 연결

두 번째 수준의 탐색을 포털에 만드는 경우 [필터 동작](https://help.tableau.com/current/pro/desktop/ko-kr/actions_filter.htm)을 사용하여 기본 대시보드에서 두 번째 대시보드를 가리킵니다. 데이터 뷰를 바로 여는 링크를 만들려면 이미지 개체를 마우스 오른쪽 단추로 클릭하고 URL 설정을 선택합니다. (아래의 예에서는 색상이 지정된 각 화살표와 수반하는 텍스트가 뷰 URL로 연결되는 이미지입니다.) 미리 로드된 데이터 원본이 포함된 빈 뷰를 가리키고 사용자로 하여금 웹 작성 작업 영역에서 새 Tableau 콘텐츠를 작성하도록 할 수도 있습니다.

**팁:** 텍스트 개체에 대한 하이퍼링크를 추가하려면 전체 URL(예: `http://www.tableau.com`)을 포함시키십시오.

![Health Group의 데이터 포털을 표시하는 웹 페이지로, 지리 데이터를 탐색하고 사용자 지정 뷰를 만드는 기능을 제공합니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/portal_final.png)

## 포털 게시, 테스트 및 조정

통합 문서를 서버에 게시하고 대시보드 URL을 사용자에게 배포합니다. 포털 디자인은 데이터 분석과 마찬가지로 순환되는 프로세스입니다. 이제 포털이 게시되었으니 사용자 피드백을 수집하여 지속적으로 환경을 개선할 수 있습니다.

**팁:** 마지막으로 Tableau 툴바를 숨겨 포털에 회사의 고유한 느낌을 더합니다. 대시보드 URL의 끝에 있는 물음표 뒤에 `:embed=y&amp;:toolbar=n`을 추가합니다.