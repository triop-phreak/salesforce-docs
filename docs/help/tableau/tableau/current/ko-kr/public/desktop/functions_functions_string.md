---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6b9d80650a203938c93ab0e044796337e0911f9aa78a47bfb2b6afc445bd494d
title: 문자열 함수
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/functions_functions_string.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/functions_functions_string.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0d438dab3ccc2f5f56a61d47f3f0ff0613a63e414352430e0166c374f2634af8
description: Reference for Tableau string functions used to manipulate text data.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 문자열 함수

이 문서에서는 Tableau의 문자열 함수와 관련 사용법을 소개합니다. 또한 예제를 사용하여 문자열 계산을 만드는 방법을 보여 줍니다.

## 문자열 함수를 사용하는 이유

문자열 함수를 사용하여 문자열 데이터(예: 텍스트로 구성된 데이터)를 조작할 수 있습니다. Tableau는 문자열을 비교할 때 현재 ICU(International Components for Unicode) 라이브러리를 사용합니다. 문자열 정렬 및 비교 방법은 언어와 로캘에 기준을 둡니다. ICU는 언어 지원을 개선하기 위해 지속적으로 업데이트되므로 비주얼리제이션이 변경될 수 있습니다.

예를 들어 고객의 이름 및 성을 모두 포함하는 필드가 있다고 가정합니다. 한 멤버는 Jane Johnson입니다. 이 경우 문자열 함수를 사용하여 모든 고객의 성을 가져와 새 필드에 저장할 수 있습니다.

계산은 다음과 비슷한 모양입니다.

`SPLIT([Customer Name], ' ', 2)`

즉, `SPLIT('Jane Johnson' , ' ', 2) =` 'Johnson'입니다.

## 다른 텍스트 개념 숙지

문자열 함수에 속하지 않지만 관심을 가질 만한 다음 몇 가지 항목도 참조하십시오.

