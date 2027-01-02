---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c9ee17c28ead81e0796d666dd3915adc0046c165077db4690e58ed4dad799cfc
title: 사용자 지정 날짜 형식
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/dates_custom_date_formats.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/dates_custom_date_formats.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a415f9fda402e63eb8ce569155cececff8dcde3ab2518982811b89f82f9b8b09
description: Format date fields in a view using custom date format symbols, including Japanese era formats.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사용자 지정 날짜 형식

이 문서에서는 사용자 지정 날짜 형식 필드를 사용하여 뷰의 날짜 형식을 지정하는 방법에 대해 설명합니다.Tableau에서 날짜 작업을 수행하는 방법에 대한 개요는 [날짜 및 시간](https://help.tableau.com/current/pro/desktop/ko-kr/dates.htm) 또는 [날짜 수준 변경](https://help.tableau.com/current/pro/desktop/ko-kr/dates_levels.htm)을 참조하십시오.**데이터 원본**의 날짜 속성 설정에 대한 내용은 [데이터 원본의 날짜 속성](https://help.tableau.com/current/pro/desktop/ko-kr/date_properties.htm)을 참조하십시오.

## 사용자 지정 날짜 형식 필드를 찾는 방법

### 뷰의 날짜 필드 서식 지정(Tableau Desktop)

Tableau Desktop의 뷰에서 날짜 필드의 형식을 지정하려면 필드를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 서식을 선택합니다.

![서식 옵션이 하이라이트된 뷰의 상황에 맞는 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/date_format_view.png)

그러면 뷰 왼쪽에 서식 패널이 열립니다.날짜 필드를 선택합니다.

![날짜 서식 드롭다운 메뉴가 하이라이트된 머리글 패널입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/date_format_pane.png)

Tableau는 사용 가능한 형식의 목록을 제공합니다.불연속형 날짜 부분으로 작업하는 경우 해당 날짜 부분과 관련된 옵션이 표시됩니다(예: **YEAR(\[주문 날짜\])**의 옵션으로 자동, 두 자리, 네 자리).연속형 또는 정확한 날짜의 불연속형 날짜인 경우 목록의 마지막 항목이 사용자 지정 항목입니다.지원되는 날짜 형식 기호 표에 나와 있는 형식 기호를 단독으로 사용하거나 조합으로 사용하여 사용자 지정 날짜를 지정할 수 있습니다.

### 뷰의 날짜 필드 형식 지정(Tableau Cloud 및 Tableau Server)

Tableau Cloud 및 Tableau Server의 뷰에서 날짜 필드의 형식을 지정하려면 필드를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 날짜 서식 지정을 선택합니다.  
  
![](/tableau/current/ko-kr/public/desktop/ko-kr/Img/CustomDate_Cloud.png)  
  

### 데이터 패널의 날짜 필드 서식 지정(Tableau Desktop만 해당)

데이터 패널에서 날짜 필드의 형식을 지정하려면 필드를 마우스 오른쪽 단추로 클릭하고 기본 속성 > 날짜 형식을 선택합니다.

![다양한 날짜 형식 옵션이 있고 용자 지정 옵션이 선택된 기본 날짜 형식 창입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/date_format_custom.png)

표의 날짜 형식은 통합 문서가 Tableau 추출에 연결되어 있거나 이러한 날짜 형식을 지원하는 데이터 원본에 라이브 연결되어 있을 때 지원됩니다.원하는 날짜 형식이 지원되는지 확인하려면 데이터 원본의 설명서를 참조하십시오.

Tableau는 데이터 원본에서 날짜 형식을 검색합니다.Tableau Server는 Tableau Server를 실행 중인 서버의 서비스 계정 사용자 계정에서 날짜 형식을 검색할 수도 있습니다.

**참고:** 다음 날짜 형식은 [유형 변환](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_typeconversion.htm) 함수에 사용되는 날짜 형식과 다를 수 있습니다.DATEPARSE 함수 사용에 대한 자세한 내용은 [문자열을 날짜 필드로 변환](https://help.tableau.com/current/pro/desktop/ko-kr/data_dateparse.htm)을 참조하십시오.

## 지원되는 날짜 형식 기호

사용자 지정 날짜 형식을 만들려면 다음 기호를 사용합니다.

<table cols="2" style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 87px;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>기호</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>설명</b></td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">(<b>:</b>)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">시간 구분 기호.일부 <span class="unresolvedLink">로캘</span>에서는 다른 문자를 사용하여 시간 구분 기호를 나타냅니다.시간 값의 형식을 지정할 때 시간 구분 기호가 시, 분 및 초를 구분합니다.형식화된 출력에서 시간 구분 기호로 사용된 실제 문자는 시스템 설정을 통해 결정됩니다.</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">(<b>/</b>)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="unresolvedLink">날짜 구분 기호</span>.일부 로캘에서는 다른 문자를 사용하여 날짜 구분 기호를 나타냅니다.날짜 값의 형식을 지정할 때 날짜 구분 기호가 일, 월 및 연도를 구분합니다.형식화된 출력에서 날짜 구분 기호로 사용된 실제 문자는 시스템 설정을 통해 결정됩니다.</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">c</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">날짜를 <code>ddddd</code>로 표시하고 시간을<br><code>ttttt</code>로 해당 순서대로 표시합니다.날짜 일련 번호에 대한 소수 부분이 없는 경우 날짜 정보만 표시하고, 정수 부분이 없는 경우 시간 정보만 표시합니다.</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">d</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">일자를 선행 0이 포함되지 않은 숫자로 표시합니다(1~31).</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">dd</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">일자를 선행 0이 포함된 숫자로 표시합니다(01~31).</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ddd</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">요일을 약어로 표시합니다(일, 토).</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">dddd</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">요일을 전체 이름으로 표시합니다(일요일, 토요일).</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ddddd</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">시스템의 간단한 날짜 형식 설정에 따라 형식화된 전체 날짜(일, 월 및 연도 포함)로 날짜를 표시합니다.간단한 기본 날짜 형식은 <code>m/d/yy</code>입니다.</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">dddddd</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">시스템에서 인식하는 자세한 날짜 설정에 따라 형식화된 전체 날짜(일, 월 및 연도 포함)로 날짜 일련 번호를 표시합니다.자세한 기본 날짜 형식은 <code>mmmm dd, yyyy</code>입니다.</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">aaaa</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">dddd와 동일하지만 지역화된 문자열 버전만 있습니다.</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">w</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">요일을 숫자로 표시합니다(일요일의 경우 1에서 토요일의 경우 7까지).</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">주일을 숫자로 표시합니다(1~54).</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">M</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">선행 0이 포함되지 않은 숫자로 월을 표시합니다(1 12).<code>m</code> 이 <code>h</code> 또는 <code>hh</code> 바로 다음에 나올 경우 월이 아니라 분이 표시됩니다.</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">MM</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">선행 0이 포함된 숫자로 월을 표시합니다(01~12).If <code>m</code> immediately follows <code>h</code> or<code> hh</code>, the minute rather than the month is displayed.</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">MMM</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">월을 약어로 표시합니다(Jan~Dec).</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">MMMM</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">월을 전체 월 이름으로 표시합니다(January~December).</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">MMMMM</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">한 글자 약어로 월을 표시합니다(J~D).</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">oooo</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">MMMM과 동일하지만 지역화되어 있습니다.</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">q</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">연도의 분기를 숫자로 표시합니다(1~4).</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">y</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">연도의 일자를 숫자로 표시합니다(1~366).</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">연도를 2자리 숫자로 표시합니다(00~99).</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">연도를 4자리 숫자로 표시합니다(100~9999).</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">h</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">선행 0이 포함되지 않은 숫자로 시간을 표시합니다(0~23).</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Hh</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">선행 0이 포함된 숫자로 시간을 표시합니다(00~23).</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">N</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">선행 0이 포함되지 않은 숫자로 분을 표시합니다(0 59).</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nn</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">선행 0이 포함된 숫자로 분을 표시합니다(00 59).</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">S</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">선행 0이 포함되지 않은 숫자로 초를 표시합니다(0 59).</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ss</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">선행 0이 포함된 숫자로 초를 표시합니다(00 59).</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">밀리초를 표시합니다.밀리초를 지정하기 전에 마침표 문자를 구분 기호로 사용합니다.</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">t t t t t</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">시스템에서 인식하는 시간 형식에서 정의한 시간 구분 기호를 사용하여 형식화된 전체 시간(시, 분 및 초 포함)으로 시간을 표시합니다.선행 영(0) 옵션을 선택한 경우 시간이 오전 또는 오후 10시 이전이면 선행 영(0)이 표시됩니다. 기본 시간 형식은 <code>h:mm:ss</code>입니다.</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AM/PM</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12시간제 시간을 사용하고 정오 이전의 시간에는 대문자 AM을 표시합니다. 정오에서 오후 11시 59분 사이의 시간에는 대문자 PM을 표시합니다.</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">am/pm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12시간제 시간을 사용하고 정오 이전의 시간에는 소문자 am을 표시합니다. 정오에서 오후 11시 59분 사이의 시간에는 소문자 pm을 표시합니다.</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">A/P</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12시간제 시간을 사용하고 정오 이전의 시간에는 대문자 A를 표시합니다. 정오에서 오후 11시 59분 사이의 시간에는 대문자 P를 표시합니다.</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">a/p</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12시간제 시간을 사용하고 정오 이전의 시간에는 소문자 a를 표시합니다. 정오에서 오후 11시 59분 사이의 시간에는 소문자 p를 표시합니다.</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">AMPM</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">12시간제 시간을 사용하고 정오 이전의 시간에는 시스템에서 정의한 AM <span class="unresolvedLink">문자열</span>을 표시합니다. 정오에서 오후 11시 59분 사이의 시간에는 시스템에서 정의한 PM 문자열을 표시합니다. AMPM은 대문자 또는 소문자 모두 가능하지만, 표시된 문자열의 대/소문자는 시스템 설정에서 정의한 문자열과 일치합니다.기본 형식은 AM/PM입니다.</td></tr></tbody></table>

## 사용자 지정 날짜 형식 예제

위 표의 날짜 형식 기호 모두 단독으로 사용하거나 조합하여 사용할 수 있습니다.

사용자 지정 형식 yyyy-MM-dd HH:mm:ss.000을 지정하면 2015-05-10 11:22:16.543 형식의 날짜가 생성됩니다.이러한 형식은 과학 관련 데이터에 적합합니다.

사용자 지정 형식 DDDD DD를 지정하면 아래에 표시된 것처럼 요일과 일자를 표시하는 날짜가 생성됩니다.

![](/tableau/current/ko-kr/public/desktop/ko-kr/Img/FormattingNumbersDates_CustomDateFinal.png)

사용자 지정 형식 `yy-mm-dd (dddd)`를 지정하면 **18-01-04(목요일)** 형식으로 날짜가 생성됩니다.

사용자 지정 형식 `"Q"1 YYYY`를 지정하면 **Q1 2018**을 표시하는 날짜가 생성됩니다.

## 일본의 시대 기준 날짜 형식에 대한 지원

Tableau는 일본의 천황시대 기준 날짜(Wareki) 형식을 지원합니다.시대 기준 날짜 형식을 뷰의 필드에 적용하는 방법은 다음과 같습니다.

1. 통합 문서 로캘을 일본어로 설정합니다.
2. 뷰에서 날짜 형식을 설정할 필드를 마우스 오른쪽 단추로 클릭합니다.
3. 형식을 선택합니다.
4. 형식 패널의 날짜 드롭다운 목록에서 형식을 선택합니다.

원하는 형식이 목록에 없을 경우 자신만의 날짜 형식을 만들 수 있습니다.이렇게 하려면 날짜 상자에서 사용자 지정 형식을 선택한 다음, Tableau의 날짜 자리 표시자를 사용하여 형식을 입력합니다.사용 가능한 시대 기준 연도 자리 표시자는 다음과 같습니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>기호</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>설명</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">g</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">약식 시대 이름(예: 헤이세이 시대의 경우 H)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">gg</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">시대 이름(예: 平成)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ggg</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">전체 시대 이름(일본어의 경우 표준 시대 이름과 동일함)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">e</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">시대 기준 연도(예: 시대의 첫 번째 연도의 경우 1)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">ee</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">시대 기준 연도(예: 시대의 첫 번째 연도의 경우 01).숫자가 하나만 있는 경우 시대 기준 연도 앞에 영(0)이 추가됩니다.</td></tr></tbody></table>

통합 문서 로캘이 일본어가 아닐 경우 사용자 지정 날짜 형식을 만든 후, 다음과 같이 형식 앞에 !ja\_JP! 언어 코드를 삽입할 수 있습니다.

`!ja_JP! gg ee"年"mm"月"dd"日"`

언어 코드에서 날짜가 일본어 날짜인 것처럼 처리됩니다.

Tableau Server 브라우저 뷰에서는 시대 기준 날짜가 일부 지원되지 않습니다.특히 대화형 필터를 포함하는 통합 문서를 게시할 경우 e 및 g 자리 표시자가 채워지지 않습니다.

![](/tableau/current/ko-kr/public/desktop/ko-kr/Img/japaneseEra.png)

이 문제를 방지하려면 브라우저에서 통합 문서를 볼 경우 대화형 필터에 시대 기준 날짜를 표시하지 마십시오.

## 날짜 형식에 리터럴 텍스트 사용

날짜 형식에 **Fiscal Quarter q of yyyy** 같은 단어나 구를 포함하고자 할 수 있습니다.Tableau의 형식 상자에 텍스트를 직접 입력하면 문자가 날짜 부분처럼 처리될 수 있습니다.

![](/tableau/current/ko-kr/public/desktop/ko-kr/Img/dateFormatEscape.png)

이런 문제를 방지하려면 날짜 부분으로 처리하지 않아야 할 문자 및 단어를 다음과 같이 따옴표로 묶으십시오. `"Fiscal Quarter" q "of" yyyy`.

따옴표로 묶은 부분 안에 따옴표 문자를 삽입해야 할 경우 다음 코드를 삽입하십시오. `"\""`.예를 들어 `"Fiscal "\"" Quarter"` 형식은 **Fiscal " Quarter**로 서식이 지정됩니다.

## 추출 데이터 원본에 대한 DATEPARSE 함수의 형식 구문

추출에 DATEPARSE 함수를 사용하는 경우 Unicode Consortium을 통해 정의된 구문을 사용합니다.

다음 표에는 DATEPARSE 함수에서 지원되는 형식이 나와 있습니다.

<table class="table-plain"><colgroup><col class="Column-Column1"><col class="Column-Column1"><col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><th class="BodyE-Column1-Body1" style="font-weight: bold;">날짜 부분</th><th class="BodyE-Column1-Body1" style="font-weight: bold;">기호</th><th class="BodyE-Column1-Body1" style="font-weight: bold;">출력 예</th></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">연도</td><td class="BodyE-Column1-Body2"><p>yy</p><p>y, yyyy</p><p>Y</p></td><td class="BodyE-Column1-Body2"><p>26</p><p>2026</p><p>2026(주(1년 기준) 달력에 사용됨)</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">연도의 분기</td><td class="BodyE-Column1-Body1"><p>Q</p><p>QQ</p><p>QQQ</p><p>QQQQ</p></td><td class="BodyE-Column1-Body1"><p>2</p><p>02</p><p>Q2</p><p>2번째 분기</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">월</td><td class="BodyE-Column1-Body1"><p>M</p><p>MM</p><p>MMM</p><p>MMMM</p></td><td class="BodyE-Column1-Body1"><p>9</p><p>09</p><p>Sep</p><p>September</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">주(1년 기준)</td><td class="BodyE-Column1-Body2">w, ww</td><td class="BodyE-Column1-Body2">47</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">요일</td><td class="BodyE-Column1-Body2"><p>E, EE, EEE</p><p>EEEE</p><p>EEEEE</p></td><td class="BodyE-Column1-Body2"><p>Mon</p><p>Monday</p><p>M</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">일(매월)</td><td class="BodyE-Column1-Body1"><p>d</p><p>dd</p></td><td class="BodyE-Column1-Body1"><p>1, 15</p><p>01, 15</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">일(1년 기준)(1- 365)</td><td class="BodyE-Column1-Body2">D</td><td class="BodyE-Column1-Body2">23, 143</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2"><p>시간(1~12)</p></td><td class="BodyE-Column1-Body2"><p>h</p><p>hh</p></td><td class="BodyE-Column1-Body2"><p>8</p><p>08</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">시간(0~23)</td><td class="BodyE-Column1-Body2"><p>H</p><p>HH</p></td><td class="BodyE-Column1-Body2"><p>8</p><p>08</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">분</td><td class="BodyE-Column1-Body1"><p>m</p><p>mm</p></td><td class="BodyE-Column1-Body1"><p>8</p><p>08</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">분의 초</td><td class="BodyE-Column1-Body2"><p>s</p><p>ss</p></td><td class="BodyE-Column1-Body2"><p>5</p><p>05</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">소수 자릿수 초</td><td class="BodyE-Column1-Body1"><p>S</p><p>SS</p><p>SSS</p><p>SSSS</p></td><td class="BodyE-Column1-Body1"><p>2</p><p>23</p><p>235</p><p>2350</p></td></tr><tr class="Body-Body2"><td class="BodyB-Column1-Body2">하루 단위의 밀리초</td><td class="BodyB-Column1-Body2">A</td><td class="BodyB-Column1-Body2">34532</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">기간(am/pm 마커)</td><td class="BodyE-Column1-Body1">a, aa, aaa</td><td class="BodyE-Column1-Body1">AM, am, PM</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">표준 시간대</td><td class="BodyE-Column1-Body2"><p>z, zz, zzz</p><p>zzzz</p><p>Z, ZZ, ZZZ</p><p>ZZZZ</p></td><td class="BodyE-Column1-Body2"><p>PDT</p><p>Pacific Daylight Time</p><p>-0800</p><p>PST-08:00</p></td></tr></tbody></table>

보다 자세한 날짜 기호의 전체 목록에 대해서는 Unicode 페이지의 [국제 구성 요소에 대한 날짜 및 시간 형식 지정 개요(영문)](https://unicode-org.github.io/icu/userguide/format_parse/datetime/)를 참조하십시오.

**참고:** 일부 날짜 형식은 일부 데이터베이스 및 파일 형식에서 지원되지 않습니다.

### .hyper 추출의 날짜 형식에 대한 참고 사항

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;width: 80%;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">시간 단위</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">참고</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="http://unicode.org/reports/tr35/tr35-dates.html#dfst-era" target="_blank">시대</a></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">해당 없음</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="http://unicode.org/reports/tr35/tr35-dates.html#dfst-year" target="_blank">연도</a></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>"U"를 제외하고 모든 기호가 .hyper 추출에서 지원됩니다.</p><p><b>참고:</b></p><ul><li><p>음수 값은 기원전(BC) 연도를 나타냅니다.예를 들어 <code>DATEPARSE('y','-10'</code>은 기원전 11년 1월 1일을 반환하고 <code>DATEPARSE('y','-0')</code>은 기원전 1년 1월 1일을 반환합니다.</p></li><li><p>달력 연도 "y"로 작업하는 경우 패턴 "yy"는 연도의 하위 두 자리를 요청합니다.70보다 작은 숫자인 경우 DATEPARSE 함수는 2000+x를 연도로 반환합니다.70보다 크거나 같은 숫자인 경우 DATEPARSE 함수는 1900+x를 연도로 반환합니다.</p></li><li><p>"ISO 주 날짜" 기반 달력의 "Y"로 작업하는 경우 연도 전환은 주 경계에서 발생하며 달력 연도 전환과 다를 수 있습니다."Y" 지정은 ISO 연도-주 달력의 패턴 문자 "w"와 함께 사용됩니다.ISO&nbsp;주 날짜 시스템은 ISO&nbsp;8601 날짜 및 시간 표준의 일부인 윤주(leap week) 달력 시스템입니다."y"와 유사하게, "Y"의 음수 값은 기원전(BC) 연도를 나타냅니다.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="http://unicode.org/reports/tr35/tr35-dates.html#dfst-month" target="_blank">월</a></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>"I"를 제외하고 모든 기호가 .hyper 추출에서 지원됩니다.</p><p><b>참고:</b>&nbsp;</p><ul><li><p>월 지정은 일 숫자에 대한 "d"와 함께 사용됩니다.</p></li><li><p>ICU와 달리 .hyper 추출에서는 1~12의 값을 허용합니다.다른 값은 오류를 발생시킵니다.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="http://unicode.org/reports/tr35/tr35-dates.html#dfst-week" target="_blank">주</a></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>"W"를 제외하고 모든 기호가 .hyper 추출에서 지원됩니다.</p><p><b>참고:</b></p><ul><li><p>"w"로 작업할 경우 ICU와 달리 .hyper 추출은 유효한 주만 허용합니다.1년은 52주이거나 53주입니다(ISO&nbsp;8601).DATEPARSE 함수는 입력의 유효성을 확인합니다.예를 들어 2016년에는 53번째 주가 존재하지 않으므로 2016년 53번째 주에서 오류가 발생합니다.</p></li><li><p>"W"로 작업할 경우 ICU는 이 지정을 지원하지 않는 대신 9월의 첫 번째 월요일과 같은 날짜를 지원합니다.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="http://unicode.org/reports/tr35/tr35-dates.html#dfst-day" target="_blank">일</a></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>참고:</b></p><ul><li><p>"d"로 작업할 경우 ICU와 달리 .hyper 추출은 유효한 일 숫자만 허용합니다.예를 들어 2월 31일에서 오류가 발생합니다.</p></li><li><p>"D"로 작업할 경우 ICU와 달리 .hyper 추출은 유효한 일 숫자만 허용합니다.예를 들어 2017년의 366번째 일에서 오류가 발생합니다.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="http://unicode.org/reports/tr35/tr35-dates.html#dfst-hour" target="_blank">시간</a></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>.hyper 추출에서는 "h" 및 "H" 기호만 지원됩니다.</p><p><b>참고:</b></p><ul><li><p>"h"로 작업하는 경우 .hyper 추출은 이 필드에 음수 값을 허용하지 않습니다.음수 값은 오류를 발생시킵니다.</p></li><li><p>"H"로 작업하는 경우 .hyper 추출은 이 필드에 음수 값을 허용하지 않습니다.음수 값은 오류를 발생시킵니다.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="http://unicode.org/reports/tr35/tr35-dates.html#dfst-minute" target="_blank">분</a></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>참고</b>: ICU와 달리 .hyper 추출은 이 필드에 음수 값을 허용하지 않습니다.음수 값은 오류를 발생시킵니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="http://unicode.org/reports/tr35/tr35-dates.html#dfst-second" target="_blank">초</a></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>참고:</b>&nbsp;</p><ul><li><p>ICU와 달리 .hyper 추출은 이 필드에 음수 값을 허용하지 않습니다.음수 값은 오류를 발생시킵니다.</p></li><li>"S"로 작업하는 경우 <code>DATEPARSE('ss.SSSS', '12.3456')</code>은 1990-01-01 00:00:12:3456 AD를 반환합니다.</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="http://unicode.org/reports/tr35/tr35-dates.html#dfst-quarter" target="_blank">분기</a></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>참고</b>: ICU와 달리 .hyper 추출에서는 1~4의 값만 허용합니다.다른 모든 값은 오류를 유발합니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="http://unicode.org/reports/tr35/tr35-dates.html#dfst-weekday" target="_blank">요일</a></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>참고:</b>&nbsp;</p><ul><li><p>"e" 및 "ee"로 작업할 경우 ICU와 달리 .hyper 추출은 1~7의 값만 허용합니다.다른 모든 값은 오류를 유발합니다.</p></li><li><p>"c..cc"로 작업할 경우 ICU와 달리 .hyper 추출은 1~7의 값만 허용합니다.다른 모든 값은 오류를 유발합니다.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><a href="http://unicode.org/reports/tr35/tr35-dates.html#dfst-period" target="_blank">기간</a></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">해당 없음</td></tr></tbody></table>

## 이 섹션의 다른 문서