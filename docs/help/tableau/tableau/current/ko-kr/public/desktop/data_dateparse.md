---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 58f4d3d0f6be7ce4b0544c0e2c3d4595e05bbf687f67a32cee20cc1a661757e8
title: 필드를 날짜 필드로 변환
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/data_dateparse.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/data_dateparse.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7aaf7b7b8c88ca030c5d86f65bb32db47d90ac8bfb8a1bb1566869bf4cb43279
description: Convert a text or numeric field to a date using data type changes and the DATEPARSE function.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 필드를 날짜 필드로 변환

데이터베이스마다 날짜 필드를 저장하는 방식이 조금씩 다릅니다. Tableau는 날짜 필드를 최대한 정확하게 해석하려고 하지만 Tableau에서 날짜 필드를 텍스트 문자열이나 숫자 필드로 가져오는 경우가 있습니다. 이러한 경우 문제를 해결하려면 몇 가지 단계를 거쳐야 합니다.

> [!TIP]
> 
> **팁:** 다음은 필드의 데이터 유형을 날짜로 변경하는 방법에 대한 정보입니다. 기존 날짜 필드에 서식을 지정하고 비주얼리제이션에 표시되는 방식을 제어하려면 [사용자 지정 날짜 형식](https://help.tableau.com/current/pro/desktop/ko-kr/dates_custom_date_formats.htm)을 참조하십시오.

## 날짜 필드 확인

날짜 필드가 Abc 데이터 유형 아이콘 ![텍스트 또는 문자열 값입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/symbol_text_row.png)과 함께 문자열로 나타날 수 있습니다.

날짜가 문자열로 해석되면 날짜 필드 작업의 모든 기능과 편의성이 상실됩니다. 예를 들어 날짜를 드릴다운하거나, 날짜 계산을 사용하거나, 연속형 및 불연속형 측정값 전환을 사용할 수 없게 됩니다.

날짜가 올바르게 해석되지 않으면 다음 단계를 순서대로 수행하십시오.

1. [필드의 데이터 유형 변경](#type)
2. [DATEPARSE 함수를 사용하여 계산 만들기](#dateparse)
3. [DATE 함수를 사용하여 계산 만들기](#date)

## 필드의 데이터 유형 변경

날짜 필드 해석 문제를 해결하기 위한 첫 번째 단계는 데이터 유형이 날짜 또는 날짜 및 시간으로 설정되어 있는지 확인하는 것입니다.

1. 데이터 원본 또는 데이터 패널에서 날짜 필드에 해당하는 데이터 유형 아이콘을 클릭하고 데이터 유형을 날짜 또는 날짜 및 시간으로 변경합니다.
    
    ![필드의 데이터 유형이 표시되고 날짜 및 시간 옵션이 하이라이트된 드롭다운 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/dateparse_type.png)
2. 뷰 또는 데이터 원본 패널에서 데이터를 검토합니다. 많은 Null 값이 보이는 경우 데이터 유형을 문자열로 되돌리고 [DATEPARSE 함수를 사용하여 계산 만들기](#dateparse) 단계를 진행하여 문제를 해결하십시오.
    
    ![데이터 원본 화면에 표시된 Null 값](/tableau/current/ko-kr/public/desktop/ko-kr/Img/dateparse_example_3.png "Null 값이 존재합니다.")

## DATEPARSE 함수를 사용하여 계산 만들기

날짜는 거의 무한한 형식으로 저장됩니다. 어떤 날짜 필드는 월 앞에 연도가 있고, 어떤 날짜 필드는 날짜 구성 부분을 마침표로 구분하고, 어떤 날짜 필드는 여러 형식의 조합을 사용합니다. Tableau가 날짜 필드를 해석할 수 없는 경우 특정 형식을 변환할 수 없기 때문일 수 있습니다.

DATEPARSE 함수를 사용하면 필드의 어느 부분이 날짜의 어떤 부분인지 명확히 정의할 수 있습니다. 다시 말하면, Tableau가 문자열을 날짜 필드로 변환하는 데 사용할 수 있는 맵을 만들어야 합니다. 이 맵을 형식이라고 합니다.

**참고:** 이 기능은 레거시가 아닌 Excel 및 텍스트 파일 연결, Amazon EMR Hadoop Hive, Cloudera Hadoop, Google 스프레드시트, Hortonworks Hadoop Hive, MapR Hadoop Hive, MySQL, Oracle, PostgreSQL 및 Tableau 추출 커넥터를 통해 사용할 수 있습니다. 일부 형식은 일부 연결에 사용할 수 없습니다.  
  
DATEPARSE는 Hive 버전에서 지원되지 않습니다. Denodo, Drill 및 Snowflake에서만 지원됩니다.

### DATEPARSE 계산 만들기

1. 날짜 필드의 현재 형식을 검토합니다. 필드에서 월, 연도, 시간 및 일이 표시되는 위치를 기록합니다. DATEPARSE 함수에 이 정보가 필요합니다.
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/dateparse_example4.png" alt="A, B, C, D로 레이블이 지정된 수식의 일부를 포함하는 날짜 구문 분석 수식입니다."></td><td><p><span class="uicontrol">A</span>. 일(매월)</p><p><span class="uicontrol">B</span>. 월</p><p><span class="uicontrol">C</span>. 년</p><p><span class="uicontrol">D</span>. 시, 분, 초, 밀리초, 기간</p></td></tr></tbody></table>
2. 차원 패널의 날짜 필드를 마우스 오른쪽 단추로 클릭하고 만들기 \> 계산된 필드를 선택합니다.
3. 대화 상자에서 DATEPARSE 함수를 작성합니다. DATEPARSE 함수는 형식과 문자열의 두 부분으로 구성됩니다. 문자열은 변환하려는 필드로, 문자열 데이터 유형 ![텍스트 또는 문자열 값입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/symbol_text_row.png)이어야 합니다.
    
    <table class="table--plain" style="width: 100%;"><colgroup><col style="width: 569px;"><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/dateparse_example_5.png" alt="A 및 B로 레이블이 지정된 수식의 일부를 포함하는 날짜 구문 분석 수식입니다."></td><td><p><span class="uicontrol">A</span>. 형식</p><p><span class="uicontrol">B</span>. 문자열</p></td></tr></tbody></table>
    
    형식은 Tableau가 문자열을 날짜로 해석하기 위해 사용하는 지침입니다. 아래 표에서 볼 수 있는 것처럼, 날짜 또는 시간 문자열의 각 부분에는 일치하는 기호가 있습니다. 형식은 날짜가 표시되는 방식을 정확하게 재현해야 합니다. 예를 들어 문자열에 2자리 연도 코드("26")가 있을 때 단일 연도 코드("Y")를 사용하면 계산에서 Null 값이 반환됩니다.
    
    참고: 형식이 표시되는 문자열을 정확하게 재현해야 한다는 것에 대한 예외는 날짜의 긴 형식 부분("September")을 네 자리 기호로 형식화할 수 있다는 것입니다("September" = "MMMM").
    
    형식에는 문자열을 올바르게 해석할 수 있도록 모든 공백, 하이픈 및 기타 비영숫자 기호가 포함되어야 합니다.
    
    ### 날짜 필드 기호
    
    <table class="table-plain"><colgroup><col class="Column-Column1"><col class="Column-Column1"><col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><th class="BodyE-Column1-Body1" style="font-weight: bold;">날짜 부분</th><th class="BodyE-Column1-Body1" style="font-weight: bold;">기호</th><th class="BodyE-Column1-Body1" style="font-weight: bold;">출력 예</th></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">연도</td><td class="BodyE-Column1-Body2"><p>yy</p><p>y, yyyy</p><p>Y</p></td><td class="BodyE-Column1-Body2"><p>26</p><p>2026</p><p>2026(주(1년 기준) 달력에 사용됨)</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">연도의 분기</td><td class="BodyE-Column1-Body1"><p>Q</p><p>QQ</p><p>QQQ</p><p>QQQQ</p></td><td class="BodyE-Column1-Body1"><p>2</p><p>02</p><p>Q2</p><p>2번째 분기</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">월</td><td class="BodyE-Column1-Body1"><p>M</p><p>MM</p><p>MMM</p><p>MMMM</p></td><td class="BodyE-Column1-Body1"><p>9</p><p>09</p><p>Sep</p><p>September</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">주(1년 기준)</td><td class="BodyE-Column1-Body2">w, ww</td><td class="BodyE-Column1-Body2">47</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">요일</td><td class="BodyE-Column1-Body2"><p>E, EE, EEE</p><p>EEEE</p><p>EEEEE</p></td><td class="BodyE-Column1-Body2"><p>Mon</p><p>Monday</p><p>M</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">일(매월)</td><td class="BodyE-Column1-Body1"><p>d</p><p>dd</p></td><td class="BodyE-Column1-Body1"><p>1, 15</p><p>01, 15</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">일(1년 기준)(1- 365)</td><td class="BodyE-Column1-Body2">D</td><td class="BodyE-Column1-Body2">23, 143</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2"><p>시간(1~12)</p></td><td class="BodyE-Column1-Body2"><p>h</p><p>hh</p></td><td class="BodyE-Column1-Body2"><p>8</p><p>08</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">시간(0~23)</td><td class="BodyE-Column1-Body2"><p>H</p><p>HH</p></td><td class="BodyE-Column1-Body2"><p>8</p><p>08</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">분</td><td class="BodyE-Column1-Body1"><p>m</p><p>mm</p></td><td class="BodyE-Column1-Body1"><p>8</p><p>08</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">분의 초</td><td class="BodyE-Column1-Body2"><p>s</p><p>ss</p></td><td class="BodyE-Column1-Body2"><p>5</p><p>05</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">소수 자릿수 초</td><td class="BodyE-Column1-Body1"><p>S</p><p>SS</p><p>SSS</p><p>SSSS</p></td><td class="BodyE-Column1-Body1"><p>2</p><p>23</p><p>235</p><p>2350</p></td></tr><tr class="Body-Body2"><td class="BodyB-Column1-Body2">하루 단위의 밀리초</td><td class="BodyB-Column1-Body2">A</td><td class="BodyB-Column1-Body2">34532</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">기간(am/pm 마커)</td><td class="BodyE-Column1-Body1">a, aa, aaa</td><td class="BodyE-Column1-Body1">AM, am, PM</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">표준 시간대</td><td class="BodyE-Column1-Body2"><p>z, zz, zzz</p><p>zzzz</p><p>Z, ZZ, ZZZ</p><p>ZZZZ</p></td><td class="BodyE-Column1-Body2"><p>PDT</p><p>Pacific Daylight Time</p><p>-0800</p><p>PST-08:00</p></td></tr></tbody></table>
    
    보다 자세한 날짜 기호의 전체 목록에 대해서는 Unicode 페이지의 [국제 구성 요소에 대한 날짜 및 시간 형식 지정 개요(영문)](https://unicode-org.github.io/icu/userguide/format_parse/datetime/)를 참조하십시오.
    
    **참고:** 일부 날짜 형식은 일부 데이터베이스 및 파일 형식에서 지원되지 않습니다.
4. Tableau에 표시된 문자열과 비교하여 형식을 확인하십시오. 기호 및 형식 지정이 올바른 경우 확인을 선택하여 새 계산된 필드를 만듭니다. 계산된 필드는 뷰에서 날짜 필드로 작동합니다.
    
    ![DATEPARSE 함수의 다이어그램입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/dateparse_example_6.png "형식을 문자열과 비교합니다.")

### Hyper 추출

.hyper 추출 데이터 원본의 경우 Unicode Consortium에서 기호를 정의합니다. 자세한 내용을 보려면 [추출 데이터 원본에 대한 DATEPARSE 함수의 형식 구문](https://help.tableau.com/current/public/desktop/ko-kr/dates_custom_date_formats.htm#dateparse)으로 이동하여 .hyper 추출에서 DATEPARSE 함수와 함께 사용할 수 있는 하위 필드 유형 및 기호 집합을 확인하십시오.

### 로캘 고려 사항

DATEPARSE 함수는 컴퓨터 설정에 지정된 로캘을 기반으로 변환하려는 문자열을 해석하고 표시합니다. 구체적으로 말하면, 로캘은 특정 형식이 인식될 수 있는지 여부를 결정합니다. 즉, 형식이 로캘에서 지원되지 않으면 Null 값이 표시되거나 값이 반환되지 않을 수 있습니다. 예를 들어 데이터에 다음과 같은 문자열이 있다고 가정해 보겠습니다.

`12Sep2026:9:8:8.6546`

이 문자열에 대해 DATEPARSE 함수에서 반환되는 값은 로캘에 따라 달라집니다. 영어 로캘에서는 특정한 값을 얻게 되지만 일본어 로캘에서는 아무 값도 얻지 못합니다. 이 경우 일본어 로캘에서 'Sep'가 인식되지 않으므로 아무 값도 반환되지 않습니다.

**날짜/시간 값**

| 영어 로캘 | 일본어 로캘 |
| --- | --- |
| #9/12/2026 9:08:09 AM# | \- |

모든 날짜에서 DATEPARSE 함수를 사용하여 문자열을 날짜/시간 유형으로 변환한 후 기본적으로 로캘의 기본 형식으로 날짜/시간 값이 표시됩니다. 로캘이 변경되면 DATEPARSE 함수의 결과에서 새 날짜/시간 값이 다른 형식으로 표시될 수 있습니다.

## DATE 함수를 사용하여 계산 만들기

작업 중인 데이터에 DATEPARSE 함수를 사용할 수 없거나 변환하려는 필드가 숫자 데이터 유형인 경우 DATE 함수를 대신 사용할 수 있습니다.

DATE 함수는 숫자, 문자열 또는 날짜 식을 날짜 유형으로 변환합니다. DATE 함수를 사용하는 계산을 만들면 Tableau 데이터 원본에 날짜 데이터를 날짜 유형으로 사용할 수 있게 해 주는 새 필드가 만들어집니다. DATE 함수를 사용하여 숫자, 문자열 또는 날짜 식에서 날짜 값을 생성하려면 Tableau가 문자열의 구성 요소를 날짜 부분으로 해석할 수 있어야 합니다. 날짜 구성 요소가 식별되면 Tableau가 컴퓨터 로캘을 사용하여 날짜의 기본 형식을 결정합니다.

예를 들어 작업하는 테이블에 "Original Date"라는 날짜 데이터 열이 포함되어 있다고 가정합니다. "Original Date" 열은 문자열 유형입니다.

- **Original Date**: 03Jan2026, 05Jan2026, 07Mar2026, 19Mar2026, 30Apr2026

이 경우 "New Date"라는 계산된 필드를 만들 수 있습니다. 이 필드는 DATE 함수에서 식을 사용하여 "Original Date" 필드의 문자열 값을 날짜 값으로 변환합니다.

`DATE (LEFT([Original Date], 2) + "/" + MID([Original Date],3,3) + "/" + RIGHT([Original Date],4))`

이 예제에서 날짜 식은 요일 구성 요소를 분리하는 LEFT 함수, 월 구성 요소를 분리하는 MID 함수 및 연도 구성 요소를 분리하는 RIGHT 함수로 구성됩니다.

"New Date" 계산은 다음과 같은 열을 생성합니다.

- **New Date**: 1/3/2026, 1/5/2026, 3/7/2026, 3/19/2026, 4/30/2026

이 예에서 새 날짜 값은 영어 로캘과 기본 서식 지정에 기반합니다.

## 참고 항목

[사용자 지정 날짜 형식](https://help.tableau.com/current/public/desktop/ko-kr/dates_custom_date_formats.htm)

[ISO-8601 주 및 연도를 사용하여 날짜 형식 지정](https://help.tableau.com/current/public/desktop/ko-kr/dates_custom_date_formats_week.htm)

[날짜 함수](https://help.tableau.com/current/public/desktop/ko-kr/functions_functions_date.htm)

[모든 함수(범주별): 날짜](https://help.tableau.com/current/public/desktop/ko-kr/functions_all_categories.htm#Date)

[STR() Function Ignores the Default Date and Number Formatting](http://kb.tableau.com/articles/Issue/str-function-ignores-date-and-number-formatting?lang=ko-kr)(STR() 함수가 기본 날짜 및 숫자 형식을 무시함)(Tableau 기술 자료)