- [통합 문서 수준에서 서식 지정](https://help.tableau.com//current/pro/desktop/ko-kr/formatting_workbook.htm)
- [사용자 지정 글꼴 사용](https://help.tableau.com//current/pro/desktop/ko-kr/formatting_create_custom_fonts.htm)
- [필드 및 필드 레이블 서식 지정](https://help.tableau.com//current/pro/desktop/ko-kr/formatting_specific_fields.htm)

> [!TIP]
> 
> **팁**: 텍스트 필드를 사용한 작업에 대한 자세한 내용은 [텍스트 서식 지정](https://help.tableau.com/current/public/desktop/ko-kr/formatting_fonts_beta.htm) 및 관련 항목을 참조하십시오. 이 페이지에서 문자열 함수를 사용하면 표시 형식을 설정하는 것이 아니라 필드의 내용을 조작할 수 있습니다.

## Tableau에서 사용할 수 있는 문자열 함수

### ASCII

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ASCII(string)</code></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td><code>&lt;string&gt;</code>에서 첫 번째 문자의 ASCII 코드를 반환합니다.</td></tr><tr><td>예</td><td><pre>ASCII('A') = 65</pre></td></tr><tr><td>참고</td><td><code>CHAR</code> 함수의 반대입니다.</td></tr></tbody></table>

### CHAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>CHAR(number)</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td>ASCII 코드 <code>&lt;number&gt;</code>로 인코딩되는 문자를 반환합니다.</td></tr><tr><td>예</td><td><pre>CHAR(65) = 'A'</pre></td></tr><tr><td>참고</td><td><code>ASCII</code> 함수의 반대입니다.</td></tr></tbody></table>

### CONTAINS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>CONTAINS(string, substring)</code></td></tr><tr><td>출력</td><td>부울</td></tr><tr><td>정의</td><td>주어진 문자열에 지정한 부분 문자열이 포함되어 있으면 true를 반환합니다.</td></tr><tr><td>예</td><td><pre>CONTAINS("Calculation", "alcu") = true</pre></td></tr><tr><td>참고</td><td><p><a href="https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_additional.htm" target="_blank">추가 함수 설명서</a>에서 <a href="https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_logical.htm" target="_blank">논리 함수</a> <code>IN</code>과 지원되는 RegEx도 참조하십시오.</p><p>데이터 원본에 따라 CONTAINS는 대/소문자를 구분할 수도 있습니다. 즉, 일부 데이터 원본의 경우 <code>CONTAINS("Calculation", "ALCU") = false</code>이지만 <code>CONTAINS("Calculation", "alcu") = true</code>일 수 있습니다. 또한 <a href="#UPPER" class="xref">UPPER</a>, <a href="#LOWER" class="xref">LOWER</a> 및 <a href="#PROPER" class="xref">PROPER</a>를 참조하십시오.</p></td></tr></tbody></table>

### ENDSWITH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ENDSWITH(string, substring)</code></td></tr><tr><td>출력</td><td>부울</td></tr><tr><td>정의</td><td>주어진 문자열이 지정한 부분 문자열로 끝나면 true를 반환합니다. 후행 공백은 무시됩니다.</td></tr><tr><td>예</td><td><pre>ENDSWITH("Tableau", "leau") = true</pre></td></tr><tr><td>참고</td><td><a href="https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_additional.htm" target="_blank">추가 함수 설명서</a>에서 지원되는 RegEx도 참조하십시오.</td></tr></tbody></table>

### FIND

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>FIND(string, substring, [start])</code></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td><p>문자열에서 부분 문자열의 인덱스 위치를 반환하거나, 부분 문자열을 찾을 수 없으면 0을 반환합니다. 문자열에서 첫 번째 문자가 위치 1입니다.</p><p>선택적 숫자 인수 <code>start</code>를 추가하면 이 함수는 시작 위치 앞에 나타나는 부분 문자열의 인스턴스를 무시합니다.</p></td></tr><tr><td>예</td><td><pre>FIND("Calculation", "alcu") = 2</pre><pre>FIND("Calculation", "Computer") = 0</pre><pre xml:space="preserve">FIND("Calculation", "a", 3) = 7</pre><pre xml:space="preserve">FIND("Calculation", "a", 2) = 2</pre><pre xml:space="preserve">FIND("Calculation", "a", 8) = 0</pre></td></tr><tr><td>참고</td><td><a href="https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_additional.htm" target="_blank">추가 함수 설명서</a>에서 지원되는 RegEx도 참조하십시오.</td></tr></tbody></table>

### FINDNTH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>FINDNTH(string, substring, occurrence)</code></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td>문자열 내 부분 문자열에서 n번째 일치 항목의 위치를 반환합니다. 여기서, n은 occurrence 인수로 정의됩니다.</td></tr><tr><td>예</td><td><pre>FINDNTH("Calculation", "a", 2) = 7</pre></td></tr><tr><td>참고</td><td><p><code>FINDNTH</code>는 일부 데이터 원본에 사용할 수 없습니다.</p><p><a href="https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_additional.htm" target="_blank">추가 함수 설명서</a>에서 지원되는 RegEx도 참조하십시오.</p></td></tr></tbody></table>

### LEFT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>	LEFT(string, number)</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td>문자열의 가장 왼쪽에서 <code>&lt;number&gt;</code>개 문자를 반환합니다.</td></tr><tr><td>예</td><td><pre>LEFT("Matador", 4) = "Mata"</pre></td></tr><tr><td>참고</td><td>또한 <a href="#MID" class="xref">MID</a> 및 <a href="#RIGHT" class="xref">RIGHT</a>을 참조하십시오.</td></tr></tbody></table>

### LEN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>LEN(string)</code></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td>문자열의 길이를 반환합니다.</td></tr><tr><td>예</td><td><pre>LEN("Matador") = 7</pre></td></tr><tr><td>참고</td><td><a href="https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_spatial.htm" target="_blank">공간 함수</a> <code>LENGTH</code>와 혼동하지 마십시오.</td></tr></tbody></table>

### LOWER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>LOWER(string)</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td>제공된 <code>&lt;string&gt;</code>을 모두 소문자로 반환합니다.</td></tr><tr><td>예</td><td><pre>LOWER("ProductVersion") = "productversion"</pre></td></tr><tr><td>참고</td><td>또한 <a href="#UPPER" class="xref">UPPER</a> 및 <a href="#PROPER" class="xref">PROPER</a>을 참조하십시오.</td></tr></tbody></table>

### LTRIM

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>	LTRIM(string)</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td>모든 선행 공백을 제거하여 제공된 <code>&lt;string&gt;</code>을 반환합니다.</td></tr><tr><td>예</td><td><pre>LTRIM(" Matador ") = "Matador "</pre></td></tr><tr><td>참고</td><td><a href="#RTRIM" class="xref">RTRIM</a>도 참조하십시오.</td></tr></tbody></table>

### MAX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>MAX(expression)</code> 또는 <code>MAX(expr1, expr2)</code></td></tr><tr><td>출력</td><td>인수와 동일한 데이터 유형이거나, 인수의 일부가 null인 경우 <code>NULL&nbsp;</code>값이 출력됩니다.</td></tr><tr><td>정의</td><td><p>두 인수의 최대값을 반환합니다(두 인수가 동일한 데이터 유형이어야 함).</p><p><code>MAX</code> 함수를 단일 필드에 집계로 적용할 수도 있습니다.</p></td></tr><tr><td>예</td><td><pre xml:space="preserve">MAX(4,7) = 7<br>MAX(#3/25/1986#, #2/20/2021#) = #2/20/2021# <br>MAX([Name]) = "Zander"</pre></td></tr><tr><td>참고</td><td><p><b>문자열의 경우</b></p><p><code>MAX</code>는 일반적으로 사전순으로 마지막에 오는 값입니다.</p><p class="note">데이터베이스 데이터 원본의 경우 <code>MAX</code> 문자열 값은 데이터베이스가 해당 열에 정의한 정렬 순서에서 가장 높은 값을 찾습니다.</p><p><b>날짜의 경우</b></p><p>날짜의 경우 <code>MAX</code>는 가장 최근 날짜입니다. <code>MAX</code>가 집계인 경우 결과에 날짜 계층 구조가 없습니다. <code>MAX</code>가 비교인 경우 결과에 날짜 계층 구조가 유지됩니다.</p><p><b>집계 형식</b></p><p><code>MAX(expression)</code>는 집계 함수이며 단일 집계 결과를 반환합니다. 이는 비주얼리제이션에서 <code>AGG(expression)</code>와 같이 표시됩니다.</p><p><b>비교 형식</b></p><p><code>MAX(expr1, expr2)</code>는 두 값을 비교하여 행 수준 값을 반환합니다.</p><p><code><a href="#MIN" class="xref">MIN</a></code>도 참조하십시오.</p></td></tr></tbody></table>

### MID

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>(MID(string, start, [length])</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td><p>지정된 <code>start</code> 위치에서 시작하는 문자열을 반환합니다. 문자열에서 첫 번째 문자가 위치 1입니다.</p><p>선택적 숫자 인수 <code>length</code>를 추가하면 반환된 문자열에 문자 수만 포함됩니다.</p></td></tr><tr><td>예</td><td><pre>MID("Calculation", 2) = "alculation"</pre><pre>MID("Calculation", 2, 5) ="alcul"</pre></td></tr><tr><td>참고</td><td><a href="https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_additional.htm" target="_blank">추가 함수 설명서</a>에서 지원되는 RegEx도 참조하십시오.</td></tr></tbody></table>

### MIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>MIN(expression)</code> 또는 <code>MIN(expr1, expr2)</code></td></tr><tr><td>출력</td><td>인수와 동일한 데이터 유형이거나, 인수의 일부가 null인 경우 <code>NULL&nbsp;</code>값이 출력됩니다.</td></tr><tr><td>정의</td><td><p>두 인수의 최소값을 반환합니다(두 인수가 동일한 데이터 유형이어야 함).</p><p><code>MIN </code>함수를 단일 필드에 집계로 적용할 수도 있습니다.</p></td></tr><tr><td>예</td><td><pre xml:space="preserve">MIN(4,7) = 4<br>MIN(#3/25/1986#, #2/20/2021#) = #3/25/1986#<br>MIN([Name]) = "Abebi"</pre></td></tr><tr><td>참고</td><td><p><b>문자열의 경우</b></p><p><code>MIN</code>은 일반적으로 사전순으로 맨 처음 나타나는 값입니다.</p><p class="note">데이터베이스 데이터 원본의 경우 <code>MIN</code> 문자열 값은 데이터베이스가 해당 열에 정의한 정렬 순서에서 가장 낮은 값을 찾습니다.</p><p><b>날짜의 경우</b></p><p>날짜의 경우 <code>MIN</code>은 가장 이른 날짜입니다. <code>MIN</code>가 집계인 경우 결과에 날짜 계층 구조가 없습니다. <code>MIN</code>가 비교인 경우 결과에 날짜 계층 구조가 유지됩니다.</p><p><b>집계 형식</b></p><p><code>MIN(expression)</code>는 집계 함수이며 단일 집계 결과를 반환합니다. 이는 비주얼리제이션에서 <code>AGG(expression)</code>와 같이 표시됩니다.</p><p><b>비교 형식</b></p><p><code>MIN(expr1, expr2)</code>는 두 값을 비교하여 행 수준 값을 반환합니다.</p><p><code><a href="#MAX" class="xref">MAX</a></code>도 참조하십시오.</p></td></tr></tbody></table>

### PROPER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>PROPER(string)</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td><p>각 단어의 첫 글자를 대문자로 표시하고 나머지 글자를 소문자로 표시하도록 제공된 <code>&lt;string&gt;</code>을 반환합니다.</p></td></tr><tr><td>예</td><td><pre>PROPER("PRODUCT name") = "Product Name"</pre><pre>PROPER("darcy-mae") = "Darcy-Mae"</pre></td></tr><tr><td>참고</td><td><p>문장 부호와 같은 영숫자 외 문자와 공백은 구분 기호로 처리됩니다.</p><p>또한 <a href="#LOWER" class="xref">LOWER</a> 및 <a href="#UPPER" class="xref">UPPER</a>을 참조하십시오.</p></td></tr> <tr><td>데이터베이스 제한 사항</td><td>PROPER는 일부 플랫 파일과 추출에만 사용할 수 있습니다. PROPER를 지원하지 않는 데이터 원본에서 PROPER를 사용해야 하는 경우 추출을 사용하는 것이 좋습니다.</td></tr></tbody></table>

### REPLACE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>REPLACE(string, substring, replacement</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td><code>&lt;string&gt;</code>에서 <code>&lt;substring&gt;</code>을 검색하여 <code>&lt;replacement&gt;</code>로 바꿉니다. <code>&lt;substring&gt;</code>이 없으면 문자열이 변경되지 않습니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">REPLACE("Version 3.8", "3.8", "4x") = "Version 4x"</pre></td></tr><tr><td>참고</td><td><a href="https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_additional.htm" target="_blank">추가 함수 설명서</a>에서 <code>REGEXP_REPLACE</code>도 참조하십시오.</td></tr></tbody></table>

### RIGHT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>RIGHT(string, number)</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td>문자열의 가장 오른쪽에서 <code>&lt;number&gt;</code>개 문자를 반환합니다.</td></tr><tr><td>예</td><td><pre>RIGHT("Calculation", 4) = "tion"</pre></td></tr><tr><td>참고</td><td>또한 <a href="#LEFT" class="xref">LEFT</a> 및 <a href="#MID" class="xref">MID</a>을 참조하십시오.</td></tr></tbody></table>

### RTRIM

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>RTRIM(string)</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td>모든 후행 공백을 제거하여 제공된 <code>&lt;string&gt;</code>을 반환합니다.</td></tr><tr><td>예</td><td><pre>RTRIM(" Calculation ") = " Calculation"</pre></td></tr><tr><td>참고</td><td>또한 <a href="#LTRIM" class="xref">LTRIM</a> 및 <a href="#TRIM" class="xref">TRIM</a>을 참조하십시오.</td></tr></tbody></table>

### SPACE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>SPACE(number)</code></td></tr><tr><td>출력</td><td>문자열(특히 공백)</td></tr><tr><td>정의</td><td>지정된 숫자만큼 반복된 공백으로 구성된 문자열을 반환합니다.</td></tr><tr><td>예</td><td><pre>SPACE(2) = "  "</pre></td></tr></tbody></table>

### SPLIT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>SPLIT(string, delimiter, token number)</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td>구분 기호 문자를 사용하여 문자열을 토큰 시퀀스로 분할하는 방식으로 문자열에서 부분 문자열을 반환합니다.</td></tr><tr><td>예</td><td><pre>SPLIT ("a-b-c-d", "-", 2) = "b"</pre><pre>SPLIT ("a|b|c|d", "|", -2) = "c"</pre></td></tr><tr><td>참고</td><td><p>문자열은 구분 기호와 토큰이 교대로 나타나는 형식으로 해석됩니다. 따라서 구분 문자가 '<code>-</code>'인 문자열 <code>abc-defgh-i-jkl</code>의 경우 토큰은 (1) <code>abc</code>, (2) <code>defgh</code>, (3) <code>i</code> 및 (4) <code>jlk</code>입니다.</p><p><code>SPLIT</code>는 토큰 번호에 해당하는 토큰을 반환합니다. 토큰 번호가 양수인 경우 토큰은 문자열의 왼쪽 끝에서부터 계산되고, 토큰 번호가 음수인 경우 토큰은 오른쪽에서부터 계산됩니다.</p><p><a href="https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_additional.htm" target="_blank">추가 함수 설명서</a>에서 지원되는 REGEX도 참조하십시오.</p></td></tr><tr><td>데이터베이스 제한 사항</td><td><p>분할 및 사용자 지정 분할 명령을 사용할 수 있는 데이터 원본 유형은 Tableau 데이터 추출, Microsoft Excel, 텍스트 파일, PDF 파일, Salesforce, OData, Microsoft Azure Market Place, Google 애널리틱스, Vertica, Oracle, MySQL, PostgreSQL, Teradata, Amazon Redshift, Aster Data, Google Big Query, Cloudera Hadoop Hive, Hortonworks Hive 및 Microsoft SQL Server입니다.</p><p>일부 데이터 원본은 문자열 분할에 제한이 있습니다. 이 항목 뒷부분의 SPLIT 함수 제한 사항을 참조하십시오.</p></td></tr></tbody></table>

### STARTSWITH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>STARTSWITH(string, substring)</code></td></tr><tr><td>출력</td><td>부울</td></tr><tr><td>정의</td><td><code>string</code>이 <code>substring</code>으로 시작하면 true를 반환합니다. 선행 공백은 무시됩니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">STARTSWITH("Matador, "Ma") = TRUE</pre></td></tr><tr><td>참고</td><td><a href="https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_additional.htm" target="_blank">추가 함수 설명서</a>에서 <a href="#CONTAINS" class="xref">CONTAINS</a>와 지원되는 REGEX도 참조하십시오.</td></tr></tbody></table>

### TRIM

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>TRIM(string)</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td>선행 공백과 후행 공백이 모두 제거된 <code>&lt;string&gt;</code>을 반환합니다.</td></tr><tr><td>예</td><td><pre>TRIM(" Calculation ") = "Calculation"</pre></td></tr><tr><td>참고</td><td>또한 <a href="#LTRIM" class="xref">LTRIM</a> 및 <a href="#RTRIM" class="xref">RTRIM</a>을 참조하십시오.</td></tr></tbody></table>

### UPPER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>UPPER(string)</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td>제공된 <code>&lt;string&gt;</code>을 모두 대문자로 반환합니다.</td></tr><tr><td>예</td><td><pre>UPPER("Calculation") = "CALCULATION"</pre></td></tr><tr><td>참고</td><td>또한 <a href="#PROPER" class="xref">PROPER</a> 및 <a href="#LOWER" class="xref">LOWER</a>을 참조하십시오.</td></tr></tbody></table>  

## 문자열 계산 만들기

아래의 단계를 수행하여 문자열 계산을 만드는 방법을 배워 보십시오.

1. Tableau Desktop에서 Tableau와 함께 제공된 **샘플 – 슈퍼스토어**라는 저장된 데이터 원본에 연결합니다.
2. 워크시트로 이동합니다.
3. **데이터** 패널의 차원에서 Order ID를 행 선반에 끌어 놓습니다.
    
    ![한 열에 주문 ID 목록이 들어 있는 스프레드시트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/stringfunctions1.png)
    
    모든 Order ID에는 국가(예: CA 및 US), 연도(2011) 및 주문 번호(100006)에 대한 값이 포함됩니다. 이 예제에서는 필드에서 주문 번호만 가져오는 계산을 만듭니다.
4. 분석 > 계산된 필드 만들기를 선택합니다.
5. 계산 에디터가 열리면 다음을 수행합니다.

- 계산된 필드의 이름을 **Order ID Numbers**로 지정합니다.
- 다음 수식을 입력합니다.
    
    `RIGHT([Order ID], 6)`
    
    이 수식은 문자열의 오른쪽부터 지정된 자릿수(6)를 가져와서 새 필드에 저장합니다.
    
    즉, `RIGHT('CA-2011-100006' , 6)` = '100006'입니다.
- 작업을 마쳤으면 **확인**을 클릭합니다.
    
    새 계산된 필드가 **데이터** 패널의 **차원** 아래에 나타납니다. 다른 필드와 마찬가지로, 하나 이상의 비주얼리제이션에서 이 필드를 사용할 수 있습니다.

7. **데이터** 패널에서 Order ID Numbers를 행 선반에 끌어 놓습니다. 필드를 Order ID 오른쪽에 배치합니다.
    
    이제 필드가 어떻게 달라지는지 확인합니다.
    
    ![한 열에 주문 ID 목록이 들어 있는 스프레드시트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/stringfunctions2.png)

## 데이터 원본별 SPLIT 제한 사항

일부 데이터 원본은 문자열 분할에 제한이 있습니다. 다음 표에서는 음수 토큰 번호(오른쪽부터 분할)를 지원하는 데이터 원본과 데이터 원본에 따라 허용되는 분할 수에 제한이 있는지 여부를 보여 줍니다.

이러한 데이터 원본에서는 음수 토큰 번호가 지정되어 다른 데이터 원본에서는 유효한 `SPLIT` 함수가 다음 오류를 반환합니다. _"오른쪽부터 분할하는 기능은 데이터 원본에서 지원되지 않습니다."_

<table class="table--plain"><colgroup></colgroup><tbody><tr><td><b>데이터 원본</b></td><td><b>왼쪽/오른쪽 제약 조건</b></td><td><b>최대 분할 수</b></td><td><b>버전 제한</b></td></tr><tr><td style="font-weight: bold;">Tableau 데이터 추출</td><td>둘 다</td><td>제한 없음</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">Microsoft Excel</td><td>둘 다</td><td>제한 없음</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">텍스트 파일</td><td>둘 다</td><td>제한 없음</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">Salesforce</td><td>둘 다</td><td>제한 없음</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">OData</td><td>둘 다</td><td>제한 없음</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">Google 애널리틱스</td><td>둘 다</td><td>제한 없음</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">Tableau 데이터 서버</td><td>둘 다</td><td>제한 없음</td><td>버전 9.0에서 지원됩니다.</td></tr><tr><td style="font-weight: bold;">Vertica</td><td>왼쪽만</td><td>10</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">Oracle</td><td>왼쪽만</td><td>10</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">MySQL</td><td>둘 다</td><td>10</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">PostgreSQL</td><td>9.0 이전 버전에서는 왼쪽만, 9.0 이상 버전에서는 둘 다</td><td>10</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">Teradata</td><td>왼쪽만</td><td>10</td><td>버전 14 이상</td></tr><tr><td style="font-weight: bold;">Amazon Redshift</td><td>왼쪽만</td><td>10</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">Aster Database</td><td>왼쪽만</td><td>10</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">Google BigQuery</td><td>왼쪽만</td><td>10</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">Hortonworks Hadoop Hive</td><td>왼쪽만</td><td>10</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">Cloudera Hadoop</td><td>왼쪽만</td><td>10</td><td>Impala는 버전 2.3.0부터 지원됩니다.</td></tr><tr><td style="font-weight: bold;">Microsoft SQL Server</td><td>둘 다</td><td>10</td><td>2008 이상</td></tr></tbody></table>

## 참고 항목

[Tableau의 함수](https://help.tableau.com/current/public/desktop/ko-kr/functions.htm)

[Tableau 함수(사전순)](https://help.tableau.com/current/public/desktop/ko-kr/functions_all_alphabetical.htm)

[Tableau 함수(범주별)](https://help.tableau.com/current/public/desktop/ko-kr/functions_all_categories.htm)

[Tableau에서 계산 작성](https://help.tableau.com/current/public/desktop/ko-kr/functions_operators.htm)