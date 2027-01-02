---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7ef634c71e74b0257ecb1a8a43c7a34a16e4e6512c217be06555b48c64f4d90f
title: 날짜 속성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/date_properties.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/date_properties.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fdbc882c772dda4248e15b82e15187dbd0d20804634ca63ddf149d5aa01d6382
description: Set date properties for a data source, including calendar, week start, and fiscal year start.
products:
  - Tableau Desktop
  - Tableau Public
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터 원본의 날짜 속성

데이터 원본의 날짜 속성을 설정할 수 있습니다. 그러려면 데이터 패널에서 데이터 원본을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 날짜 속성을 선택합니다.  

## 날짜 속성 옵션

### 기본 달력

표준 양력 또는 ISO-8601 주 기반 중에서 사용할 달력 시스템을 지정합니다. 기본 달력을 설정하면 기본적으로 뷰에서 날짜가 사용되는 방식이 결정됩니다. [날짜 함수](https://help.tableau.com/current/public/desktop/ko-kr/functions_functions_date.htm)를 참조하십시오.

![기본 달력 유형, 주 시작일, 회계 연도 시작 월, 날짜 형식 등 날짜를 구성하기 위한 옵션을 표시하는 날짜 속성 창입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/date_properties.png)

### 주 시작

주의 첫 번째 요일을 지정합니다. `start_of_week` 매개 변수를 포함하여 특정 날짜 함수에 대한 데이터 원본 수준의 주 시작을 재정의할 수 있습니다. [날짜 함수](https://help.tableau.com/current/public/desktop/ko-kr/functions_functions_date.htm)를 참조하십시오.

경우에 따라 이 설정의 초기 값은 데이터 원본에 의해 결정됩니다. 데이터 원본이 주 시작일을 초기화하지 않는 경우 Tableau는 시스템의 로캘 설정을 참조합니다. 주의 첫날로 간주되는 요일은 지역에 따라 다릅니다. 예를 들어 미국에서는 주의 첫 번째 요일이 일요일이지만 유럽에서는 월요일이 첫 번째 요일입니다.

이 정보는 큐브 디자이너가 datetime 차원을 만들 때 정의되므로 다차원 데이터 원본의 경우 이 설정을 사용할 수 없습니다.

데이터 원본이 생성된 후 주 시작 값은 호스트 운영 체제와 동기화를 유지하기 위해 자동으로 업데이트되지 않습니다(예: 게시된 데이터 원본이 다른 국가에서 사용되는 경우). 달력 컨트롤은 데이터 원본의 주 시작 설정이 아닌 통합 문서 로캘을 반영합니다.

**참고**: 주 번호를 표시하는 주 잘림은 예외입니다. 이 함수는 데이터 원본의 주 시작 설정을 사용하여 달력에 일관된 주 번호 값을 제공합니다.

### 회계 연도 시작

회계 연도의 첫 번째 월을 지정합니다. 이 설정은 데이터 원본 전체에 적용됩니다.

#### 특정 날짜 필드

특정 필드에서 표준 달력(1월 1일 ~ 12월 31일)을 사용할지 아니면 회계 달력을 사용할지 지정하려면 다음을 수행합니다. 

1. 데이터 패널의 필드를 마우스 오른쪽 단추로 클릭합니다.
2. 기본 속성 > 회계 연도 시작을 선택합니다.

그러면 뷰의 날짜 필드에 대해 표준 달력을 사용할지 또는 회계 달력을 사용할지 여부를 지정할 수 있습니다. 자세한 내용은 [회계 날짜](https://help.tableau.com/current/public/desktop/ko-kr/dates_fiscal.htm)를 참조하십시오.

### 날짜 형식

도구 설명이나 레이블과 같은 위치의 날짜 필드에 대한 기본 형식을 지정합니다. 기본 날짜 형식을 재정의하려면 데이터 패널에서 필드를 마우스 오른쪽 단추로 클릭하고 기본 속성 > 날짜 형식을 선택한 다음 형식을 설정하면 됩니다.

## 요일 정렬

Tableau에서 요일 이름이 사전순으로 정렬되면 통합 문서 로캘을 확인하십시오. Tableau는 로컬 설정을 인지하여 요일을 올바른 시간순으로 정렬하는 방식을 파악합니다. 로캘 설정에 대한 자세한 내용은 [언어 및 로캘](https://help.tableau.com/current/public/desktop/ko-kr/workbook_language.htm)을 참조하십시오.

지원되는 로캘 중에 적절한 로캘이 없는 경우 요일을 수동으로 정렬할 수 있습니다. 자세한 내용은 [비주얼리제이션의 데이터 정렬](https://help.tableau.com/current/public/desktop/ko-kr/sortgroup_sorting_computed_howto.htm)을 참조하십시오.

## 지원되는 날짜 형식

날짜로 작업할 때 Tableau는 데이터 원본에서 자동으로 날짜 형식을 검색합니다.

지원되는 날짜 형식 목록은 [사용자 지정 날짜 형식](https://help.tableau.com/current/public/desktop/ko-kr/dates_custom_date_formats.htm)에서 지원되는 날짜 형식 기호 표를 참조하십시오.