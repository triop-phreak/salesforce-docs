---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cdb25cf4d6d0f4292136e13b1e996f676e53f8490ccf3f03c2fabab6985e28b1
title: 접근성을 위한 데이터 뷰 작성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/accessibility_overview.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/accessibility_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1be3e6600e8bb017b8b43e458dfcfc7a715bae1b6dc44c737d9ea6a83b948d93
description: Requirements and features for building WCAG 2.2 AA and Section 508 accessible data views in Tableau.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 접근성을 위한 데이터 뷰 작성

Tableau를 사용하여 웹 콘텐츠 접근성 지침(WCAG 2.2 AA)을 준수하는 대시보드를 만들 수 있습니다. 이 기능은 가능한 한 많은 사람이 대시보드에 접근할 수 있도록 하거나 작업물에 [US Section 508](https://www.section508.gov/) 요구 사항 또는 기타 접근성 관련 법률 및 규정이 적용되는 경우에 유용합니다. 여기에는 화면 읽기 프로그램, 브라유 점자 키보드, 키보드 전용 탐색 등을 사용하는 사용자가 접근할 수 있는 뷰 작성이 포함됩니다.

## 접근성을 지원하는 뷰 컨트롤

Tableau Desktop에서 웹 콘텐츠 접근성 지침(WCAG 2.2 AA)에 부합하는 요소를 포함하여 접근성이 높은 뷰를 만든 다음 마찬가지로 WCAG 2.2 AA에 부합하는 웹 페이지에 해당 뷰를 게시하고 내장할 수 있습니다.

아래 예에서는 분산형 차트와 함께 접근성을 개선하는 여러 요소가 포함된 뷰를 보여 줍니다. 자세한 내용은 [접근성이 높은 뷰를 설계하기 위한 최상의 방법](https://help.tableau.com/current/pro/desktop/ko-kr/accessibility_best_practice.htm) 및 [접근성을 위한 뷰 작성](https://help.tableau.com/current/pro/desktop/ko-kr/accessibility_create_view.htm)을 참조하십시오.

![1에서 8까지의 번호와 함께 액세스 가능한 요소의 설명선이 있는 분산형 차트](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/accessibility_callout1.png)  
제목(1), 단일 및 다중 값 필터(2), 범주별 범례(3), 캡션(4), 탭(5), 비주얼리제이션용 대체 텍스트(6), 색맹 색상표(7), 데이터 보기 창(8)  

**참고:** 색맹 색상표를 사용하면 시각 장애가 있는 사용자가 인식할 수 있는 컨트롤을 선택할 수 있습니다. 서로 다른 차원 값에 색상을 할당할 때 충분한 대비를 제공하고 명암 스펙트럼상에서 서로 지나치게 가깝지 않은지 확인하십시오.

## 접근성이 높은 뷰를 위한 추가 지원

Tableau는 그림에 표시된 컨트롤뿐만 아니라 접근성이 높은 뷰를 만들 수 있도록 돕는 다음과 같은 기능을 지원합니다.

- 키보드 탐색
- 보조 기술을 위한 프로그래밍 방식 컨텍스트(ARIA 역할 사용)
- 차트 및 비주얼리제이션에 해당하는 텍스트
- 대비 표준 준수
- 내장된 뷰를 위해 Tableau Server에 로그인할 때 인증
- 비주얼리제이션용 대체 텍스트(Tableau Cloud 버전 23.2 이상)

**참고:** 인증이 필요한 데이터 원본을 사용하는 경우 게시할 때 데이터 원본에 대한 자격 증명을 내장하면 인증 페이지를 표시하지 않고 더 쉽게 액세스할 수 있습니다. 데이터 원본의 자격 증명을 내장하는 방법에 대한 자세한 내용은 [게시된 데이터 액세스를 위한 자격 증명 설정](https://help.tableau.com/current/pro/desktop/ko-kr/publishing_sharing_authentication.htm)의 "인증 유형 설정"에서 '내장된 비밀번호' 섹션을 참조하십시오.

## 추가 리소스

접근성이 높은 뷰를 설계할 때 다음과 같은 외부 리소스가 도움이 될 수 있습니다.

- [웹 콘텐츠 접근성 지침](https://www.w3.org/WAI/standards-guidelines/wcag/glance/)(WCAG 2.2 AA)
- [색상 대비 팁 및 도구](https://www.smashingmagazine.com/2014/10/color-contrast-tips-and-tools-for-accessibility/)
- [색상 대비 분석기](https://www.paciellogroup.com/resources/contrastanalyser/)

**고지 사항:** Tableau는 정확하고 최신 상태이며 관련성이 있는 외부 웹 사이트 링크를 제공하기 위해 모든 노력을 기울이지만 외부 공급자에 의해 유지 관리되는 페이지의 정확성 또는 적합성에 대해서는 책임을 지지 않습니다. 외부 사이트 콘텐츠와 관련된 질문은 해당 사이트에 문의하십시오.

접근성이 높은 뷰를 만드는 방법에 대한 자세한 내용, 지침 및 예를 보려면 이 섹션에서 다음과 같은 항목을 참조하십시오.

## 이 섹션의 다른 문서