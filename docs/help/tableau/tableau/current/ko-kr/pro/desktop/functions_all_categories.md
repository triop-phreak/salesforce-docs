---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 33a667869527d4b993fca56608d5228e39cb2ccdecbb42932650052418260a4b
title: 모든 함수(범주순)
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/functions_all_categories.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/functions_all_categories.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a756102ab94f956871203a0ef4aff077eb753a48eac01834d55e6dc475a1c8c1
description: Reference of all Tableau calculation functions organized by category.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau 함수(범주별)

이 참조의 Tableau 함수는 범주순으로 정렬됩니다. 범주를 클릭하여 함수를 찾아봅니다. 또는 Ctrl+F(Mac의 경우 Command-F)를 눌러 검색 상자를 열고 특정 함수에 대한 페이지를 검색합니다.

숫자 함수

### ABS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ABS(number)</code></td></tr><tr><td>출력</td><td>숫자(양수)</td></tr><tr><td>정의</td><td>주어진 <code>&lt;number&gt;</code>의 절대값을 반환합니다.</td></tr><tr><td>예</td><td><pre>ABS(-7) = 7<br>ABS([Budget Variance])</pre><p>두 번째 예에서는 Budget Variance 필드에 포함된 모든 숫자에 대해 절대값을 반환합니다.</p></td></tr><tr><td>참고</td><td><code><a href="#SIGN" class="xref">SIGN</a></code>도 참조하십시오.</td></tr></tbody></table>

### ACOS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ACOS(number)</code></td></tr><tr><td>출력</td><td>숫자(라디언 단위의 각도)</td></tr><tr><td>정의</td><td>주어진 <code>&lt;number&gt;</code>의 아크코사인(각도)을 반환합니다.</td></tr><tr><td>예</td><td><pre>ACOS(-1) = 3.14159265358979</pre></td></tr><tr><td>참고</td><td>역함수 <code><a href="#COS" class="xref">COS</a></code>는 라디언 단위의 각도를 인수로 사용하고 코사인을 반환합니다.</td></tr></tbody></table>

### ASIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ASIN(number)</code></td></tr><tr><td>출력</td><td>숫자(라디언 단위의 각도)</td></tr><tr><td>정의</td><td>주어진 <code>&lt;number&gt;</code>의 아크사인(각도)을 반환합니다.</td></tr><tr><td>예</td><td><pre>ASIN(1) = 1.5707963267949</pre></td></tr><tr><td>참고</td><td>역함수 <code><a href="#SIN" class="xref">SIN</a></code>은 라디언 단위의 각도를 인수로 사용하고 사인을 반환합니다.</td></tr></tbody></table>

### ATAN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ATAN(number)</code></td></tr><tr><td>출력</td><td>숫자(라디언 단위의 각도)</td></tr><tr><td>정의</td><td>주어진 <code>&lt;number&gt;</code>의 아크탄젠트(각도)를 반환합니다.</td></tr><tr><td>예</td><td><pre>ATAN(180) = 1.5652408283942</pre></td></tr><tr><td>참고</td><td><p>역함수 <code>TAN</code>은 라디언 단위의 각도를 인수로 사용하고 탄젠트를 반환합니다.</p><p>또한 <code><a href="#ATAN2" class="xref">ATAN2</a></code> 및 <code><a href="#COT" class="xref">COT</a></code>를 참조하십시오.</p></td></tr></tbody></table>

### ATAN2

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ATAN2(y number, x number)</code></td></tr><tr><td>출력</td><td>숫자(라디언 단위의 각도)</td></tr><tr><td>정의</td><td>두 숫자(x와 y) 사이의 아크탄젠트(각도)를 반환합니다. 결과는 라디언 단위입니다. 결과는 라디언 단위입니다.</td></tr><tr><td>예</td><td><pre>ATAN2(2, 1) = 1.10714871779409</pre></td></tr><tr><td>참고</td><td>또한 <code><a href="#ATAN" class="xref">ATAN</a></code>, <code><a href="#TAN" class="xref">TAN</a></code> 및 <code><a href="#COT" class="xref">COT</a></code>를 참조하십시오.</td></tr></tbody></table>

### CEILING

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>CEILING(number)</code></td></tr><tr><td>출력</td><td>정수</td></tr><tr><td>정의</td><td>같거나 더 큰 값의 가장 근접한 <code>&lt;number&gt;</code>로 반올림/반내림합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">CEILING(2.1) = 3</pre></td></tr><tr><td>참고</td><td>또한 <code><a href="#FLOOR" class="xref">FLOOR</a></code> 및 <code><a href="#ROUND" class="xref">ROUND</a></code>를 참조하십시오.</td></tr><tr><td>데이터베이스 제한 사항</td><td><p><code>CEILING</code>은 Microsoft Excel, 텍스트 파일, 통계 파일, 게시된 데이터 원본, Amazon EMR Hadoop Hive, Amazon Redshift, Cloudera Hadoop, DataStax Enterprise, Google Analytics, Google BigQuery, Hortonworks Hadoop Hive, MapR&nbsp;Hadoop Hive, Microsoft SQL Server, Salesforce, Spark SQL 등의 커넥터를 통해 사용할 수 있습니다.</p></td></tr></tbody></table>

### COS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>COS(number)</code><p>숫자 인수는 라디언 단위의 각도입니다.</p></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td>각도의 코사인을 반환합니다.</td></tr><tr><td>예</td><td><pre>COS(PI( ) /4) = 0.707106781186548</pre></td></tr><tr><td>참고</td><td><p>역함수 <code><a href="#ACOS" class="xref">ACOS</a></code>는 코사인을 인수로 사용하고 각도를 라디언으로 반환합니다.</p><p><code><a href="#PI" class="xref">PI</a></code>도 참조하십시오. 각도를 도에서 라디언으로 변환하려면 <code><a href="#RADIANS" class="xref">RADIANS</a></code>를 사용하십시오.</p></td></tr></tbody></table>

### COT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>COT(number)</code><p>숫자 인수는 라디언 단위의 각도입니다.</p></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td>각도의 코탄젠트를 반환합니다.</td></tr><tr><td>예</td><td><pre>COT(PI( ) /4) = 1</pre></td></tr><tr><td>참고</td><td>또한 <code><a href="#ATAN" class="xref">ATAN</a></code>, <code><a href="#TAN" class="xref">TAN</a></code> 및 <code><a href="#PI" class="xref">PI</a></code>를 참조하십시오. 각도를 도에서 라디언으로 변환하려면 <code><a href="#RADIANS" class="xref">RADIANS</a></code>를 사용하십시오.</td></tr></tbody></table>

### DEGREES

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>DEGREES(number)</code><p>숫자 인수는 라디언 단위의 각도입니다.</p></td></tr><tr><td>출력</td><td>숫자(도)</td></tr><tr><td>정의</td><td>각도를 라디언에서 도 단위로 변환합니다.</td></tr><tr><td>예</td><td><pre>DEGREES(PI( )/4) = 45.0</pre></td></tr><tr><td>참고</td><td><p>역함수 <code><a href="#RADIANS" class="xref">RADIANS</a></code>는 도 단위의 각도를 라디언 단위의 각도로 반환합니다.</p><p><code><a href="#PI" class="xref">PI</a>()</code>도 참조하십시오.</p></td></tr></tbody></table>

### DIV

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>DIV(integer1, integer2)</code></td></tr><tr><td>출력</td><td>정수</td></tr><tr><td>정의</td><td><code>&lt;integer1&gt;</code>을 <code>&lt;integer2&gt;</code>로 나누는 나누기 연산의 정수 부분을 반환합니다.</td></tr><tr><td>예</td><td><pre>DIV(11,2) = 5</pre></td></tr></tbody></table>

### EXP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>EXP(number)</code></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td>주어진 <code>&lt;number&gt;</code>를 지수로 한 e의 거듭제곱을 반환합니다.</td></tr><tr><td>예</td><td><pre>EXP(2) = 7.389<br>EXP(-[Growth Rate]*[Time])</pre></td></tr><tr><td>참고</td><td><code><a href="#LN" class="xref">LN</a></code>도 참조하십시오.</td></tr></tbody></table>

### FLOOR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>FLOOR(number)</code></td></tr><tr><td>출력</td><td>정수</td></tr><tr><td>정의</td><td>같거나 더 적은 값의 가장 근접한 <code>&lt;number&gt;</code>로 반올림/반내림합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">FLOOR(7.9) = 7</pre></td></tr><tr><td>참고</td><td>또한 <code><a href="#CEILING" class="xref">CEILING</a></code> 및 <code><a href="#ROUND" class="xref">ROUND</a></code>를 참조하십시오.</td></tr><tr><td>데이터베이스 제한 사항</td><td><p><code>FLOOR</code>는 Microsoft Excel, 텍스트 파일, 통계 파일, 게시된 데이터 원본, Amazon EMR Hadoop Hive, Cloudera Hadoop, DataStax Enterprise, Google Analytics, Google BigQuery, Hortonworks Hadoop Hive, MapR&nbsp;Hadoop Hive, Microsoft SQL Server, Salesforce, Spark SQL 등의 커넥터를 통해 사용할 수 있습니다.</p></td></tr></tbody></table>

### HEXBINX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>HEXBINX(number, number)</code></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td>x, y 좌표를 가장 가까운 육방정계 구간차원의 x 좌표로 매핑합니다. 구간차원의 측면 길이는 1이므로 입력에 적절한 배율을 적용해야 합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">HEXBINX([Longitude]*2.5, [Latitude]*2.5)</pre></td></tr><tr><td>참고</td><td><code>HEXBINX </code>및 <code><a href="#HEXBINY" class="xref">HEXBINY</a></code>는 육방정계 구간차원을 위한 구간 지정 및 그리기 함수입니다. 육방정계 구간차원은 지도와 같은 x/y 평면에서 데이터를 시각화할 수 있는 효율적이고 세련된 옵션입니다. 구간차원이 육방정계이므로 각 구간차원은 원으로 근사화되고 데이터 요소부터 구간차원 중심까지의 거리 변동이 최소화됩니다. 따라서 클러스터링이 더욱 정확해지고 많은 정보를 제공하게 됩니다.</td></tr></tbody></table>

### HEXBINY

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>HEXBINY(number, number)</code></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td>x, y 좌표를 가장 가까운 육방정계 구간차원의 y 좌표로 매핑합니다. 구간차원의 측면 길이는 1이므로 입력에 적절한 배율을 적용해야 합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">HEXBINY([Longitude]*2.5, [Latitude]*2.5)</pre></td></tr><tr><td>참고</td><td><code><a href="#HEXBINX" class="xref">HEXBINX</a></code>도 참조하십시오.</td></tr></tbody></table>

### LN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>LN(number)</code></td></tr><tr><td>출력</td><td><p>숫자</p><p>인수가 0보다 작거나 같은 경우 출력은 <code>Null</code>입니다.</p></td></tr><tr><td>정의</td><td><code>&lt;number&gt;</code>의 자연 로그를 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">LN(50) = 3.912023005</pre></td></tr><tr><td>참고</td><td>또한 <code><a href="#EXP" class="xref">EXP</a></code> 및 <code><a href="#LOG" class="xref">LOG</a></code>를 참조하십시오.</td></tr></tbody></table>

### LOG

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>LOG(number, [base])</code><p>선택적 기본 인수가 없으면 밑수 10이 사용됩니다.</p></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td>주어진 밑에 대한 숫자의 로그를 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">LOG(16,4) = 2</pre></td></tr><tr><td>참고</td><td><code><a href="#POWER" class="xref">POWER</a></code> <code><a href="#LN" class="xref">LN</a></code>도 참조하십시오.</td></tr></tbody></table>

### MAX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>MAX(expression)</code> 또는 <code>MAX(expr1, expr2)</code></td></tr><tr><td>출력</td><td>인수와 동일한 데이터 유형이거나, 인수의 일부가 null인 경우 <code>NULL&nbsp;</code>값이 출력됩니다.</td></tr><tr><td>정의</td><td><p>두 인수의 최대값을 반환합니다(두 인수가 동일한 데이터 유형이어야 함).</p><p><code>MAX</code> 함수를 단일 필드에 집계로 적용할 수도 있습니다.</p></td></tr><tr><td>예</td><td><pre xml:space="preserve">MAX(4,7) = 7<br>MAX(#3/25/1986#, #2/20/2021#) = #2/20/2021# <br>MAX([Name]) = "Zander"</pre></td></tr><tr><td>참고</td><td><p><b>문자열의 경우</b></p><p><code>MAX</code>는 일반적으로 사전순으로 마지막에 오는 값입니다.</p><p class="note">데이터베이스 데이터 원본의 경우 <code>MAX</code> 문자열 값은 데이터베이스가 해당 열에 정의한 정렬 순서에서 가장 높은 값을 찾습니다.</p><p><b>날짜의 경우</b></p><p>날짜의 경우 <code>MAX</code>는 가장 최근 날짜입니다. <code>MAX</code>가 집계인 경우 결과에 날짜 계층 구조가 없습니다. <code>MAX</code>가 비교인 경우 결과에 날짜 계층 구조가 유지됩니다.</p><p><b>집계 형식</b></p><p><code>MAX(expression)</code>는 집계 함수이며 단일 집계 결과를 반환합니다. 이는 비주얼리제이션에서 <code>AGG(expression)</code>와 같이 표시됩니다.</p><p><b>비교 형식</b></p><p><code>MAX(expr1, expr2)</code>는 두 값을 비교하여 행 수준 값을 반환합니다.</p><p><code><a href="#MIN" class="xref">MIN</a></code>도 참조하십시오.</p></td></tr></tbody></table>

### MIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>MIN(expression)</code> 또는 <code>MIN(expr1, expr2)</code></td></tr><tr><td>출력</td><td>인수와 동일한 데이터 유형이거나, 인수의 일부가 null인 경우 <code>NULL&nbsp;</code>값이 출력됩니다.</td></tr><tr><td>정의</td><td><p>두 인수의 최소값을 반환합니다(두 인수가 동일한 데이터 유형이어야 함).</p><p><code>MIN </code>함수를 단일 필드에 집계로 적용할 수도 있습니다.</p></td></tr><tr><td>예</td><td><pre xml:space="preserve">MIN(4,7) = 4<br>MIN(#3/25/1986#, #2/20/2021#) = #3/25/1986#<br>MIN([Name]) = "Abebi"</pre></td></tr><tr><td>참고</td><td><p><b>문자열의 경우</b></p><p><code>MIN</code>은 일반적으로 사전순으로 맨 처음 나타나는 값입니다.</p><p class="note">데이터베이스 데이터 원본의 경우 <code>MIN</code> 문자열 값은 데이터베이스가 해당 열에 정의한 정렬 순서에서 가장 낮은 값을 찾습니다.</p><p><b>날짜의 경우</b></p><p>날짜의 경우 <code>MIN</code>은 가장 이른 날짜입니다. <code>MIN</code>가 집계인 경우 결과에 날짜 계층 구조가 없습니다. <code>MIN</code>가 비교인 경우 결과에 날짜 계층 구조가 유지됩니다.</p><p><b>집계 형식</b></p><p><code>MIN(expression)</code>는 집계 함수이며 단일 집계 결과를 반환합니다. 이는 비주얼리제이션에서 <code>AGG(expression)</code>와 같이 표시됩니다.</p><p><b>비교 형식</b></p><p><code>MIN(expr1, expr2)</code>는 두 값을 비교하여 행 수준 값을 반환합니다.</p><p><code><a href="#MAX" class="xref">MAX</a></code>도 참조하십시오.</p></td></tr></tbody></table>

### PI

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>PI()</code></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td>숫자 상수 pi 3.14159...를 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">PI()&nbsp;= 3.14159</pre></td></tr><tr><td>참고</td><td>입력이 라디언 단위인 삼각 함수에 유용합니다. <code><a href="#RADIANS" class="xref">RADIANS</a></code>도 참조하십시오.</td></tr></tbody></table>

### POWER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>POWER(number, power)</code></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td><code>&lt;number&gt;</code>를 지정한 지수의 <code>&lt;power&gt;</code>로 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">POWER(5,3) = 125<br>POWER([Temperature], 2)</pre></td></tr><tr><td>참고</td><td><code>5^3 = POWER(5,3) = 125</code>와 같이 ^ 기호를 사용할 수도 있습니다.<p>또한 <code><a href="#EXP" class="xref">EXP</a></code>, <code><a href="#LOG" class="xref">LOG</a></code> 및 <code><a href="#SQUARE" class="xref">SQUARE</a></code>를 참조하십시오.</p></td></tr></tbody></table>

### RADIANS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>RADIANS(number)</code></td></tr><tr><td>출력</td><td>숫자(라디언 단위의 각도)</td></tr><tr><td>정의</td><td>주어진 <code>&lt;number&gt;</code>를 각도에서 라디언 단위로 변환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">RADIANS(180) = 3.14159</pre></td></tr><tr><td>참고</td><td>역함수 <code><a href="#DEGREES" class="xref">DEGREES</a></code>는 라디언 단위의 각도를 도 단위의 각도로 반환합니다.</td></tr></tbody></table>

### ROUND

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ROUND(number, [decimals])</code></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td><p><code>&lt;number&gt;</code>를 지정한 자릿수로 반올림/반내림합니다.</p><p>선택적 <code>decimals</code> 인수는 최종 결과에 포함할 소수 자릿수를 지정합니다. <code>decimals</code>가 생략되면 숫자가 가장 근접한 정수로 반올림/반내림됩니다.</p></td></tr><tr><td>예</td><td><pre xml:space="preserve">ROUND(1/3, 2) = 0.33</pre></td></tr><tr><td>참고</td><td><p>SQL Server 등의 일부 데이터베이스에서는 음수 길이를 지정할 수 있습니다. 여기서 -1을 지정하면 숫자가 10 단위로 반올림되고 -2를 지정하면 100 단위로 반올림됩니다. 모든 데이터베이스에 적용되는 것은 아닙니다. 예를 들어 Excel 또는 Access에는 적용되지 않습니다.</p><blockquote><p>[!TIP]</p><p><b>팁</b>: <code>ROUND</code>를 사용하는 경우 숫자의 기초 부동 소수점 표현으로 인한 문제가 발생할 수 있습니다. 예를 들어 9.405가 9.40으로 반올림됩니다. 따라서 반올림을 사용하는 대신 원하는 소수점 자릿수로 <a href="https://help.tableau.com/current/pro/desktop/ko-kr/formatting_specific_numbers.htm">숫자 서식을 지정</a>하는 것이 좋을 수 있습니다. 9.405를 소수점 두 자리로 지정하면 예상한 9.41이 반환됩니다.</p></blockquote><p>또한 <code><a href="#CEILING" class="xref">CEILING</a></code> 및 <code><a href="#FLOOR" class="xref">FLOOR</a></code>를 참조하십시오.</p></td></tr></tbody></table>

### SIGN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>SIGN(number)</code></td></tr><tr><td>출력</td><td>-1, 0 또는 1</td></tr><tr><td>정의</td><td><code>&lt;number&gt;</code>의 부호를 반환합니다. 가능한 반환 값은 숫자가 음수이면 -1이고, 숫자가 0이면 0이고, 숫자가 양수이면 1입니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">SIGN(AVG(Profit)) = -1</pre></td></tr><tr><td>참고</td><td><code><a href="#ABS" class="xref">ABS</a></code>도 참조하십시오.</td></tr></tbody></table>

### SIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>SIN(number)</code><p>숫자 인수는 라디언 단위의 각도입니다.</p></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td>각도의 사인을 반환합니다.</td></tr><tr><td>예</td><td><pre>SIN(0) = 1.0<br>SIN(PI( )/4) = 0.707106781186548</pre></td></tr><tr><td>참고</td><td><p>역함수 <code><a href="#ASIN" class="xref">ASIN</a></code>는 사인을 인수로 사용하고 각도를 라디언으로 반환합니다.</p><p><code><a href="#PI" class="xref">PI</a></code>도 참조하십시오. 각도를 도에서 라디언으로 변환하려면 <code><a href="#RADIANS" class="xref">RADIANS</a></code>를 사용하십시오.</p></td></tr></tbody></table>

### SQRT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>SQRT(number)</code></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td><code>&lt;number&gt;</code>의 제곱근을 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">SQRT(25) = 5</pre></td></tr><tr><td>참고</td><td><code><a href="#SQUARE" class="xref">SQUARE</a></code>도 참조하십시오.</td></tr></tbody></table>

### SQUARE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>SQUARE(number)</code></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td><code>&lt;number&gt;</code>의 제곱을 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">SQUARE(5) = 25</pre></td></tr><tr><td>참고</td><td>또한 <code><a href="#SQRT" class="xref">SQRT</a></code> 및 <code><a href="#POWER" class="xref">POWER</a></code>를 참조하십시오.</td></tr></tbody></table>

### TAN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>TAN(number)</code><p>숫자 인수는 라디언 단위의 각도입니다.</p></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td>각도의 탄젠트를 반환합니다.</td></tr><tr><td>예</td><td><pre>TAN(PI ( )/4) = 1.0</pre></td></tr><tr><td>참고</td><td>또한 <code><a href="#ATAN" class="xref">ATAN</a></code>, <code><a href="#ATAN2" class="xref">ATAN2</a></code>,<code><a href="#COT" class="xref">COT</a></code> 및 <code><a href="#PI" class="xref">PI</a></code>를 참조하십시오. 각도를 도에서 라디언으로 변환하려면 <code><a href="#RADIANS" class="xref">RADIANS</a></code>를 사용하십시오.</td></tr></tbody></table>

### ZN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ZN(expression)</code></td></tr><tr><td>출력</td><td>임의 값 또는 o</td></tr><tr><td>정의</td><td><p>null이 아니면 <code>&lt;expression&gt;</code>을 반환하고, null이면 0을 반환합니다.</p><p>이 함수를 사용하여 null 값을 0으로 바꿉니다.</p></td></tr><tr><td>예</td><td><pre xml:space="preserve">ZN(Grade) = 0</pre></td></tr><tr><td>참고</td><td>이는 계산에 Null이 포함될 수 있는 필드를 사용할 때 매우 유용한 함수입니다. 필드를 <code>ZN</code>으로 묶으면 Null로 계산하여 발생하는 오류를 방지할 수 있습니다.</td></tr></tbody></table>

문자열 함수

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

날짜 함수

**참고**: 날짜 함수에서는 구성되어 있는 회계 연도 시작을 고려하지 않습니다. [회계 날짜](https://help.tableau.com/current/pro/desktop/ko-kr/dates_fiscal.htm)를 참조하십시오.

### DATE

인식할 수 있는 형식의 문자열 및 숫자 식을 날짜로 변경하는 형식 변환 함수입니다.

<table class="table--plain"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>DATE(expression)</code></td></tr><tr><td>출력</td><td>날짜</td></tr><tr><td>정의</td><td>숫자, 문자열 또는 날짜 <code>&lt;expression&gt;</code>이 주어진 날짜를 반환합니다.</td></tr><tr><td>예</td><td><pre>DATE([Employee Start Date])</pre><pre>DATE("September 22, 2018") </pre><pre xml:space="preserve">DATE("9/22/2018")</pre><pre>DATE(#2018-09-22 14:52#)</pre></td></tr><tr><td>참고</td><td><p><code><a href="#DATEPARS" class="xref">DATEPARSE</a></code>와 달리 <code>DATE</code>는 다양한 표준 날짜 형식을 자동으로 인식하므로 패턴을 제공할 필요가 없습니다. 그러나 <code>DATE</code>가 입력을 인식하지 못하면 <code>DATEPARSE</code>를 사용하여 형식을 지정해 보십시오.</p><p><code><a href="#MAKEDATE" class="xref">MAKEDATE</a></code>도 비슷한 함수이지만 <code>MAKEDATE</code>에는 연도, 월, 일에 대한 숫자 값을 입력해야 합니다.</p></td></tr></tbody></table>

### DATEADD

시작 날짜에 지정된 수의 날짜 부분(월, 일 등)을 추가합니다.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>DATEADD(date_part, interval, date)</code></td></tr><tr><td>출력</td><td>날짜</td></tr><tr><td>정의</td><td>지정된 숫자의 <code>&lt;interval&gt;</code>을 해당 날짜의 지정된 <code>&lt;<a href="#arg" class="xref">date_part</a>&gt;</code>에 더해 <code>&lt;date&gt;</code>를 반환합니다. 예를 들어 시작 날짜에 3개월 또는 12일을 추가합니다.</td></tr><tr><td>예</td><td><p>모든 만기 날짜를 1주일 단위로 푸시</p><pre>DATEADD('week', 1, [due date])</pre><p>날짜 2021년 2월 20일에 280일을 더하기</p><pre xml:space="preserve">DATEADD('day', 280, #2/20/21#) = #November 27, 2021#</pre></td></tr><tr><td>참고</td><td>ISO 8601 날짜를 지원합니다.</td></tr></tbody></table>

### DATEDIFF

두 날짜 사이의 날짜 부분(주, 년 등) 수를 반환합니다.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>DATEDIFF(date_part, date1, date2, [start_of_week])</code></td></tr><tr><td>출력</td><td>정수</td></tr><tr><td>정의</td><td><code>&lt;<a href="#arg" class="xref">date_part</a>&gt;</code> 단위로 표시된 <code>&lt;date1&gt;</code>과 <code>&lt;date2&gt;</code>의 차이를 반환합니다. 예를 들어 누군가가 밴드를 가입하고 탈퇴한 날짜를 빼면 해당 밴드 체류 기간을 확인할 수 있습니다.</td></tr><tr><td>예</td><td><p>1986년 3월 25일과 2021년 2월 20일 사이의 일 수</p><pre>DATEDIFF('day', #3/25/1986#, #2/20/2021#) = 12,751</pre><p>밴드 체류 개월 수</p><pre>DATEDIFF('month', [date joined band], [date left band])</pre></td></tr><tr><td>참고</td><td>ISO 8601 날짜를 지원합니다.</td></tr></tbody></table>

### DATENAME

지정된 날짜 부분의 이름을 불연속형 문자열로 반환합니다.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>DATENAME(date_part, date, [start_of_week])</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td><code>&lt;date&gt;</code>의 <code>&lt;<a href="#arg" class="xref">date_part</a>&gt;</code>를 문자열로 반환합니다.</td></tr><tr><td>예</td><td><pre>DATENAME('year', #3/25/1986#) = "1986"</pre><pre>DATENAME('month', #1986-03-25#) = "March"</pre></td></tr><tr><td>참고</td><td><p>ISO 8601 날짜를 지원합니다.</p><p>매우 유사한 계산은 <a href="#DATEPART" class="xref">DATEPART</a>이며, 이 계산에서는 지정된 날짜 부분의 값을 연속형 정수로 반환합니다. <code>DATEPART</code>는 숫자 연산이므로 속도가 더 빠릅니다.</p><p>계산 결과의 특성(차원 또는 측정값, 연속형 또는 불연속형)과 날짜 형식을 변경하면 <code>DATEPART</code> 및 <code>DATENAME</code>의 결과 서식이 동일하게 지정될 수 있습니다.</p><p>역함수는 <a href="#DATEPARS" class="xref">DATEPARSE</a>이며, 문자열 값을 가져와 날짜 형식으로 지정합니다.</p></td></tr></tbody></table>

### DATEPARSE

특정 형식의 문자열을 날짜로 반환합니다.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>DATEPARSE(date_format, date_string)</code></td></tr><tr><td>출력</td><td>날짜</td></tr><tr><td>정의</td><td><code>&lt;date_format&gt;</code> 인수는 <code>&lt;date_string&gt;</code> 필드가 정렬되는 방식을 설명합니다. 문자열 필드를 정렬할 수 있는 방법이 다양하므로 <code>&lt;date_format&gt;</code>이 정확히 일치해야 합니다. 이에 대한 전체 설명과 형식 세부 정보는 <a href="https://help.tableau.com/current/pro/desktop/ko-kr/data_dateparse.htm" target="_blank">필드를 날짜 필드로 변환</a>을 참조하십시오.</td></tr><tr><td>예</td><td><pre xml:space="preserve">DATEPARSE('yyyy-MM-dd', "1986-03-25") = #March 25, 1986#</pre></td></tr><tr><td>참고</td><td><p><code><a href="#top" class="xref">DATE</a></code>는 다양한 표준 날짜 형식을 자동으로 인식하는 유사한 함수입니다. <code>DATE</code>가 입력 패턴을 인식하지 못하는 경우 <code>DATEPARSE</code>가 더 나은 옵션이 될 수 있습니다.</p><p><code><a href="#MAKEDATE" class="xref">MAKEDATE</a></code>도 비슷한 함수이지만 <code>MAKEDATE</code>에는 연도, 월, 일에 대한 숫자 값을 입력해야 합니다.</p><p>날짜를 구분하고 해당 부분 값을 반환하는 역함수는 <code><a href="#DATEPART" class="xref">DATEPART</a></code>(정수 출력) 및 <code><a href="#DATENAME" class="xref">DATENAME</a></code>(문자열 출력)입니다.</p></td></tr><tr><td>데이터베이스 제한 사항</td><td><p><code>DATEPARSE</code>는 레거시가 아닌 Excel 및 텍스트 파일 연결, Amazon EMR Hadoop Hive, Cloudera Hadoop, Google 스프레드시트, Hortonworks Hadoop Hive, MapR Hadoop Hive, MySQL, Oracle, PostgreSQL 및 Tableau 추출 커넥터를 통해 사용할 수 있습니다. 일부 형식은 일부 연결에 사용할 수 없습니다.</p><p><code>DATEPARSE</code>는 Hive 버전에서 지원되지 않습니다. Denodo, Drill 및 Snowflake에서만 지원됩니다.</p></td></tr></tbody></table>

### DATEPART

지정된 날짜 부분의 이름을 정수로 반환합니다.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>DATEPART(date_part, date, [start_of_week])</code></td></tr><tr><td>출력</td><td>정수</td></tr><tr><td>정의</td><td><code>&lt;date&gt;</code>의 <code>&lt;<a href="#arg" class="xref">date_part</a>&gt;</code>를 정수로 반환합니다.</td></tr><tr><td>예</td><td><pre>DATEPART('year', #1986-03-25#) = 1986</pre><pre>DATEPART('month', #1986-03-25#) = 3</pre></td></tr><tr><td>참고</td><td><p>ISO 8601 날짜를 지원합니다.</p><p>매우 유사한 계산은 <code><a href="#DATENAME" class="xref">DATENAME</a></code>이며, 이 계산에서는 지정된 날짜 부분의 이름을 불연속형 문자열로 반환합니다. <code>DATEPART</code>는 숫자 연산이므로 속도가 더 빠릅니다. 필드 특성(차원 또는 측정값, 연속형 또는 불연속형)과 날짜 형식을 변경하면 <code>DATEPART</code> 및 <code>DATENAME</code>의 결과 서식이 동일하게 지정될 수 있습니다.</p><p>역함수는 <code><a href="#DATEPARS" class="xref">DATEPARSE</a></code>이며, 문자열 값을 가져와 날짜 형식으로 지정합니다.</p></td></tr></tbody></table>

### DATETRUNC

이 함수는 날짜 반올림이라고 할 수 있습니다. 특정 날짜를 사용하여 원하는 특이성으로 해당 날짜의 버전을 반환합니다. 모든 날짜에는 일, 월, 분기 및 연도 값이 있어야 하므로 `DATETRUNC`는 이 값을 지정된 날짜 부분까지 각 날짜 부분에 대해 가장 낮은 값으로 설정합니다. 자세한 내용은 예를 참조하십시오.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>DATETRUNC(date_part, date, [start_of_week])</code></td></tr><tr><td>출력</td><td>날짜</td></tr><tr><td>정의</td><td><code>&lt;date&gt;</code>를 <code>&lt;<a href="#arg" class="xref">date_part</a>&gt;</code>에 지정된 정확도에 따라 잘라냅니다. 이 함수는 새 날짜를 반환합니다. 예를 들어 월 수준에서 월의 가운데에 있는 날짜를 잘라내면 이 함수는 월의 첫째 날을 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">DATETRUNC('day', #9/22/2018#) = #9/22/2018#</pre><pre xml:space="preserve">DATETRUNC('iso-week', #9/22/2018#) = #9/17/2018#</pre><p>(9/22/2018을 포함하는 주의 월요일)</p><pre xml:space="preserve">DATETRUNC(quarter, #9/22/2018#) = #7/1/2018# </pre><p>(9/22/2018을 포함하는 분기의 첫째 날)</p><p class="note">참고: 주 및 ISO 주의 경우 <code>start_of_week</code>가 적용됩니다. ISO 주는 항상 월요일에서 시작합니다. 이 예의 로캘에서 지정되지 않은 <code>start_of_week</code>는 주가 일요일에 시작됨을 의미합니다.</p></td></tr><tr><td>참고</td><td><p>ISO 8601 날짜를 지원합니다.</p><p>예를 들어 비주얼리제이션의 날짜/시간 필드에 시간 표시를 중지하는 데 <code>DATETRUNC</code>를 사용해서는 안 됩니다. 날짜의 정확도를 반올림하지 않고 표시 방식을 자르려면 <a href="https://help.tableau.com/current/pro/desktop/ko-kr/dates_custom_date_formats.htm" target="_blank">서식을 조정</a>하면 됩니다.</p><p>예를 들어, <code>DATETRUNC('day', #5/17/2022 3:12:48 PM#)</code>가 비주얼리제이션에서 초를 표시하도록 서식이 지정된 경우 <code>5/17/2022 12:00:00 AM</code>으로 표시됩니다. 값은 일 단위로 잘리지만 표시는 초로 변경됩니다.</p></td></tr></tbody></table>

### DAY

특정 월의 일자(1~31)를 정수로 반환합니다.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>DAY(date)</code></td></tr><tr><td>출력</td><td>정수</td></tr><tr><td>정의</td><td>주어진 <code>&lt;date&gt;</code>의 일을 정수로 반환합니다.</td></tr><tr><td>예</td><td><pre>Day(#September 22, 2018#) = 22</pre></td></tr><tr><td>참고</td><td><code><a href="#WEEK" class="xref">WEEK</a></code>, <code><a href="#MONTH" class="xref">MONTH</a></code>, <code><a href="#QUARTER" class="xref">QUARTER</a></code>, <code><a href="#YEAR" class="xref">YEAR</a></code> 및 해당 ISO 날짜도 참조하십시오.</td></tr></tbody></table>

### ISDATE

문자열이 유효한 날짜 형식인지 확인합니다.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ISDATE(string)</code></td></tr><tr><td>출력</td><td>부울</td></tr><tr><td>정의</td><td>주어진 <code>&lt;string&gt;</code>이 유효한 날짜이면 true를 반환합니다.</td></tr><tr><td>예</td><td><pre>ISDATE(09/22/2018) = true</pre><pre>ISDATE(22SEP18) = false</pre></td></tr><tr><td>참고</td><td>필수 인수는 문자열이어야 합니다. 날짜 데이터 유형이 있는 필드에는 ISDATE를 사용할 수 없습니다. 계산 시 오류가 반환됩니다.</td></tr></tbody></table>

### ISOQUARTER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ISOQUARTER(date)</code></td></tr><tr><td>출력</td><td>정수</td></tr><tr><td>정의</td><td>주어진 <code>&lt;date&gt;</code>의 ISO8601 주 기반 분기를 정수로 반환합니다.</td></tr><tr><td>예</td><td><pre>ISOQUARTER(#1986-03-25#) = 1</pre></td></tr><tr><td>참고</td><td><code><a href="#ISOWEEK" class="xref">ISOWEEK</a></code>, <code><a href="#ISOWEEKDAY" class="xref">ISOWEEKDAY</a></code>, <code><a href="#ISOYEAR" class="xref">ISOYEAR</a></code> 및 해당 ISO 이외의 날짜도 참조하십시오.</td></tr></tbody></table>

### ISOWEEK

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ISOWEEK(date)</code></td></tr><tr><td>출력</td><td>정수</td></tr><tr><td>정의</td><td>주어진 <code>&lt;date&gt;</code>의 ISO8601 주 기반 주를 정수로 반환합니다.</td></tr><tr><td>예</td><td><pre>ISOWEEK(#1986-03-25#) = 13</pre></td></tr><tr><td>참고</td><td><code><a href="#ISOWEEKDAY" class="xref">ISOWEEKDAY</a></code>, <code><a href="#ISOQUARTER" class="xref">ISOQUARTER</a></code>, <code><a href="#ISOYEAR" class="xref">ISOYEAR</a></code> 및 해당 ISO 이외의 날짜도 참조하십시오.</td></tr></tbody></table>

### ISOWEEKDAY

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ISOWEEKDAY(date)</code></td></tr><tr><td>출력</td><td>정수</td></tr><tr><td>정의</td><td>주어진 <code>&lt;date&gt;</code>의 ISO8601 주 기반 요일을 정수로 반환합니다.</td></tr><tr><td>예</td><td><pre>ISOWEEKDAY(#1986-03-25#) = 2</pre></td></tr><tr><td>참고</td><td><code><a href="#ISOWEEK" class="xref">ISOWEEK</a></code>, <code><a href="#ISOQUARTER" class="xref">ISOQUARTER</a></code>, <code><a href="#ISOYEAR" class="xref">ISOYEAR</a></code> 및 해당 ISO 이외의 날짜도 참조하십시오.</td></tr></tbody></table>

### ISOYEAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ISOYEAR(date)</code></td></tr><tr><td>출력</td><td>정수</td></tr><tr><td>정의</td><td>주어진 <code>&lt;date&gt;</code>의 ISO8601 주 기반 연도를 정수로 반환합니다.</td></tr><tr><td>예</td><td><pre>ISOYEAR(#1986-03-25#) = 1,986</pre></td></tr><tr><td>참고</td><td><code><a href="#ISOWEEK" class="xref">ISOWEEK</a></code>, <code><a href="#ISOWEEKDAY" class="xref">ISOWEEKDAY</a></code>, <code><a href="#ISOQUARTER" class="xref">ISOQUARTER</a></code> 및 해당 ISO 이외의 날짜도 참조하십시오.</td></tr></tbody></table>

### MAKEDATE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>MAKEDATE(year, month, day)</code></td></tr><tr><td>출력</td><td>날짜</td></tr><tr><td>정의</td><td>지정된 <code>&lt;year&gt;</code>, <code>&lt;month&gt;</code> 및 <code>&lt;day&gt;</code>로 구성된 날짜 값을 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">MAKEDATE(1986,3,25) = #1986-03-25#</pre></td></tr><tr><td>참고</td><td><p class="note"><b>참고:</b> 값을 잘못 입력하면 4월 31일이 없다는 오류를 반환하는 대신 <code>MAKEDATE(2020,4,31) = May 1, 2020</code>처럼 날짜가 조정됩니다.</p><p>Tableau 데이터 추출에 사용할 수 있습니다. 다른 데이터 원본에서는 사용 가능한지 확인해야 합니다.</p><p><code>MAKEDATE</code>에는 날짜 부분에 대한 숫자 입력이 필요합니다. 데이터가 날짜를 나타내는 문자열이면 <code><a href="#top" class="xref">DATE</a></code> 함수를 사용해 보십시오. <code>DATE</code>는 다양한 표준 날짜 형식을 자동으로 인식합니다. <code>DATE</code>가 입력을 인식하지 못하면 <code><a href="#DATEPARS" class="xref">DATEPARSE</a></code>를 사용해 보십시오.</p></td></tr></tbody></table>

### MAKEDATETIME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>MAKEDATETIME(date, time)</code></td></tr><tr><td>출력</td><td>날짜/시간</td></tr><tr><td>정의</td><td><code>&lt;date&gt;</code> 및 <code>&lt;time&gt;</code>을 결합하는 날짜/시간을 반환합니다. 날짜는 날짜, 날짜/시간 또는 문자열 유형일 수 있습니다. 시간은 날짜/시간이어야 합니다.</td></tr><tr><td>예</td><td><pre>MAKEDATETIME("1899-12-30", #07:59:00#) = #12/30/1899 7:59:00 AM#</pre><pre>MAKEDATETIME([Date], [Time]) = #1/1/2001 6:00:00 AM#</pre></td></tr><tr><td>참고</td><td><p>이 함수는 MySQL 호환 연결에만 사용할 수 있습니다(Tableau에서는 MySQL 및 Amazon Aurora).</p><p><code><a href="#MAKETIME" class="xref">MAKETIME</a></code>은 Tableau 데이터 추출 및 일부 다른 데이터 원본에 사용할 수 있는 유사한 함수입니다.</p></td></tr></tbody></table>

### MAKETIME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>MAKETIME(hour, minute, second)</code></td></tr><tr><td>출력</td><td>날짜/시간</td></tr><tr><td>정의</td><td>지정된 <code>&lt;hour&gt;</code>, <code>&lt;minute&gt;</code> 및 <code>&lt;second&gt;</code>로 구성된 날짜 값을 반환합니다.</td></tr><tr><td>예</td><td><pre>MAKETIME(14, 52, 40) = #1/1/1899 14:52:40#</pre></td></tr><tr><td>참고</td><td><p>Tableau는 시간 데이터 유형을 지원하지 않고 날짜/시간만 지원하므로 출력은 날짜/시간입니다. 필드의 날짜 부분은 1/1/1899입니다.</p><p><code><a href="#MAKEDATETIME" class="xref">MAKEDATETIME</a></code>과 유사한 함수, MYSQL 호환 연결에서만 사용할 수 있습니다.</p></td></tr></tbody></table>

### MAX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>MAX(expression)</code> 또는 <code>MAX(expr1, expr2)</code></td></tr><tr><td>출력</td><td>인수와 동일한 데이터 유형이거나, 인수의 일부가 null인 경우 <code>NULL</code> 값이 출력됩니다.</td></tr><tr><td>정의</td><td><p>두 인수의 최대값을 반환합니다(두 인수가 동일한 데이터 유형이어야 함).</p><p><code>MAX</code> 함수를 단일 필드에 집계로 적용할 수도 있습니다.</p></td></tr><tr><td>예</td><td><pre xml:space="preserve">MAX(4,7) = 7<br>MAX(#3/25/1986#, #2/20/2021#) = #2/20/2021# <br>MAX([Name]) = "Zander"</pre></td></tr><tr><td>참고</td><td><p><b>문자열의 경우</b></p><p><code>MAX</code>는 일반적으로 사전순으로 마지막에 오는 값입니다.</p><p class="note">데이터베이스 데이터 원본의 경우 <code>MAX</code> 문자열 값은 데이터베이스가 해당 열에 정의한 정렬 순서에서 가장 높은 값을 찾습니다.</p><p><b>날짜의 경우</b></p><p>날짜의 경우 <code>MAX</code>는 가장 최근 날짜입니다. <code>MAX</code>가 집계인 경우 결과에 날짜 계층 구조가 없습니다. <code>MAX</code>가 비교인 경우 결과에 날짜 계층 구조가 유지됩니다.</p><p><b>집계 형식</b></p><p><code>MAX(expression)</code>는 집계 함수이며 단일 집계 결과를 반환합니다. 이는 비주얼리제이션에서 <code>AGG(expression)</code>와 같이 표시됩니다.</p><p><b>비교 형식</b></p><p><code>MAX(expr1, expr2)</code>는 두 값을 비교하여 행 수준 값을 반환합니다.</p><p><code><a href="#MIN" class="xref">MIN</a></code>도 참조하십시오.</p></td></tr></tbody></table>

### MIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>MIN(expression)</code> 또는 <code>MIN(expr1, expr2)</code></td></tr><tr><td>출력</td><td>인수와 동일한 데이터 유형이거나, 인수의 일부가 null인 경우 <code>NULL&nbsp;</code>값이 출력됩니다.</td></tr><tr><td>정의</td><td><p>두 인수의 최소값을 반환합니다(두 인수가 동일한 데이터 유형이어야 함).</p><p><code>MIN </code>함수를 단일 필드에 집계로 적용할 수도 있습니다.</p></td></tr><tr><td>예</td><td><pre xml:space="preserve">MIN(4,7) = 4<br>MIN(#3/25/1986#, #2/20/2021#) = #3/25/1986#<br>MIN([Name]) = "Abebi"</pre></td></tr><tr><td>참고</td><td><p><b>문자열의 경우</b></p><p><code>MIN</code>은 일반적으로 사전순으로 맨 처음 나타나는 값입니다.</p><p class="note">데이터베이스 데이터 원본의 경우 <code>MIN</code> 문자열 값은 데이터베이스가 해당 열에 정의한 정렬 순서에서 가장 낮은 값을 찾습니다.</p><p><b>날짜의 경우</b></p><p>날짜의 경우 <code>MIN</code>은 가장 이른 날짜입니다. <code>MIN</code>가 집계인 경우 결과에 날짜 계층 구조가 없습니다. <code>MIN</code>가 비교인 경우 결과에 날짜 계층 구조가 유지됩니다.</p><p><b>집계 형식</b></p><p><code>MIN(expression)</code>는 집계 함수이며 단일 집계 결과를 반환합니다. 이는 비주얼리제이션에서 <code>AGG(expression)</code>와 같이 표시됩니다.</p><p><b>비교 형식</b></p><p><code>MIN(expr1, expr2)</code>는 두 값을 비교하여 행 수준 값을 반환합니다.</p><p><code><a href="#MAX" class="xref">MAX</a></code>도 참조하십시오.</p></td></tr></tbody></table>

### MONTH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>MONTH(date)</code></td></tr><tr><td>출력</td><td>정수</td></tr><tr><td>정의</td><td>주어진 <code>&lt;date&gt;</code>의 월을 정수로 반환합니다.</td></tr><tr><td>예</td><td><pre>MONTH(#1986-03-25#) = 3</pre></td></tr><tr><td>참고</td><td><code><a href="#DAY" class="xref">DAY</a></code>, <code><a href="#WEEK" class="xref">WEEK</a></code>, <code><a href="#QUARTER" class="xref">QUARTER</a></code>, <code><a href="#YEAR" class="xref">YEAR</a></code> 및 해당 ISO 날짜도 참조하십시오.</td></tr></tbody></table>

### NOW

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>NOW()</code></td></tr><tr><td>출력</td><td>날짜/시간</td></tr><tr><td>정의</td><td>현재 로컬 시스템 날짜 및 시간을 반환합니다.</td></tr><tr><td>예</td><td><pre>NOW() = 1986-03-25 1:08:21 PM</pre></td></tr><tr><td>참고</td><td><p><code>NOW</code>는 인수를 사용하지 않습니다.</p><p>날짜/시간 대신 날짜를 반환하는 유사한 계산인 <code><a href="#TODAY" class="xref">TODAY</a></code>도 참조하십시오.</p><p>데이터 원본이 라이브 연결인 경우 시스템 날짜 및 시간이 다른 시간대에 있을 수 있습니다. 이 문제를 해결하는 방법에 대한 자세한 내용은 <a href="https://kb.tableau.com/articles/issue/now-function-returns-utc-time?lang=ko-kr">기술 자료</a>를 참조하십시오.</p></td></tr></tbody></table>

### QUARTER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>QUARTER(date)</code></td></tr><tr><td>출력</td><td>정수</td></tr><tr><td>정의</td><td>주어진 <code>&lt;date&gt;</code>의 분기를 정수로 반환합니다.</td></tr><tr><td>예</td><td><pre>QUARTER(#1986-03-25#) = 1</pre></td></tr><tr><td>참고</td><td><code><a href="#DAY" class="xref">DAY</a></code>, <code><a href="#WEEK" class="xref">WEEK</a></code>, <code><a href="#MONTH" class="xref">MONTH</a></code>, <code><a href="#YEAR" class="xref">YEAR</a></code> 및 해당 ISO 날짜도 참조하십시오.</td></tr></tbody></table>

### TODAY

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>TODAY()</code></td></tr><tr><td>출력</td><td>날짜</td></tr><tr><td>정의</td><td>현재 로컬 시스템 날짜를 반환합니다.</td></tr><tr><td>예</td><td><pre>TODAY() = 1986-03-25</pre></td></tr><tr><td>참고</td><td><p><code>TODAY</code>는 인수를 사용하지 않습니다.</p><p>날짜 대신 날짜/시간을 반환하는 유사한 계산인 <a href="#NOW" class="xref">NOW</a>도 참조하십시오.</p><p>데이터 원본이 라이브 연결인 경우 시스템 날짜가 다른 시간대에 있을 수 있습니다. 이 문제를 해결하는 방법에 대한 자세한 내용은 <a href="https://kb.tableau.com/articles/issue/now-function-returns-utc-time?lang=ko-kr">기술 자료</a>를 참조하십시오.</p></td></tr></tbody></table>

### WEEK

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>WEEK(date)</code></td></tr><tr><td>출력</td><td>정수</td></tr><tr><td>정의</td><td>주어진 <code>&lt;date&gt;</code>의 주를 정수로 반환합니다.</td></tr><tr><td>예</td><td><pre>WEEK(#1986-03-25#) = 13</pre></td></tr><tr><td>참고</td><td><code><a href="#DAY" class="xref">DAY</a></code>, <code><a href="#MONTH" class="xref">MONTH</a></code>, <code><a href="#QUARTER" class="xref">QUARTER</a></code>, <code><a href="#YEAR" class="xref">YEAR</a></code> 및 해당 ISO 날짜도 참조하십시오.</td></tr></tbody></table>

### YEAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>YEAR(date)</code></td></tr><tr><td>출력</td><td>정수</td></tr><tr><td>정의</td><td>주어진 <code>&lt;date&gt;</code>의 년을 정수로 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">YEAR(#1986-03-25#) = 1,986</pre></td></tr><tr><td>참고</td><td><code><a href="#DAY" class="xref">DAY</a></code>, <code><a href="#WEEK" class="xref">WEEK</a></code>, <code><a href="#MONTH" class="xref">MONTH</a></code>, <code><a href="#QUARTER" class="xref">QUARTER</a></code> 및 해당 ISO 날짜도 참조하십시오.</td></tr></tbody></table>

## date\_part

Tableau의 수많은 날짜 함수는 일, 주, 분기 등과 같이 고려해야 할 날짜 부분을 함수에 알려주는 문자열 상수인 `date_part` 인수를 사용합니다. 사용할 수 있는 올바른 `date_part` 값은 다음과 같습니다.

| date\_part | 값 |
| --- | --- |
| `'year'` | 4자리 연도 |
| `'quarter'` | 1-4 |
| `'month'` | 1-12 또는 "1월", "2월" 등 |
| `'dayofyear'` | 일년 중 몇째 날. 1월 1일은 1, 2월 1일은 32 등으로 계산됩니다. |
| `'day'` | 1-31 |
| `'weekday'` | 1-7 또는 "일요일", "월요일" 등 |
| `'week'` | 1-52 |
| `'hour'` | 0-23 |
| `'minute'` | 0-59 |
| `'second'` | 0-60 |
| `'iso-year'` | 4자리 ISO 8601 연도 |
| `'iso-quarter'` | 1-4 |
| `'iso-week'` | 1-52, 주의 시작은 항상 월요일 |
| `'iso-weekday'` | 1-7, 주의 시작은 항상 월요일 |

논리 함수

### AND

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>&lt;expr1&gt; AND &lt;expr2&gt;</code></td></tr><tr><td>정의</td><td>두 식에 대한 논리곱을 수행합니다. (양변 모두 참이면 논리 테스트는 true를 반환합니다.)</td></tr><tr><td>출력</td><td>부울(true 또는 false)</td></tr><tr><td>예</td><td><pre>IF [Season] = "Spring" AND "[Season] = "Fall" <br>THEN "It's the apocalypse and footwear doesn't matter" <br>END</pre><p><i>"(Season = Spring) 및 (Season = Fall)이 동시에 참이면 It's the apocalypse and footwear doesn't matter가 반환됩니다."</i></p></td></tr><tr><td>참고</td><td><p>경우에 따라 <a href="#IF" class="xref">IF</a> 및 <a href="#IIF" class="xref">IIF</a>와 함께 사용됩니다. 또한 <a href="#NOT" class="xref">NOT</a> 및 <a href="#OR" class="xref">OR</a>을 참조하십시오.</p><p>두 식이 모두 <code>TRUE</code>(즉, <code>FALSE</code> 또는 <code>NULL</code>이 아님)이면 결과는 <code>TRUE</code>입니다. 식이 하나라도 <code>NULL</code>이면 결과는 <code>NULL</code>입니다. 다른 모든 경우의 결과는 <code>FALSE</code>입니다.</p><p><code>AND</code> 비교의 결과가 워크시트에 표시되는 계산을 만드는 경우 <code>TRUE</code> 및 <code>FALSE</code>가 표시됩니다. 이 설정을 변경하려면 서식 대화 상자의 형식 영역을 사용합니다.</p><p class="note"><b>참고</b>:&nbsp;<code>AND</code> 연산자는 <i>단락 평가</i>를 사용합니다. 즉, 첫 번째 식이 <code>FALSE</code>로 평가되면 두 번째 식은 평가되지 않습니다. 이 기능은 첫 번째 식이 <code>FALSE</code>이고 두 번째 식에서 오류가 발생하는 경우에 유용할 수 있습니다. 이 경우 두 번째 식은 평가되지 않기 때문입니다.</p></td></tr></tbody></table>

### CASE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code><b>CASE</b> &lt;expression&gt; 
                        <br>WHEN &lt;value1&gt; THEN &lt;then1&gt; 
                        <br>WHEN &lt;value2&gt; THEN &lt;then2&gt; 
                        <br>...
                        <br>[ELSE &lt;default&gt;]<br>END</code></td></tr><tr><td>출력</td><td>데이터 유형의 <code>&lt;then&gt;</code> 값에 따라 다릅니다.</td></tr><tr><td>정의</td><td><p><code>expression</code>을 평가하고 지정된 옵션(<code>&lt;value1&gt;</code>, <code>&lt;value2&gt;</code> 등)과 비교합니다. 식과 일치하는 <code>value</code>가 있으면 CASE가 해당 <code>return</code> 값을 반환합니다. 일치 항목이 없으면 (선택 사항) 기본값이 반환됩니다. 기본값이 없고 일치하는 값도 없으면 Null이 반환됩니다.</p></td></tr><tr><td>예</td><td><pre xml:space="preserve"><code><b>CASE</b> [Season] <br>WHEN 'Summer' THEN 'Sandals' <br>WHEN 'Winter' THEN 'Boots' <br>ELSE 'Sneakers' <br>END</code></pre><p><i>"Season 필드를 보십시오. 값이 Summer이면 Sandals를 반환합니다. 값이 Winter이면 Boots를 반환합니다. 계산의 옵션 중 Season 필드의 옵션과 일치하는 것이 없으면 Sneakers를 반환합니다."</i></p></td></tr><tr><td>참고</td><td><p>또한 <a href="#IF" class="xref">IF</a> 및 <a href="#IIF" class="xref">IIF</a>을 참조하십시오.</p><p><a href="#WHEN" class="xref">WHEN</a>, <a href="#THEN" class="xref">THEN</a>, <a href="#ELSE" class="xref">ELSE</a> 및 <a href="#END" class="xref">END</a>와 함께 사용됩니다.</p><blockquote><p>[!TIP]</p><p><b>팁</b>: 그룹을 여러 번 사용하여 복잡한 CASE 함수와 동일한 결과를 얻거나 이전 예와 같이 CASE를 사용하여 기본 그룹화 함수를 대체할 수 있습니다. 해당하는 시나리오에 어느 함수의 성능이 더 우수한지 테스트하는 것이 좋을 수 있습니다.</p></blockquote></td></tr></tbody></table>

### ELSE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>CASE &lt;expression&gt; 
							<br>WHEN &lt;value1&gt; THEN &lt;then1&gt; 
							<br>WHEN &lt;value2&gt; THEN &lt;then2&gt; 
							<br>...
						<br>[<b>ELSE</b> &lt;default&gt;]<br>END</code></td></tr><tr><td>정의</td><td>테스트된 식 중 참이 아닌 경우 반환할 기본값을 지정하는 데 사용되는 <code>IF</code> 또는 <code>CASE</code> 식의 선택적 부분입니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">IF [Season] = "Summer"&nbsp;THEN&nbsp;'Sandals' <br>ELSEIF&nbsp;[Season] = "Winter"&nbsp;THEN&nbsp;'Boots' <br><b>ELSE</b>&nbsp;'Sneakers'&nbsp;<br>END</pre><pre>CASE [Season] <br>WHEN 'Summer' THEN 'Sandals' <br>WHEN 'Winter' THEN 'Boots' <br><b>ELSE</b> 'Sneakers' <br>END</pre></td></tr><tr><td>참고</td><td><p><a href="#CASE" class="xref">CASE</a>, <a href="#WHEN" class="xref">WHEN</a>, <a href="#IF" class="xref">IF</a>, <a href="#ELSEIF" class="xref">ELSEIF</a>, <a href="#THEN" class="xref">THEN</a> 및 <a href="#END" class="xref">END</a>와 함께 사용됩니다.</p><p><code>ELSE</code>는 <code>CASE</code> 및 <code>IF</code>와 함께 선택 사항입니다. <code>ELSE</code>가 지정되지 않은 계산의 경우 <code>&lt;test&gt;</code> 중 어느 것도 참이 아니면 전체 계산은 null을 반환합니다.</p><p><code>ELSE</code>는 조건이 필요하지 않고(예: <code>[Season] = "Winter"</code>) 이는 null 처리의 한 형태로 간주될 수 있습니다.</p></td></tr></tbody></table>

### ELSEIF

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>[<b>ELSEIF</b> &lt;test2&gt; THEN &lt;then2&gt;]</code></td></tr><tr><td>정의</td><td>초기 IF 이외의 추가 조건을 지정하는 데 사용되는 <code>IF</code> 식의 선택적 부분입니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">IF [Season] = "Summer" THEN 'Sandals' <br><b>ELSEIF</b> [Season] = "Winter" THEN 'Boots' <br><b>ELSEIF</b> [Season] = "Spring" THEN 'Sneakers' <br><b>ELSEIF</b> [Season] = "Autumn" THEN 'Sneakers'<br>ELSE 'Bare feet' <br>END</pre></td></tr><tr><td>참고</td><td><p><a href="#IF" class="xref">IF</a>, <a href="#THEN" class="xref">THEN</a>, <a href="#ELSE" class="xref">ELSE</a> 및 <a href="#END" class="xref">END</a>와 함께 사용됩니다.</p><p><code>ELSEIF</code>는 추가 <code>IF</code> 절로 간주될 수 있습니다. <code>ELSEIF</code>는 선택 사항이며 여러 번 반복할 수 있습니다.</p><p><code>ELSE</code>와 달리 <code>ELSEIF</code>는 조건이 필요합니다(예: <code>[Season] = "Winter"</code>).</p></td></tr></tbody></table>

### END

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>정의</td><td><code>IF</code> 또는 <code>CASE</code> 식을 닫는 데 사용됩니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">IF [Season] = "Summer"&nbsp;THEN&nbsp;'Sandals' <br>ELSEIF&nbsp;[Season] = "Winter"&nbsp;THEN&nbsp;'Boots' <br>ELSE&nbsp;'Sneakers'&nbsp;<br><b>END</b></pre><p><i>"Season = Summer이면 Sandals을 반환합니다. 그렇지 않으면 옆의 식을 봅니다. Season = Winter이면 Boots를 반환합니다. 두 식 중 어느 것도 참이 아니면 Sneakers를 반환합니다."</i></p><pre>CASE [Season] <br>WHEN 'Summer' THEN 'Sandals' <br>WHEN 'Winter' THEN 'Boots' <br>ELSE 'Sneakers' <br><b>END</b></pre><p><i><i>"Season 필드를 보십시오. 값이 Summer이면 Sandals를 반환합니다. 값이 Winter이면 Boots를 반환합니다. 계산의 옵션 중 Season 필드의 옵션과 일치하는 것이 없으면 Sneakers를 반환합니다."</i></i></p></td></tr><tr><td>참고</td><td><p><a href="#CASE" class="xref">CASE</a>, <a href="#WHEN" class="xref">WHEN</a>, <a href="#IF" class="xref">IF</a>, <a href="#ELSEIF" class="xref">ELSEIF</a>, <a href="#THEN" class="xref">THEN</a> 및 <a href="#ELSE" class="xref">ELSE</a>와 함께 사용됩니다.</p></td></tr></tbody></table>

### IF

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code><b>IF</b> &lt;test1&gt; THEN &lt;then1&gt; <br>[ELSEIF &lt;test2&gt; THEN &lt;then2&gt;...]<br>[ELSE &lt;default&gt;] <br>END</code></td></tr><tr><td>출력</td><td>데이터 유형의 <code>&lt;then&gt;</code> 값에 따라 다릅니다.</td></tr><tr><td>정의</td><td><p>일련의 식을 테스트하여 true인 첫 번째 <code>&lt;test&gt;</code>에 대해 <code>&lt;then&gt;</code> 값을 반환합니다.</p></td></tr><tr><td>예</td><td><pre xml:space="preserve">IF [Season] = "Summer"&nbsp;THEN&nbsp;'Sandals' <br>ELSEIF&nbsp;[Season] = "Winter"&nbsp;THEN&nbsp;'Boots' <br>ELSE&nbsp;'Sneakers'&nbsp;<br><b>END</b></pre><p><i>"Season = Summer이면 Sandals을 반환합니다. 그렇지 않으면 옆의 식을 봅니다. Season = Winter이면 Boots를 반환합니다. 두 식 중 어느 것도 참이 아니면 Sneakers를 반환합니다."</i></p></td></tr><tr><td>참고</td><td><p>또한 <a href="#IF" class="xref">IF</a> 및 <a href="#IIF" class="xref">IIF</a>을 참조하십시오.</p><p><a href="#ELSEIF" class="xref">ELSEIF</a>, <a href="#THEN" class="xref">THEN</a>, <a href="#ELSE" class="xref">ELSE</a> 및 <a href="#END" class="xref">END</a>와 함께 사용됩니다.</p></td></tr></tbody></table>

### IFNULL

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>IFNULL(expr1, expr2)</code></td></tr><tr><td>출력</td><td>데이터 유형의 <code>&lt;expr&gt;</code> 값에 따라 다릅니다.</td></tr><tr><td>정의</td><td><p>null이 아니면 <code>&lt;expr1&gt;</code>을 반환하고, 그렇지 않으면 <code>&lt;expr2&gt;</code>를 반환합니다.</p></td></tr><tr><td>예</td><td><pre xml:space="preserve">IFNULL([Assigned Room], "TBD")</pre><p><i>"Assigned Room 필드가 null이 아닌 경우 해당 값을 반환합니다. Assigned Room 필드가 null인 경우 대신 TBD를 반환합니다."</i></p></td></tr><tr><td>참고</td><td><p><a href="#ISNULL" class="xref">ISNULL</a>과 비교하십시오. <code>IFNULL</code>은 항상 값을 반환합니다. <code>ISNULL</code>은 부울(true 또는 false)을 반환합니다.</p><p><a href="#ZN" class="xref">ZN</a>도 참조하십시오.</p></td></tr></tbody></table>

### IIF

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code><b>IIF</b>(&lt;test&gt;, &lt;then&gt;, &lt;else&gt;, [&lt;unknown&gt;])</code></td></tr><tr><td>출력</td><td>식에 있는 값의 데이터 유형에 따라 다릅니다.</td></tr><tr><td>정의</td><td>조건이 충족되는지 확인하고(<code>&lt;test&gt;</code>) 테스트가 참이면 <code>&lt;then&gt;</code>을 반환하고, 테스트가 거짓이면 <code>&lt;else&gt;</code>를 반환하며, 테스트가 null이면 <code>&lt;unknown&gt;</code>에 대한 선택적 값을 반환합니다. 선택적 unknown이 지정되지 않은 경우 <code>IIF</code>가 null을 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">IIF([Season] = 'Summer', 'Sandals', 'Other footwear')</pre><p><i>"Season = Summer이면 Sandals을 반환합니다. 그렇지 않은 경우 Other footwear를 반환합니다."</i></p><pre xml:space="preserve">IIF([Season] = 'Summer', 'Sandals', <br>   IIF('Season' = 'Winter', 'Boots',  'Other footwear')<br>)</pre><p><i>"Season = Summer이면 Sandals을 반환합니다. 그렇지 않으면 옆의 식을 봅니다. Season = Winter이면 Boots를 반환합니다. 둘 다 참이 아니면 Sneakers를 반환합니다."</i></p><pre xml:space="preserve">IIF('Season' = 'Summer', 'Sandals', <br>   IIF('Season' = 'Winter', 'Boots',  <br>      IIF('Season' = 'Spring', 'Sneakers', 'Other footwear')<br>   )<br>)</pre><p><i>"Season = Summer이면 Sandals을 반환합니다. 그렇지 않으면 옆의 식을 봅니다. Season = Winter이면 Boots를 반환합니다. 식 중 어느 것도 참이 아니면 Sneakers를 반환합니다."</i></p></td></tr><tr><td>참고</td><td><p>또한 <a href="#IF" class="xref">IF</a> 및 <a href="#CASE" class="xref">CASE</a>를 참조하십시오.</p><p><code>IIF</code>에는 <code>ELSEIF</code>(예: <code>IF</code>) 또는 반복되는 <code>WHEN</code> 절(예: <code>CASE</code>)과 상응하는 것이 없습니다. 대신 <code>IIF</code> 문을 <code>&lt;unknown&gt;</code> 요소로 중첩하여 여러 테스트를 순차적으로 평가할 수 있습니다. 가장 바깥쪽에 있는 첫 번째 true가 반환됩니다.</p><p>즉, 아래 계산에서는 A=A가 true로 평가되자마자 식 평가가 중지되므로 결과는 Orange가 아닌 Red가 됩니다.</p><p><code>IIF('A' = 'A', 'Red', IIF('B' = 'B', 'Orange',  IIF('C' = 'D', 'Yellow', 'Green')))</code></p></td></tr></tbody></table>

### IN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>&lt;expr1&gt; IN &lt;expr2&gt;</code></td></tr><tr><td>출력</td><td>부울(true 또는 false)</td></tr><tr><td>정의</td><td><code>&lt;expr1&gt;</code>의 값이 <code>&lt;expr2&gt;</code>의 값 중 하나와 일치하는 경우 <code>TRUE</code>를 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">SUM([Cost]) IN&nbsp;(1000, 15, 200)</pre><p><i>"Cost 필드의 값이 1000, 15 또는 200입니까?"</i></p><pre xml:space="preserve">[Field] IN&nbsp;[Set]</pre><p><i>"Field의 값이 Set에 존재합니까?"</i></p></td></tr><tr><td>참고</td><td><p><code>&lt;expr2&gt;</code>의 값은 집합, 리터럴 값의 목록 또는 결합된 필드일 수 있습니다.</p><p><a href="#WHEN" class="xref">WHEN</a>도 참조하십시오.</p></td></tr></tbody></table>

### ISDATE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ISDATE(string)</code></td></tr><tr><td>출력</td><td>부울(true 또는 false)</td></tr><tr><td>정의</td><td><code>&lt;string&gt;</code>이 유효한 날짜이면 true를 반환합니다. 입력 식은 문자열(텍스트) 필드여야 합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">ISDATE("2018-09-22")</pre><p><i>"2018-09-22 문자열이 올바른 형식의 날짜입니까?"</i></p></td></tr><tr><td>참고</td><td><p>유효한 날짜로 간주되는 날짜는 계산을 평가하는 시스템의 <a href="https://help.tableau.com/current/server/ko-kr/lang_intro.htm" target="_blank">로캘</a>에 따라 다릅니다. 예를 들면 다음과 같습니다.</p><p>미국의 경우:</p><ul><li><code>ISDATE("2018-09-22") = TRUE</code></li><li><code>ISDATE("2018-22-09") = FALSE</code></li></ul><p>영국의 경우: </p><ul><li><code>ISDATE("2018-09-22") = FALSE</code></li><li><code>ISDATE("2018-22-09") = TRUE</code></li></ul><p></p></td></tr></tbody></table>

### ISNULL

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ISNULL(expression)</code></td></tr><tr><td>출력</td><td>부울(true 또는 false)</td></tr><tr><td>정의</td><td><p><code>&lt;expression&gt;</code>이 NULL인 경우(유효한 데이터를 포함하지 않는 경우) true를 반환합니다.</p></td></tr><tr><td>예</td><td><pre xml:space="preserve">ISNULL([Assigned Room])</pre><p><i>"Assigned Room 필드가 null입니까?"</i></p></td></tr><tr><td>참고</td><td><p><a href="#IFNULL" class="xref">IFNULL</a>과 비교하십시오. <code>IFNULL</code>은 항상 값을 반환합니다. <code>ISNULL</code>은 부울을 반환합니다.</p><p><a href="#ZN" class="xref">ZN</a>도 참조하십시오.</p></td></tr></tbody></table>

### MAX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>MAX(expression)</code> 또는 <code>MAX(expr1, expr2)</code></td></tr><tr><td>출력</td><td>인수와 동일한 데이터 유형이거나, 인수의 일부가 null인 경우 <code>NULL&nbsp;</code>값이 출력됩니다.</td></tr><tr><td>정의</td><td><p>두 인수의 최대값을 반환합니다(두 인수가 동일한 데이터 유형이어야 함).</p><p><code>MAX</code> 함수를 단일 필드에 집계로 적용할 수도 있습니다.</p></td></tr><tr><td>예</td><td><pre xml:space="preserve">MAX(4,7) = 7<br>MAX(#3/25/1986#, #2/20/2021#) = #2/20/2021# <br>MAX([Name]) = "Zander"</pre></td></tr><tr><td>참고</td><td><p><b>문자열의 경우</b></p><p><code>MAX</code>는 일반적으로 사전순으로 마지막에 오는 값입니다.</p><p class="note">데이터베이스 데이터 원본의 경우 <code>MAX</code> 문자열 값은 데이터베이스가 해당 열에 정의한 정렬 순서에서 가장 높은 값을 찾습니다.</p><p><b>날짜의 경우</b></p><p>날짜의 경우 <code>MAX</code>는 가장 최근 날짜입니다. <code>MAX</code>가 집계인 경우 결과에 날짜 계층 구조가 없습니다. <code>MAX</code>가 비교인 경우 결과에 날짜 계층 구조가 유지됩니다.</p><p><b>집계 형식</b></p><p><code>MAX(expression)</code>는 집계 함수이며 단일 집계 결과를 반환합니다. 이는 비주얼리제이션에서 <code>AGG(expression)</code>와 같이 표시됩니다.</p><p><b>비교 형식</b></p><p><code>MAX(expr1, expr2)</code>는 두 값을 비교하여 행 수준 값을 반환합니다.</p><p><code><a href="#MIN" class="xref">MIN</a></code>도 참조하십시오.</p></td></tr></tbody></table>

### MIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>MIN(expression)</code> 또는 <code>MIN(expr1, expr2)</code></td></tr><tr><td>출력</td><td>인수와 동일한 데이터 유형이거나, 인수의 일부가 null인 경우 <code>NULL&nbsp;</code>값이 출력됩니다.</td></tr><tr><td>정의</td><td><p>두 인수의 최소값을 반환합니다(두 인수가 동일한 데이터 유형이어야 함).</p><p><code>MIN </code>함수를 단일 필드에 집계로 적용할 수도 있습니다.</p></td></tr><tr><td>예</td><td><pre xml:space="preserve">MIN(4,7) = 4<br>MIN(#3/25/1986#, #2/20/2021#) = #3/25/1986#<br>MIN([Name]) = "Abebi"</pre></td></tr><tr><td>참고</td><td><p><b>문자열의 경우</b></p><p><code>MIN</code>은 일반적으로 사전순으로 맨 처음 나타나는 값입니다.</p><p class="note">데이터베이스 데이터 원본의 경우 <code>MIN</code> 문자열 값은 데이터베이스가 해당 열에 정의한 정렬 순서에서 가장 낮은 값을 찾습니다.</p><p><b>날짜의 경우</b></p><p>날짜의 경우 <code>MIN</code>은 가장 이른 날짜입니다. <code>MIN</code>가 집계인 경우 결과에 날짜 계층 구조가 없습니다. <code>MIN</code>가 비교인 경우 결과에 날짜 계층 구조가 유지됩니다.</p><p><b>집계 형식</b></p><p><code>MIN(expression)</code>는 집계 함수이며 단일 집계 결과를 반환합니다. 이는 비주얼리제이션에서 <code>AGG(expression)</code>와 같이 표시됩니다.</p><p><b>비교 형식</b></p><p><code>MIN(expr1, expr2)</code>는 두 값을 비교하여 행 수준 값을 반환합니다.</p><p><code><a href="#MAX" class="xref">MAX</a></code>도 참조하십시오.</p></td></tr></tbody></table>

### NOT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>NOT&nbsp;&lt;expression&gt;</code></td></tr><tr><td>출력</td><td>부울(true 또는 false)</td></tr><tr><td>정의</td><td>식에 대한 논리 부정을 수행합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">IF <b>NOT</b> [Season] = "Summer" <br>THEN 'Don't wear sandals' <br>ELSE&nbsp;'Wear sandals'&nbsp;<br><b>END</b></pre><p><i>"Season이 Summer와 같지 않으면 Don't wear sandals를 반환합니다. 그렇지 않은 경우 Wear sandals를 반환합니다."</i></p></td></tr><tr><td>참고</td><td><p>경우에 따라 <a href="#IF" class="xref">IF</a> 및 <a href="#IIF" class="xref">IIF</a>와 함께 사용됩니다. 또한 <a href="#top" class="xref">DATE</a> 및 <a href="#OR" class="xref">OR</a>을 참조하십시오.</p></td></tr></tbody></table>

### OR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>&lt;expr1&gt; OR &lt;expr2&gt;</code></td></tr><tr><td>출력</td><td>부울(true 또는 false)</td></tr><tr><td>정의</td><td>두 식에 대한 논리합을 수행합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">IF [Season] = "Spring"&nbsp;<b>OR</b>&nbsp;[Season] = "Fall" <br>THEN&nbsp;"Sneakers" <br>END</pre><p><i>"(Season = Spring) 또는 (Season = Fall)이 참인 경우 Sneakers를 반환합니다."</i></p></td></tr><tr><td>참고</td><td><p>경우에 따라 <a href="#IF" class="xref">IF</a> 및 <a href="#IIF" class="xref">IIF</a>와 함께 사용됩니다. 또한 <a href="#top" class="xref">DATE</a> 및 <a href="#NOT" class="xref">NOT</a>을 참조하십시오.</p><p>식이 하나라도 <code>TRUE</code>이면 결과는 <code>TRUE</code>입니다. 두 식이 모두 <code>FALSE</code>이면 결과는 <code>FALSE</code>입니다. 두 식이 모두 <code>NULL</code>이면 결과는 <code>NULL</code>입니다.</p><p><code>OR</code> 비교의 결과가 워크시트에 표시되는 계산을 만드는 경우 Tableau에 TRUE 및 FALSE가 표시됩니다. 이 설정을 변경하려면 서식 대화 상자의 형식 영역을 사용합니다.</p><p class="note"><b>참고</b>:&nbsp;<code>OR</code> 연산자는 <em>단락 평가</em>를 사용합니다. 즉, 첫 번째 식이 <code>TRUE</code>로 평가되면 두 번째 식은 평가되지 않습니다. 이 기능은 첫 번째 식이 <code>TRUE</code>이고 두 번째 식에서 오류가 발생하는 경우에 유용할 수 있습니다. 이 경우 두 번째 식은 평가되지 않기 때문입니다.</p></td></tr></tbody></table>

### THEN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>IF &lt;test1&gt; <b>THEN</b> &lt;then1&gt; 
							<br>[ELSEIF &lt;test2&gt; <b>THEN</b> &lt;then2&gt;...]
							<br>[ELSE &lt;default&gt;] 
						<br>END</code></td></tr><tr><td>정의</td><td>특정 값이나 테스트가 true인 경우 반환할 결과를 정의하는 데 사용되는 <code>IF</code>, <code>ELSEIF</code> 또는 <code>CASE</code> 식의 필수 부분입니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">IF [Season] = "Summer"&nbsp;<b>THEN</b>&nbsp;'Sandals' <br>ELSEIF&nbsp;[Season] = "Winter"&nbsp;<b>THEN</b>&nbsp;'Boots' <br>ELSE&nbsp;'Sneakers'&nbsp;<br>END</pre><p><i>"Season = Summer이면 Sandals을 반환합니다. 그렇지 않으면 옆의 식을 봅니다. Season = Winter이면 Boots를 반환합니다. 두 식 중 어느 것도 참이 아니면 Sneakers를 반환합니다."</i></p><pre>CASE [Season] <br>WHEN 'Summer' <b>THEN</b> 'Sandals' <br>WHEN 'Winter' <b>THEN</b> 'Boots' <br>ELSE 'Sneakers' <br>END</pre><p><i><i>"Season 필드를 보십시오. 값이 Summer이면 Sandals를 반환합니다. 값이 Winter이면 Boots를 반환합니다. 계산의 옵션 중 Season 필드의 옵션과 일치하는 것이 없으면 Sneakers를 반환합니다."</i></i></p></td></tr><tr><td>참고</td><td><p><a href="#CASE" class="xref">CASE</a>, <a href="#WHEN" class="xref">WHEN</a>, <a href="#IF" class="xref">IF</a>, <a href="#ELSEIF" class="xref">ELSEIF</a>, <a href="#THEN" class="xref">THEN</a>, <a href="#ELSE" class="xref">ELSE</a> 및 <a href="#END" class="xref">END</a>와 함께 사용됩니다.</p></td></tr></tbody></table>

### WHEN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>CASE &lt;expression&gt; 
							<br><b>WHEN</b> &lt;value1&gt; THEN &lt;then1&gt; 
							<br><b>WHEN</b> &lt;value2&gt; THEN &lt;then2&gt; 
							<br>...
						<br>[ELSE &lt;default&gt;]<br>END</code></td></tr><tr><td>정의</td><td><code>CASE</code> 식의 필수 부분입니다. <code>&lt;expression&gt;</code>과 일치하는 첫 번째 <code>&lt;value&gt;</code>를 찾고 해당 <code>&lt;then&gt;</code>을 반환합니다.</td></tr><tr><td>예</td><td><pre>CASE [Season] <br><b>WHEN</b> 'Summer' THEN 'Sandals' <br><b>WHEN</b> 'Winter' THEN 'Boots' <br>ELSE 'Sneakers' <br>END</pre><p><i>"Season 필드를 보십시오. 값이 Summer이면 Sandals를 반환합니다. 값이 Winter이면 Boots를 반환합니다. 계산의 옵션 중 Season 필드의 옵션과 일치하는 것이 없으면 Sneakers를 반환합니다."</i></p></td></tr><tr><td>참고</td><td><p><a href="#CASE" class="xref">CASE</a>, <a href="#THEN" class="xref">THEN</a>, <a href="#ELSE" class="xref">ELSE</a> 및 <a href="#END" class="xref">END</a>와 함께 사용됩니다.</p><p><code>CASE</code>는 다음과 같은 <code>WHEN IN</code> 구성도 지원합니다.</p><pre xml:space="preserve">CASE &lt;expression&gt; <br><b>WHEN IN</b> &lt;set1&gt; THEN &lt;then1&gt; <br><b>WHEN IN</b> &lt;combinedfield&gt; THEN &lt;then2&gt; <br>... <br>ELSE &lt;default&gt; <br>END</pre><p><code>WHEN IN</code>에서 비교하는 값은 집합, 리터럴 값의 목록 또는 결합된 필드여야 합니다. <a href="#IN" class="xref">IN</a>도 참조하십시오.</p></td></tr></tbody></table>

### ZN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ZN(expression)</code></td></tr><tr><td>출력</td><td><code>&lt;expression&gt;</code>의 데이터 유형에 따라 달라지거나 0입니다.</td></tr><tr><td>정의</td><td>null이 아니면 &lt;expression&gt;을 반환하고, 그렇지 않으면 0을 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">ZN([Test Grade])</pre><p><i>"test grade가 null이 아닌 경우 해당 값을 반환합니다. test grade가 null이면 0을 반환합니다."</i></p></td></tr><tr><td>참고</td><td><p><code>ZN</code>은 식이 null인 경우 계산에 지정되지 않고 항상 0이 되는 <a href="#IFNULL" class="xref">IFNULL</a>의 특수한 경우입니다.</p><p><code>ZN</code>은 추가 계산을 수행할 때 특히 유용하며 null은 전체 계산을 null로 렌더링합니다. 그러나 이러한 결과에서 null이 항상 0을 의미하는 것은 아니며 누락된 데이터를 나타낼 수 있으므로 해석할 때는 주의해야 합니다.</p><p><a href="#ISNULL" class="xref">ISNULL</a>도 참조하십시오.</p></td></tr></tbody></table>

집계 함수

### ATTR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ATTR(expression)</code></td></tr><tr><td>정의</td><td>모든 행에 대해 단일 값이 있으면 식의 값을 반환합니다. 그렇지 않으면 별표를 반환합니다. Null 값은 무시됩니다.</td></tr></tbody></table>

### AVG

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>AVG(expression)</code></td></tr><tr><td>정의</td><td>식에서 모든 값의 평균을 반환합니다. Null 값은 무시됩니다.</td></tr><tr><td>참고</td><td><code>AVG</code>는 숫자 필드에서만 사용할 수 있습니다.</td></tr></tbody></table>

### COLLECT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>COLLECT(spatial)</code></td></tr><tr><td>정의</td><td>인수 필드의 값을 결합하는 집계 계산입니다. Null 값은 무시됩니다.</td></tr><tr><td>참고</td><td><code>COLLECT</code>는 공간 필드에만 사용할 수 있습니다.</td></tr></tbody></table>

### CORR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>CORR(expression1, expression2)</code></td></tr><tr><td>출력</td><td>-1부터 1까지의 숫자</td></tr><tr><td>정의</td><td>두 식의 피어슨 상관 계수를 반환합니다.</td></tr><tr><td>예</td><td><pre>example</pre></td></tr><tr><td>참고</td><td><p>피어슨 상관 계수는 두 변수 간의 선형 관계를 측정합니다. 결과는 -1에서 +1(포함) 사이이며, 1은 정확한 양의 선형 관계를 나타내고 0은 변화 사이에 선형 관계가 없음을 나타내고, −1은 정확한 음의 관계를 나타냅니다.</p><p>CORR 결과의 제곱은 선형 추세선 모델의 R-제곱 값에 해당합니다. 자세한 내용은 <a href="https://help.tableau.com/current/pro/desktop/ko-kr/trendlines_add.htm#Terms" target="_blank">추세선 모델 용어</a>를 참조하십시오.</p><p><b>테이블 범위 LOD 식과 함께 사용:</b></p><p>CORR을 사용하면 <a href="https://help.tableau.com/current/pro/desktop/ko-kr/calculations_calculatedfields_lod.htm#Table" target="_blank">테이블 범위 세부 수준 식</a>을 통해 집계되지 않은 분산의 상관 관계를 시각화할 수 있습니다. 예:</p><pre>{CORR(Sales, Profit)}</pre><p>세부 수준 식을 사용하면 상관 관계가 모든 행에서 실행됩니다. <code>CORR(Sales, Profit)</code>(세부 수준 식으로 만들려면 대괄호로 묶지 않아야 함) 같은 수식을 사용하는 경우 분산형 차트의 개별 점과 다른 점 간의 상관 관계(아직 정의되지 않음)가 뷰에 표시됩니다.</p></td></tr><tr><td>데이터베이스 제한 사항</td><td><p><code>CORR</code>는 Tableau 데이터 추출, Cloudera Hive, EXASolution, Firebird(버전 3.0 이상), Google BigQuery, Hortonworks Hadoop Hive, IBM PDA(Netezza), Oracle, PostgreSQL, Presto, SybaseIQ, Teradata, Vertica와 같은 데이터 원본에서 사용할 수 있습니다.</p><p>다른 데이터 원본의 경우 데이터를 추출하거나 <code>WINDOW_CORR</code>를 사용하십시오. <a href="https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_tablecalculation.htm" target="_blank">테이블 계산 함수</a>를 참조하십시오.</p></td></tr></tbody></table>

### COUNT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>COUNT(expression)</code></td></tr><tr><td>정의</td><td>항목 수를 반환합니다. Null 값은 계산되지 않습니다.</td></tr></tbody></table>

### COUNTD

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>COUNTD(expression)</code></td></tr><tr><td>정의</td><td>그룹의 고유 항목 수를 반환합니다. Null 값은 계산되지 않습니다.</td></tr></tbody></table>

### COVAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>COVAR(expression1, expression2)</code></td></tr><tr><td>정의</td><td>두 식의 <i>표본</i> 공분산을 반환합니다.</td></tr><tr><td>참고</td><td><p>공분산은 두 변수가 함께 변화하는 정도를 정량화합니다. 양의 공분산은 두 변수가 같은 방향으로 이동하는 경향을 나타냅니다. 즉, 한 변수의 값이 커질수록 다른 변수의 값도 평균적으로 커집니다. <i>표본 공분산</i>에서는 Null이 아닌 n - 1개의 데이터 요소를 사용하여 공분산 계산을 정규화합니다. 모집단 공분산(<code>COVARP</code> 함수로 사용할 수 있음)에서 사용되는 n개가 아니라는 것에 주의하십시오. 데이터가 대규모 모집단의 분산을 예측하는 데 사용되는 임의 샘플인 경우 표본 공분산을 선택하는 것이 좋습니다.</p><p><code>COVAR([profit], [profit])</code> 같이 <code>&lt;expression1&gt;</code>과 <code>&lt;expression2&gt;</code>가 동일한 경우 <code>COVAR</code>은 값이 분산된 정도를 나타내는 값을 반환합니다.</p><p><code>COVAR(X, X)</code> 값은 <code>VAR(X)</code> 값에 해당하며 <code>STDEV(X)^2</code> 값에도 해당합니다.</p></td></tr><tr><td>데이터베이스 제한 사항</td><td><p><code>COVAR</code>는 Tableau 데이터 추출, Cloudera Hive, EXASolution, Firebird(버전 3.0 이상), Google BigQuery, Hortonworks Hadoop Hive, IBM PDA(Netezza), Oracle, PostgreSQL, Presto, SybaseIQ, Teradata, Vertica와 같은 데이터 원본에서 사용할 수 있습니다.</p><p>다른 데이터 원본의 경우 데이터를 추출하거나 <code>WINDOW_COVAR</code>를 사용하십시오. <a href="https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_tablecalculation.htm" target="_blank">테이블 계산 함수</a>를 참조하십시오.</p></td></tr></tbody></table>

### COVARP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>COVARP(expression 1, expression2)</code></td></tr><tr><td>정의</td><td>두 식의 <i>모집단 공분산</i>을 반환합니다.</td></tr><tr><td>참고</td><td><p>공분산은 두 변수가 함께 변화하는 정도를 정량화합니다. 양의 공분산은 두 변수가 같은 방향으로 이동하는 경향을 나타냅니다. 즉, 한 변수의 값이 커질수록 다른 변수의 값도 평균적으로 커집니다. <i>모집단 공분산</i>은 표본 공분산에 (n-1)/n을 곱한 값입니다. 여기서, n은 Null이 아닌 데이터 요소의 총 수입니다. 항목의 임의 하위 집합만 있어 <code>COVAR</code> 함수를 사용하는 표본 공분산이 적합한 경우와 달리 관심 대상인 모든 항목에서 데이터를 사용할 수 있는 경우 모집단 공분산을 선택하는 것이 좋습니다.</p><p><code>COVARP([profit], [profit])</code> 같이 <code>&lt;expression1&gt;</code>과 <code>&lt;expression2&gt;</code>가 동일한 경우 <code>COVARP</code>은 값이 분산된 정도를 나타내는 값을 반환합니다. 참고: <code>COVARP(X, X)</code> 값은 <code>VARP(X)</code> 값에 해당하며 <code>STDEVP(X)^2</code> 값에도 해당합니다.</p></td></tr><tr><td>데이터베이스 제한 사항</td><td><p><code>COVARP</code>은 Tableau 데이터 추출, Cloudera Hive, EXASolution, Firebird(버전 3.0 이상), Google BigQuery, Hortonworks Hadoop Hive, IBM PDA(Netezza), Oracle, PostgreSQL, Presto, SybaseIQ, Teradata, Vertica와 같은 데이터 원본에서 사용할 수 있습니다.</p><p>다른 데이터 원본의 경우 데이터를 추출하거나 <code>WINDOW_COVAR</code>를 사용하십시오. <a href="https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_tablecalculation.htm" target="_blank">테이블 계산 함수</a>를 참조하십시오.</p></td></tr></tbody></table>

### MAX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>MAX(expression)</code> 또는 <code>MAX(expr1, expr2)</code></td></tr><tr><td>출력</td><td>인수와 동일한 데이터 유형이거나, 인수의 일부가 null인 경우 <code>NULL&nbsp;</code>값이 출력됩니다.</td></tr><tr><td>정의</td><td><p>두 인수의 최대값을 반환합니다(두 인수가 동일한 데이터 유형이어야 함).</p><p><code>MAX</code> 함수를 단일 필드에 집계로 적용할 수도 있습니다.</p></td></tr><tr><td>예</td><td><pre xml:space="preserve">MAX(4,7) = 7<br>MAX(#3/25/1986#, #2/20/2021#) = #2/20/2021# <br>MAX([Name]) = "Zander"</pre></td></tr><tr><td>참고</td><td><p><b>문자열의 경우</b></p><p><code>MAX</code>는 일반적으로 사전순으로 마지막에 오는 값입니다.</p><p class="note">데이터베이스 데이터 원본의 경우 <code>MAX</code> 문자열 값은 데이터베이스가 해당 열에 정의한 정렬 순서에서 가장 높은 값을 찾습니다.</p><p><b>날짜의 경우</b></p><p>날짜의 경우 <code>MAX</code>는 가장 최근 날짜입니다. <code>MAX</code>가 집계인 경우 결과에 날짜 계층 구조가 없습니다. <code>MAX</code>가 비교인 경우 결과에 날짜 계층 구조가 유지됩니다.</p><p><b>집계 형식</b></p><p><code>MAX(expression)</code>는 집계 함수이며 단일 집계 결과를 반환합니다. 이는 비주얼리제이션에서 <code>AGG(expression)</code>와 같이 표시됩니다.</p><p><b>비교 형식</b></p><p><code>MAX(expr1, expr2)</code>는 두 값을 비교하여 행 수준 값을 반환합니다.</p><p><code><a href="#MIN" class="xref">MIN</a></code>도 참조하십시오.</p></td></tr></tbody></table>

### MEDIAN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>MEDIAN(expression)</code></td></tr><tr><td>정의</td><td>모든 레코드에 대한 식의 중앙값을 반환합니다. Null 값은 무시됩니다.</td></tr><tr><td>참고</td><td><code>MEDIAN</code>는 숫자 필드에서만 사용할 수 있습니다.</td></tr><tr><td>데이터베이스 제한 사항</td><td><p><code>MEDIAN</code>은 데이터 원본이 Access, Amazon Redshift, Cloudera Hadoop, HP Vertica, IBM DB2, IBM PDA (Netezza), Microsoft SQL Server, MySQL, SAP HANA, Teradata인 경우 사용할 수 <b>없습니다</b>.</p><p>다른 데이터 원본의 경우 데이터를 추출 파일로 추출하여 이 함수를 사용할 수 있습니다. <a href="https://help.tableau.com/current/pro/desktop/ko-kr/extracting_data.htm" target="_blank">데이터 추출</a>을 참조하십시오.</p></td></tr></tbody></table>

### MIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>MIN(expression)</code> 또는 <code>MIN(expr1, expr2)</code></td></tr><tr><td>출력</td><td>인수와 동일한 데이터 유형이거나, 인수의 일부가 null인 경우 <code>NULL&nbsp;</code>값이 출력됩니다.</td></tr><tr><td>정의</td><td><p>두 인수의 최소값을 반환합니다(두 인수가 동일한 데이터 유형이어야 함).</p><p><code>MIN </code>함수를 단일 필드에 집계로 적용할 수도 있습니다.</p></td></tr><tr><td>예</td><td><pre xml:space="preserve">MIN(4,7) = 4<br>MIN(#3/25/1986#, #2/20/2021#) = #3/25/1986#<br>MIN([Name]) = "Abebi"</pre></td></tr><tr><td>참고</td><td><p><b>문자열의 경우</b></p><p><code>MIN</code>은 일반적으로 사전순으로 맨 처음 나타나는 값입니다.</p><p class="note">데이터베이스 데이터 원본의 경우 <code>MIN</code> 문자열 값은 데이터베이스가 해당 열에 정의한 정렬 순서에서 가장 낮은 값을 찾습니다.</p><p><b>날짜의 경우</b></p><p>날짜의 경우 <code>MIN</code>은 가장 이른 날짜입니다. <code>MIN</code>가 집계인 경우 결과에 날짜 계층 구조가 없습니다. <code>MIN</code>가 비교인 경우 결과에 날짜 계층 구조가 유지됩니다.</p><p><b>집계 형식</b></p><p><code>MIN(expression)</code>는 집계 함수이며 단일 집계 결과를 반환합니다. 이는 비주얼리제이션에서 <code>AGG(expression)</code>와 같이 표시됩니다.</p><p><b>비교 형식</b></p><p><code>MIN(expr1, expr2)</code>는 두 값을 비교하여 행 수준 값을 반환합니다.</p><p><code><a href="#MAX" class="xref">MAX</a></code>도 참조하십시오.</p></td></tr></tbody></table>

### PERCENTILE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>PERCENTILE(expression, number)</code></td></tr><tr><td>정의</td><td>지정된 식에서 지정한 <code>&lt;number&gt;</code>에 해당하는 백분위수 값을 반환합니다. <code>&lt;number&gt;</code>는 0과 1을 포함하여 0에서 1 사이의 상수여야 합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">PERCENTILE([Score], 0.9)</pre></td></tr><tr><td>데이터베이스 제한 사항</td><td><p>이 함수는 레거시가 아닌 Microsoft Excel 및 텍스트 파일 연결, 추출 및 추출 전용 데이터 원본 유형(예: Google Analytics, OData 또는 Salesforce), Sybase IQ 15.1 이상 데이터 원본, Oracle 10 이상 데이터 원본, Cloudera Hive 및 Hortonworks Hadoop Hive 데이터 원본, EXASolution 4.2 이상 데이터 원본 등의 데이터 원본에 사용할 수 있습니다.</p><p>다른 데이터 원본의 경우 데이터를 추출 파일로 추출하여 이 함수를 사용할 수 있습니다. <a href="https://help.tableau.com/current/pro/desktop/ko-kr/extracting_data.htm" target="_blank">데이터 추출</a>을 참조하십시오.</p></td></tr></tbody></table>

### STDEV

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>STDEV(expression)</code></td></tr><tr><td>정의</td><td>샘플 모집단을 기준으로 주어진 식에 있는 모든 값의 통계적 표준 편차를 반환합니다.</td></tr></tbody></table>

### STDEVP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>STDEVP(expression)</code></td></tr><tr><td>정의</td><td>편향 모집단을 기준으로 주어진 식에 있는 모든 값의 통계적 표준 편차를 반환합니다.</td></tr></tbody></table>

### SUM

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>SUM(expression)</code></td></tr><tr><td>정의</td><td>식에서 모든 값의 합계를 반환합니다. Null 값은 무시됩니다.</td></tr><tr><td>참고</td><td><code>SUM</code>는 숫자 필드에서만 사용할 수 있습니다.</td></tr></tbody></table>

### VAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>VAR(expression)</code></td></tr><tr><td>정의</td><td>샘플 모집단을 기준으로 주어진 식에 있는 모든 값의 통계적 분산을 반환합니다.</td></tr></tbody></table>

### VARP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>VARP(expression)</code></td></tr><tr><td>정의</td><td>전체 모집단을 기준으로 주어진 식에 있는 모든 값의 통계적 분산을 반환합니다.</td></tr></tbody></table>

사용자 함수

### FULLNAME( )

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>FULLNAME( )</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td><p>현재 사용자의 전체 이름을 반환합니다.</p></td></tr><tr><td>예</td><td><pre>FULLNAME( )</pre><p>로그인한 사용자의 전체 이름(예: "Hamlin Myrer")을 반환합니다.</p><pre xml:space="preserve">[Manager] = FULLNAME( )</pre><p>관리자 "Hamlin Myrer"가 로그인된 경우 이 예에서는 뷰의 관리자 필드에 "Hamlin Myrer"가 포함된 경우에만 TRUE를 반환합니다.</p></td></tr><tr><td>참고</td><td><p>이 함수는 다음을 확인합니다.</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 및 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>: 로그인한 사용자의 전체 이름</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: 사용자의 로컬 또는 네트워크 전체 이름</li></ul><p><b>사용자 필터</b></p><p><code>[Username field] = FULLNAME( )</code> 등의 계산된 필드를 필터로 사용하면 서버에 로그인한 사람과 관련된 데이터만 표시하는 사용자 필터를 만들 수 있습니다.</p></td></tr></tbody></table>

### ISFULLNAME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ISFULLNAME("User Full Name")</code></td></tr><tr><td>출력</td><td>부울</td></tr><tr><td>정의</td><td><p>현재 사용자의 전체 이름이 지정된 전체 이름과 일치하면 <code>TRUE</code>를 반환하고 그렇지 않으면 <code>FALSE</code>를 반환합니다.</p></td></tr><tr><td>예</td><td><pre>ISFULLNAME("Hamlin Myrer")</pre></td></tr><tr><td>참고</td><td><p><code>&lt;"User Full Name"&gt;</code> 인수는 필드 값이 아닌 리터럴 문자열이어야 합니다.</p><p>이 함수는 다음을 확인합니다.</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 및 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>: 로그인한 사용자의 전체 이름</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: 사용자의 로컬 또는 네트워크 전체 이름</li></ul></td></tr></tbody></table>

### ISMEMBEROF

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ISMEMBEROF("Group Name")</code></td></tr><tr><td>출력</td><td>부울 또는 null</td></tr><tr><td>정의</td><td><p>현재 Tableau를 사용하고 있는 사람이 지정된 문자열과 일치하는 그룹의 멤버인 경우 <code>TRUE</code>를 반환하고, 멤버가 아닌 경우 <code>FALSE</code>를 반환하고, 로그인하지 않은 경우 <code>NULL</code>을 반환합니다.</p></td></tr><tr><td>예</td><td><pre>ISMEMBEROF('Superstars')</pre><pre>ISMEMBEROF('domain.lan\Sales')</pre></td></tr><tr><td>참고</td><td><p><code>&lt;"Group Full Name"&gt;</code> 인수는 필드 값이 아닌 리터럴 문자열이어야 합니다.</p><p>사용자가 <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 또는 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>에 로그인한 경우 그룹 멤버십은 Tableau 그룹에 따라 결정됩니다. 주어진 문자열이 "All Users"인 경우 함수는 TRUE를 반환합니다.</p><p><code>ISMEMBEROF( )</code> 함수에 Active Directory 도메인도 사용할 수 있습니다. 계산에서 그룹 이름을 사용하여 Active Directory 도메인이 선언되어야 합니다.</p><p>사용자의 그룹 멤버십이 변경되면 그룹 멤버십을 기반으로 하는 데이터의 변경 사항이 통합 문서나 새 세션의 뷰에 반영됩니다. 기존 세션에는 오래된 데이터가 반영됩니다.</p></td></tr></tbody></table>

### ISUSERNAME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ISUSERNAME("username")</code></td></tr><tr><td>출력</td><td>부울</td></tr><tr><td>정의</td><td>현재 사용자의 사용자 이름이 지정된 사용자 이름과 일치하면 <code>TRUE</code>를 반환하고, 일치하지 않으면 <code>FALSE</code>를 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">ISUSERNAME("hmyrer")</pre></td></tr><tr><td>참고</td><td><p><code>&lt;"username"&gt;</code> 인수는 필드 값이 아닌 리터럴 문자열이어야 합니다.</p><p>이 함수는 다음을 확인합니다.</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 및 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>: 로그인한 사용자의 사용자 이름</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: 사용자의 로컬 또는 네트워크 사용자 이름</li></ul></td></tr></tbody></table>

### USERDOMAIN( )

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>USERDOMAIN(&nbsp;)</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td>현재 사용자의 도메인을 반환합니다.</td></tr><tr><td>참고</td><td><p>이 함수는 다음을 확인합니다.</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 및 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>: 로그인한 사용자의 사용자 도메인</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: 사용자가 도메인에 있는 경우 로컬 도메인</li></ul></td></tr></tbody></table>

### USERNAME( )

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>USERNAME( )</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td>현재 사용자의 사용자 이름을 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">USERNAME( )</pre><p>로그인한 사용자의 사용자 이름(예: "hmyrer")을 반환합니다.</p><pre xml:space="preserve">[Manager] = USERNAME( )</pre><p>관리자 "hmyrer"가 로그인된 경우 이 예에서는 뷰의 관리자 필드에 "hmyrer"가 포함된 경우에만 TRUE를 반환합니다.</p></td></tr><tr><td>참고</td><td><p>이 함수는 다음을 확인합니다.</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 및 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>: 로그인한 사용자의 사용자 이름</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: 사용자의 로컬 또는 네트워크 사용자 이름</li></ul><p><b>사용자 필터</b></p><p><code>[Username field] = USERNAME( )</code> 등의 계산된 필드를 필터로 사용하면 서버에 로그인한 사람과 관련된 데이터만 표시하는 사용자 필터를 만들 수 있습니다.</p></td></tr></tbody></table>

### USERATTRIBUTE

**참고**: 이 함수를 사용하기 전에 [데이터 액세스를 제어하고 사용자 지정하는 사용자 특성 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_user.htm#user_attributes)를 참조하십시오. 자세한 내용은 워크플로우에 따라 Embedding API v3 도움말의 [인증 및 내장된 뷰(영문)](https://help.tableau.com/current/api/embedding_api/ko-kr/docs/embedding_api_auth.html), Tableau Cloud [OIDC](https://help.tableau.com/current/online/ko-kr/openid_auth_server_config.htm#user_attributes) 또는 [SAML](https://help.tableau.com/current/online/ko-kr/saml_config_site.htm#user_attributes) 항목 또는 Tableau Server [OIDC](https://help.tableau.com/current/server/ko-kr/openid_auth_requirements.htm#user_attributes) 또는 [SAML](https://help.tableau.com/current/server/ko-kr/config_saml.htm#user_attributes) 항목을 참조하십시오.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>USERATTRIBUTE('attribute_name')</code></td></tr><tr><td>출력</td><td>문자열 또는 null</td></tr><tr><td>정의</td><td><p><code>&lt;'attribute_name'&gt;</code>이 (연결된 앱, UAT, OIDC 클레임을 통해) Tableau로 전달된 JWT 또는 SAML XML 응답에 포함된 경우 계산은 <code>&lt;'attribute_name'&gt;</code>의 첫 번째 값을 반환합니다.</p><p><code>&lt;'attribute_name'&gt;</code>이 없는 경우 null을 반환합니다.</p></td></tr><tr><td>예</td><td><p>'Region'이 JWT 또는 SAML 응답에 포함되어 Tableau로 전달되는 사용자 특성이라고 가정하겠습니다.</p><p>이 경우 통합 문서 작성자는 지정된 지역을 기준으로 데이터를 필터링하도록 비주얼리제이션을 설정할 수 있습니다. 이 필터에서 다음 계산을 참조할 수 있습니다.</p><pre xml:space="preserve">[Region] = USERATTRIBUTE("Region")</pre><p>서부 지역의 User2가 내장된 비주얼리제이션을 볼 때 Tableau는 서부 지역의 해당하는 데이터만 표시합니다.</p></td></tr><tr><td>참고</td><td><code>&lt;'attribute_name'&gt;</code>에서 여러 값이 반환될 것으로 예상되는 경우 <code>USERATTRIBUTEINCLUDES</code> 함수를 사용할 수 있습니다.</td></tr></tbody></table>

### USERATTRIBUTEINCLUDES

**참고**: 이 함수를 사용하기 전에 [데이터 액세스를 제어하고 사용자 지정하는 사용자 특성 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_user.htm#user_attributes)를 참조하십시오. 자세한 내용은 워크플로우에 따라 Embedding API v3 도움말의 [인증 및 내장된 뷰(영문)](https://help.tableau.com/current/api/embedding_api/ko-kr/docs/embedding_api_auth.html), Tableau Cloud [OIDC](https://help.tableau.com/current/online/ko-kr/openid_auth_server_config.htm#user_attributes) 또는 [SAML](https://help.tableau.com/current/online/ko-kr/saml_config_site.htm#user_attributes) 항목 또는 Tableau Server [OIDC](https://help.tableau.com/current/server/ko-kr/openid_auth_requirements.htm#user_attributes) 또는 [SAML](https://help.tableau.com/current/server/ko-kr/config_saml.htm#user_attributes) 항목을 참조하십시오.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>USERATTRIBUTEINCLUDES('attribute_name', 'expected_value')</code></td></tr><tr><td>출력</td><td>부울</td></tr><tr><td>정의</td><td><p>다음이 모두 참인 경우 <code>TRUE</code>를 반환합니다.</p><ul><li><code>&lt;'attribute_name'&gt;</code>이 (연결된 앱, UAT, OIDC 클레임을 통해) Tableau로 전달된 JWT 또는 SAML XML 응답에 포함된 경우</li><li><code>&lt;'attribute_name'&gt;</code> 값 중 하나가 <code>&lt;'expected_value'&gt;</code>와 같은 경우.</li></ul><p>그렇지 않으면 <code>FALSE</code>를 반환합니다.</p></td></tr><tr><td>예</td><td><p>'Region'이 JWT 또는 SAML 응답에 포함되어 Tableau로 전달되는 사용자 특성이라고 가정하겠습니다.</p><p>이 경우 통합 문서 작성자는 지정된 지역을 기준으로 데이터를 필터링하도록 비주얼리제이션을 설정할 수 있습니다. 이 필터에서 다음 계산을 참조할 수 있습니다.</p><pre xml:space="preserve">USERATTRIBUTEINCLUDES('Region', [Region])</pre><p>서부 지역의 User2가 내장된 비주얼리제이션에 액세스하면 Tableau가 Region 사용자 특성이 [Region] 필드 값 중 하나와 일치하는지 확인합니다. 참인 경우 비주얼리제이션에 해당하는 데이터가 표시됩니다.</p><p>북부 지역의 User3이 동일한 비주얼리제이션에 액세스할 때는 [Region] 필드 값과 일치하는 데이터가 없기 때문에 어떤 데이터도 표시되지 않습니다.</p></td></tr></tbody></table>

테이블 계산

### FIRST( )

* * *

현재 행에서 파티션에 있는 첫 번째 행까지의 행 수를 반환합니다. 예를 들어 아래 뷰는 분기별 매출을 보여 줍니다. Date 파티션 내에서 FIRST()를 계산하는 경우, 두 번째 행에서 첫 번째 행의 오프셋은 -1입니다.

![FIRST 테이블 계산입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tablecalc_first.png)

#### 예

현재 행 인덱스가 3이면 `FIRST() = -2`입니다.

### INDEX( )

* * *

값에 대한 정렬 없이 파티션에 있는 현재 행의 인덱스를 반환합니다. 첫 번째 행 인덱스는 1에서 시작합니다. 예를 들어 아래 테이블은 분기별 매출을 보여 줍니다. Date 파티션 내에서 INDEX()를 계산하는 경우 각 행의 인덱스는 1, 2, 3, 4 등입니다.

![INDEX 테이블 계산입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tablecalc_index.png)

#### 예

파티션의 세 번째 행의 경우 `INDEX() = 3`입니다.

### LAST( )

* * *

현재 행에서 파티션에 있는 마지막 행까지의 행 수를 반환합니다. 예를 들어 아래 테이블은 분기별 매출을 보여 줍니다. Date 파티션 내에서 LAST()를 계산하는 경우 두 번째 행에서 마지막 행의 오프셋은 5입니다.

![LAST 테이블 계산입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tablecalc_last.png)

#### 예

현재 행 인덱스가 3/7인 경우 `LAST() = 4`입니다.

### LOOKUP(expression, \[offset\])

* * *

현재 행의 기준 오프셋으로 지정된 대상 행에서 식의 값을 반환합니다. 파티션의 첫 번째/마지막 행을 기준으로 대상에 대한 오프셋 정의의 일부분으로 FIRST() + n 및 LAST() - n을 사용합니다. `offset`이 생략되면 필드 메뉴에서 비교 대상 행을 설정할 수 있습니다. 대상 행을 확인할 수 없으면 함수는 NULL을 반환합니다.

아래 뷰는 분기별 매출을 보여 줍니다. Date 파티션 내에서 `LOOKUP (SUM(Sales), 2)`를 계산하는 경우 각 행에 이후 2분기의 매출 값이 표시됩니다.

![LOOKUP 테이블 계산입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tablecalc_lookup.png)

#### 예

`LOOKUP(SUM([Profit]), FIRST()+2)`는 파티션의 세 번째 행에서 SUM(Profit)을 계산합니다.

### MODEL\_EXTENSION 함수

모델 확장 프로그램 함수는 다음과 같습니다.

- MODEL\_EXTENSION\_BOOL
- MODEL\_EXTENSION\_INT
- MODEL\_EXTENSION\_REAL
- MODEL\_EXTENSION\_STRING

이들은 R, TabPy 또는 Matlab과 같은 외부 서비스에서 배포된 모델에 데이터를 전달하는 데 사용됩니다. [분석 확장 프로그램](https://help.tableau.com/current/pro/desktop/ko-kr/r_connection_manage.htm)을 참조하십시오.

### MODEL\_PERCENTILE(target\_expression, predictor\_expression(s))

* * *

대상 식 및 기타 예측자에 의해 정의된 대로 예상 값이 관찰된 마크보다 작거나 같을 확률(0과 1 사이)을 반환합니다. 이것은 누적 분포 함수(CDF)라고도 하는 사후 예측 분포 함수입니다.

이 함수는 MODEL\_QUANTILE의 역입니다. 예측 모델링 함수에 대한 자세한 내용은 [Tableau에서 예측 모델링 함수가 작동하는 방식](https://help.tableau.com/current/pro/desktop/ko-kr/predictions_overview.htm)을 참조하십시오.

#### 예

다음 수식은 주문 수에 대해 조정된 매출 합계에 대한 마크의 사분위수를 반환합니다.

`MODEL_PERCENTILE(SUM([Sales]), COUNT([Orders]))`

### MODEL\_QUANTILE(quantile, target\_expression, predictor\_expression(s))

* * *

지정된 사분위수에서 대상 식 및 기타 예측자에 의해 정의되는 확률 범위 내에서 대상 숫자 값을 반환합니다. 이것은 사후 예측 사분위수입니다.

이 함수는 MODEL\_PERCENTILE의 역입니다. 예측 모델링 함수에 대한 자세한 내용은 [Tableau에서 예측 모델링 함수가 작동하는 방식](https://help.tableau.com/current/pro/desktop/ko-kr/predictions_overview.htm)을 참조하십시오.

#### 예

다음 수식은 주문 수에 대해 중앙값(0.5) 예측 매출 합계를 반환합니다.

`MODEL_QUANTILE(0.5, SUM([Sales]), COUNT([Orders]))`

### PREVIOUS\_VALUE(expression)

* * *

이전 행에서 이 계산의 값을 반환합니다. 현재 행이 파티션의 첫 번째 행이면 주어진 식을 반환합니다.

#### 예

`SUM([Profit]) * PREVIOUS_VALUE(1)`은 SUM(Profit)의 누계 곱을 계산합니다.

### RANK(expression, \['asc' | 'desc'\])

* * *

파티션에 있는 현재 행의 표준 경쟁 순위를 반환합니다. 같은 값에 같은 순위가 할당되었습니다. 오름차순 또는 내림차순을 지정하려면 선택 사항 `'asc' | 'desc'` 인수를 사용합니다. 기본 순서는 내림차순입니다.

이 함수를 사용하면 값 집합 (6, 9, 9, 14)의 순위가 (4, 2, 2, 1)로 지정됩니다.

Null은 순위 지정 함수에서 무시됩니다. Null은 번호가 지정되지 않고 백분위수 순위 계산에서 총 레코드 수에 대해 계산되지 않습니다.

서로 다른 순위 지정 옵션에 대한 자세한 내용은 [순위 계산](https://help.tableau.com/current/pro/desktop/ko-kr/calculations_tablecalculations_definebasic_runningtotal.htm#Rank)를 참조하십시오.

#### 예

다음 그림은 값 집합에 대한 다양한 순위 함수(RANK, RANK\_DENSE, RANK\_MODIFIED, RANK\_PERCENTILE 및 RANK\_UNIQUE)의 효과를 보여 줍니다. 데이터 집합에는 14명의 학생(Student A ~ Student N)에 대한 정보가 포함되어 있습니다. Age 열에는 각 학생의 현재 나이가 표시됩니다. 모든 학생은 17살에서 20살 사이입니다. 나머지 열에는 항상 함수의 기본 순서(오름차순 또는 내림차순)를 전제로 하여 나이 값 집합에 대한 각 순위 함수의 효과가 표시됩니다.

![다양한 순위 방법을 사용하여 학생 나이 순위를 비교한 테이블입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/rank_compare.png)

### RANK\_DENSE(expression, \['asc' | 'desc'\])

* * *

파티션에 있는 현재 행의 조밀 순위를 반환합니다. 동일한 값에는 동일한 순위가 할당되지만 숫자 시퀀스에 간격이 삽입되지 않습니다. 오름차순 또는 내림차순을 지정하려면 선택 사항 `'asc' | 'desc'` 인수를 사용합니다. 기본 순서는 내림차순입니다.

이 함수를 사용하면 값 집합 (6, 9, 9, 14)의 순위가 (3, 2, 2, 1)로 지정됩니다.

Null은 순위 지정 함수에서 무시됩니다. Null은 번호가 지정되지 않고 백분위수 순위 계산에서 총 레코드 수에 대해 계산되지 않습니다.

서로 다른 순위 지정 옵션에 대한 자세한 내용은 [순위 계산](https://help.tableau.com/current/pro/desktop/ko-kr/calculations_tablecalculations_definebasic_runningtotal.htm#Rank)를 참조하십시오.

### RANK\_MODIFIED(expression, \['asc' | 'desc'\])

* * *

파티션에 있는 현재 행의 수정된 경쟁 순위를 반환합니다. 같은 값에 같은 순위가 할당되었습니다. 오름차순 또는 내림차순을 지정하려면 선택 사항 `'asc' | 'desc'` 인수를 사용합니다. 기본 순서는 내림차순입니다.

이 함수를 사용하면 값 집합 (6, 9, 9, 14)의 순위가 (4, 3, 3, 1)로 지정됩니다.

Null은 순위 지정 함수에서 무시됩니다. Null은 번호가 지정되지 않고 백분위수 순위 계산에서 총 레코드 수에 대해 계산되지 않습니다.

서로 다른 순위 지정 옵션에 대한 자세한 내용은 [순위 계산](https://help.tableau.com/current/pro/desktop/ko-kr/calculations_tablecalculations_definebasic_runningtotal.htm#Rank)를 참조하십시오.

### RANK\_PERCENTILE(expression, \['asc' | 'desc'\])

* * *

파티션에 있는 현재 행의 백분위수 순위를 반환합니다. 오름차순 또는 내림차순을 지정하려면 선택 사항 `'asc' | 'desc'` 인수를 사용합니다. 기본값은 오름차순입니다.

이 함수를 사용하면 값 집합 (6, 9, 9, 14)의 순위가 (0.00, 0.67, 0.67, 1.00)으로 지정됩니다.

Null은 순위 지정 함수에서 무시됩니다. Null은 번호가 지정되지 않고 백분위수 순위 계산에서 총 레코드 수에 대해 계산되지 않습니다.

서로 다른 순위 지정 옵션에 대한 자세한 내용은 [순위 계산](https://help.tableau.com/current/pro/desktop/ko-kr/calculations_tablecalculations_definebasic_runningtotal.htm#Rank)를 참조하십시오.

### RANK\_UNIQUE(expression, \['asc' | 'desc'\])

* * *

파티션에 있는 현재 행의 고유 순위를 반환합니다. 값이 동일하면 다른 순위가 할당됩니다. 오름차순 또는 내림차순을 지정하려면 선택 사항 `'asc' | 'desc'` 인수를 사용합니다. 기본 순서는 내림차순입니다.

이 함수를 사용하면 값 집합 (6, 9, 9, 14)의 순위가 (4, 2, 3, 1)로 지정됩니다.

Null은 순위 지정 함수에서 무시됩니다. Null은 번호가 지정되지 않고 백분위수 순위 계산에서 총 레코드 수에 대해 계산되지 않습니다.

서로 다른 순위 지정 옵션에 대한 자세한 내용은 [순위 계산](https://help.tableau.com/current/pro/desktop/ko-kr/calculations_tablecalculations_definebasic_runningtotal.htm#Rank)를 참조하십시오.

### RUNNING\_AVG(expression)

* * *

파티션에 있는 첫 번째 행에서 현재 행까지 주어진 식의 누계 평균을 반환합니다.

아래 뷰는 분기별 매출을 보여 줍니다. Date 파티션 내에서 `RUNNING_AVG(SUM([Sales])`를 계산하는 경우 결과는 각 분기에 대한 매출 값의 누계 평균입니다.

![이동 평균이 있는 테이블 계산입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tablecalc_runningavg.png)

#### 예

`RUNNING_AVG(SUM([Profit]))`는 SUM(Profit)의 누계 평균을 계산합니다.

### RUNNING\_COUNT(expression)

* * *

파티션에 있는 첫 번째 행에서 현재 행까지 주어진 식의 누계 카운트를 반환합니다.

#### 예

`RUNNING_COUNT(SUM([Profit]))`는 SUM(Profit)의 누계 카운트를 계산합니다.

### RUNNING\_MAX(expression)

* * *

파티션에 있는 첫 번째 행에서 현재 행까지 주어진 식의 누계 최대값을 반환합니다.

![누계 최대값이 있는 테이블 계산입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tablecalc_runningmax.png)

#### 예

`RUNNING_MAX(SUM([Profit]))`는 SUM(Profit)의 누계 최대값을 계산합니다.

### RUNNING\_MIN(expression)

* * *

파티션에 있는 첫 번째 행에서 현재 행까지 주어진 식의 누계 최소값을 반환합니다.

![누계 최소값이 있는 테이블 계산입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tablecalc_runningmin.png)

#### 예

`RUNNING_MIN(SUM([Profit]))`는 SUM(Profit)의 누계 최소값을 계산합니다.

### RUNNING\_SUM(expression)

* * *

파티션에 있는 첫 번째 행에서 현재 행까지 주어진 식의 누계 합계를 반환합니다.

![누적 합계가 있는 테이블 계산입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tablecalc_runningsum.png)

#### 예

`RUNNING_SUM(SUM([Profit]))`는 SUM(Profit)의 누계 합계를 계산합니다.

### SIZE()

* * *

파티션의 행 수를 반환합니다. 예를 들어 아래 뷰는 분기별 매출을 보여 줍니다. Date 파티션 내에 일곱 개의 행이 있으며 Date 파티션의 Size()는 7입니다.

![SIZE 테이블 계산입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tablecalc_size.png)

#### 예

현재 파티션에 5개의 행이 있으면 `SIZE() = 5`입니다.

### SCRIPT\_ 함수

스크립트 함수:

- SCRIPT\_BOOL
- SCRIPT\_INT
- SCRIPT\_REAL
- SCRIPT\_STRING

이들은 R, TabPy, Matlab 등의 외부 서비스에 데이터를 전달하는 데 사용됩니다. [분석 확장 프로그램](https://help.tableau.com/current/pro/desktop/ko-kr/r_connection_manage.htm)을 참조하십시오.

### TOTAL(expression)

* * *

테이블 계산 파티션 내의 지정된 식에 대한 총계를 반환합니다.

#### 예

다음 뷰에서 시작한다는 것을 전제로 합니다.

![TOTAL 테이블 계산입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tablecalc_total.png)

계산 에디터를 열고 총액을 나타내는 Totality로 이름을 지정하여 새 필드를 만듭니다.

![매출 총액의 테이블 계산입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tablecalc_total2.png)

그런 다음 Totality를 텍스트로 끌어와 SUM(Sales)를 바꿉니다. 뷰는 기본 다음을 사용하여 계산 값을 기반으로 값을 합계하는 방식으로 변경됩니다.

![비주얼리제이션에 추가된 테이블 계산입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tablecalc_total3.png)

그렇다면 기본 다음을 사용하여 계산 값은 무엇일까요? 데이터 패널에서 Totality를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하여 편집을 선택하면 정보의 추가 부분을 사용할 수 있게 됩니다.

![매출 총액의 테이블 계산입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tablecalc_total4.png)

기본 다음을 사용하여 계산 값은 테이블(옆으로)입니다. 결과에서 Totality는 테이블의 각 행별 값의 합계입니다. 따라서 각 행에 나타나는 값은 원래 버전의 테이블 값의 합계입니다.

원래 테이블의 2011/Q1 행 값은 $8601, $6579, $44262 및 $15006였습니다. Totality가 SUM(Sales)을 바꾼 후에 테이블의 값은 모두 $74,448이며 이는 원래 값 4개의 합계입니다.

Totality를 텍스트로 끌어오면 그 옆에 삼각형이 표시됩니다.

![마크 카드에 표시되고 비주얼리제이션에 추가된 테이블 계산입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tablecalc_total5.png)

이는 이 필드가 테이블 계산임을 나타냅니다. 필드를 마우스 오른쪽 단추로 클릭하고 테이블 계산 편집을 선택하여 함수를 다른 다음을 사용하여 계산 값으로 리디렉션합니다. 예를 들어 테이블(아래로)로 설정할 수 있습니다. 이 경우 테이블 모양은 다음과 같습니다.

![마크 카드에 표시되고 비주얼리제이션에 추가된 테이블 계산입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tablecalc_total6.png)

### TOTAL(expression)

* * *

테이블 계산 파티션 내의 지정된 식에 대한 총계를 반환합니다.

#### 예

다음 뷰에서 시작한다는 것을 전제로 합니다.

![TOTAL 테이블 계산입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tablecalc_total.png)

계산 에디터를 열고 총액을 나타내는 Totality로 이름을 지정하여 새 필드를 만듭니다.

![매출 총액의 테이블 계산입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tablecalc_total2.png)

그런 다음 Totality를 텍스트로 끌어와 SUM(Sales)를 바꿉니다. 뷰는 기본 다음을 사용하여 계산 값을 기반으로 값을 합계하는 방식으로 변경됩니다.

![비주얼리제이션에 추가된 테이블 계산입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tablecalc_total3.png)

그렇다면 기본 다음을 사용하여 계산 값은 무엇일까요? 데이터 패널에서 Totality를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하여 편집을 선택하면 정보의 추가 부분을 사용할 수 있게 됩니다.

![매출 총액의 테이블 계산입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tablecalc_total4.png)

기본 다음을 사용하여 계산 값은 테이블(옆으로)입니다. 결과에서 Totality는 테이블의 각 행별 값의 합계입니다. 따라서 각 행에 나타나는 값은 원래 버전의 테이블 값의 합계입니다.

원래 테이블의 2011/Q1 행 값은 $8601, $6579, $44262 및 $15006였습니다. Totality가 SUM(Sales)을 바꾼 후에 테이블의 값은 모두 $74,448이며 이는 원래 값 4개의 합계입니다.

Totality를 텍스트로 끌어오면 그 옆에 삼각형이 표시됩니다.

![마크 카드에 표시되고 비주얼리제이션에 추가된 테이블 계산입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tablecalc_total5.png)

이는 이 필드가 테이블 계산임을 나타냅니다. 필드를 마우스 오른쪽 단추로 클릭하고 테이블 계산 편집을 선택하여 함수를 다른 다음을 사용하여 계산 값으로 리디렉션합니다. 예를 들어 테이블(아래로)로 설정할 수 있습니다. 이 경우 테이블 모양은 다음과 같습니다.

![마크 카드에 표시되고 비주얼리제이션에 추가된 테이블 계산입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tablecalc_total6.png)

### WINDOW\_AVG(expression, \[start, end\])

* * *

창 내 식의 평균을 반환합니다. 창은 현재 행의 오프셋으로 정의됩니다. 파티션의 첫 번째 또는 마지막 행의 오프셋에 대해 FIRST()+n 및 LAST()-n을 사용합니다. 시작 및 끝을 생략하면 전체 파티션이 사용됩니다.

동등한 집계 함수인 AVG가 있습니다. 자세한 내용은 [Tableau 함수(사전순)](https://help.tableau.com/current/pro/desktop/ko-kr/functions_all_alphabetical.htm)을 참조하십시오.

#### 예

다음 수식은 이전 2개 행에서 현재 행까지 **SUM(Profit)**의 창 평균을 반환합니다.

`WINDOW_AVG(SUM[Profit]), -2, 0)`

### WINDOW\_CORR(expression1, expression2, \[start, end\])

* * *

두 식의 창 내 피어슨 상관 계수를 반환합니다. 창은 현재 행의 오프셋으로 정의됩니다. 파티션의 첫 번째 또는 마지막 행의 오프셋에 대해 FIRST()+n 및 LAST()-n을 사용합니다. 시작 및 끝을 생략하면 전체 파티션이 사용됩니다.

피어슨 상관 계수는 두 변수 간의 선형 관계를 측정합니다. 결과는 -1에서 +1(포함) 사이이며, 1은 정확한 양의 선형 관계 즉, 한 변수가 양의 방향으로 변화하면 다른 변수도 해당하는 양만큼 양의 방향으로 변화하는 관계를 나타내고 0은 변화 사이에 선형 관계가 없음을 나타내고, −1은 정확한 음의 관계를 나타냅니다.

동등한 집계 함수인 CORR이 있습니다. 자세한 내용은 [Tableau 함수(사전순)](https://help.tableau.com/current/pro/desktop/ko-kr/functions_all_alphabetical.htm)을 참조하십시오.

#### 예

다음 수식은 이전 5개 행에서 현재 행까지 SUM(Profit) 및 SUM(Sales)의 피어슨 상관 관계를 반환합니다.

`WINDOW_CORR(SUM[Profit]), SUM([Sales]), -5, 0)`

### WINDOW\_COUNT(expression, \[start, end\])

* * *

창 내 식의 카운트를 반환합니다. 창은 현재 행의 오프셋으로 정의됩니다. 파티션의 첫 번째 또는 마지막 행의 오프셋에 대해 FIRST()+n 및 LAST()-n을 사용합니다. 시작 및 끝을 생략하면 전체 파티션이 사용됩니다.

#### 예

`WINDOW_COUNT(SUM([Profit]), FIRST()+1, 0)`은 두 번째 행에서 현재 행까지의 SUM(Profit)의 개수를 계산합니다.

### WINDOW\_COVAR(expression1, expression2, \[start, end\])

* * *

창 내 두 식의 _표본 공분산_을 반환합니다. 창은 현재 행의 오프셋으로 정의됩니다. 파티션의 첫 번째 또는 마지막 행의 오프셋에 대해 FIRST()+n 및 LAST()-n을 사용합니다. 시작 및 끝 인수를 생략하면 창은 전체 파티션입니다.

표본 공분산에서는 Null이 아닌 n - 1개의 데이터 요소를 사용하여 공분산 계산을 정규화합니다. 모집단 공분산(COVARP 함수로 사용할 수 있음)에서 사용되는 n개가 아니라는 것에 주의하십시오. 데이터가 대규모 모집단의 분산을 예측하는 데 사용되는 임의 샘플인 경우 표본 공분산을 선택하는 것이 좋습니다.

동등한 집계 함수인 COVAR이 있습니다. 자세한 내용은 [Tableau 함수(사전순)](https://help.tableau.com/current/pro/desktop/ko-kr/functions_all_alphabetical.htm)을 참조하십시오.

#### 예

다음 수식은 이전 2개 행에서 현재 행까지 SUM(Profit) 및 SUM(Sales)의 표본 공분산을 반환합니다.

`WINDOW_COVAR(SUM([Profit]), SUM([Sales]), -2, 0)`

### WINDOW\_COVARP(expression1, expression2, \[start, end\])

* * *

창 내 두 식의 _모집단 공분산_을 반환합니다. 창은 현재 행의 오프셋으로 정의됩니다. 파티션의 첫 번째 또는 마지막 행의 오프셋에 대해 FIRST()+n 및 LAST()-n을 사용합니다. 시작 및 끝을 생략하면 전체 파티션이 사용됩니다.

모집단 공분산은 표본 공분산에 (n-1)/n을 곱한 값입니다. 여기서, n은 Null이 아닌 데이터 요소의 총 수입니다. 항목의 임의 하위 집합만 있어 WINDOW\_COVAR 함수를 사용하는 표본 공분산이 적합한 경우와 달리 관심 대상인 모든 항목에서 데이터를 사용할 수 있는 경우 모집단 공분산을 선택하는 것이 좋습니다.

동등한 집계 함수인 COVARP가 있습니다. 자세한 내용은 [Tableau 함수(사전순)](https://help.tableau.com/current/pro/desktop/ko-kr/functions_all_alphabetical.htm)을 참조하십시오.

#### 예

다음 수식은 이전 2개 행에서 현재 행까지 SUM(Profit) 및 SUM(Sales)의 모집단 공분산을 반환합니다.

`WINDOW_COVARP(SUM([Profit]), SUM([Sales]), -2, 0)`

### WINDOW\_MEDIAN(expression, \[start, end\])

* * *

창 내 식의 중앙값을 반환합니다. 창은 현재 행의 오프셋으로 정의됩니다. 파티션의 첫 번째 또는 마지막 행의 오프셋에 대해 FIRST()+n 및 LAST()-n을 사용합니다. 시작 및 끝을 생략하면 전체 파티션이 사용됩니다.

예를 들어 아래 뷰는 분기별 수익을 보여 줍니다. Date 파티션 내의 창 중앙값은 모든 날짜의 수익 중앙값을 반환합니다.

![창 중앙값 연산자가 있는 테이블 계산입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tablecalc_windowmedian.png)

#### 예

`WINDOW_MEDIAN(SUM([Profit]), FIRST()+1, 0)`은 두 번째 행에서 현재 행까지의 SUM(Profit)의 중앙값을 계산합니다.

### WINDOW\_MAX(expression, \[start, end\])

* * *

창 내 식의 최대값을 반환합니다. 창은 현재 행의 오프셋으로 정의됩니다. 파티션의 첫 번째 또는 마지막 행의 오프셋에 대해 FIRST()+n 및 LAST()-n을 사용합니다. 시작 및 끝을 생략하면 전체 파티션이 사용됩니다.

예를 들어 아래 뷰는 분기별 매출을 보여 줍니다. Date 파티션 내의 창 최대값은 모든 날짜의 최대 매출을 반환합니다.

![창 최대값 연산자가 있는 테이블 계산입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tablecalc_windowmax.png)

#### 예

`WINDOW_MAX(SUM([Profit]), FIRST()+1, 0)`은 두 번째 행에서 현재 행까지의 SUM(Profit)의 최대값을 계산합니다.

### WINDOW\_MIN(expression, \[start, end\])

* * *

창 내 식의 최소값을 반환합니다. 창은 현재 행의 오프셋으로 정의됩니다. 파티션의 첫 번째 또는 마지막 행의 오프셋에 대해 FIRST()+n 및 LAST()-n을 사용합니다. 시작 및 끝을 생략하면 전체 파티션이 사용됩니다.

예를 들어 아래 뷰는 분기별 매출을 보여 줍니다. Date 파티션 내의 창 최소값은 모든 날짜의 최소 매출을 반환합니다.

![창 최소값 연산자가 있는 테이블 계산입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tablecalc_windowmin.png)

#### 예

`WINDOW_MIN(SUM([Profit]), FIRST()+1, 0)`은 두 번째 행에서 현재 행까지의 SUM(Profit)의 최소값을 계산합니다.

### WINDOW\_PERCENTILE(expression, number, \[start, end\])

* * *

창 내의 지정된 백분위수에 해당하는 값을 반환합니다. 창은 현재 행의 오프셋으로 정의됩니다. 파티션의 첫 번째 또는 마지막 행의 오프셋에 대해 FIRST()+n 및 LAST()-n을 사용합니다. 시작 및 끝을 생략하면 전체 파티션이 사용됩니다.

#### 예

`WINDOW_PERCENTILE(SUM([Profit]), 0.75, -2, 0)`은 이전 두 행에서 현재 행까지의 SUM(Profit)에 대한 75번째 백분위수를 반환합니다.

### WINDOW\_STDEV(expression, \[start, end\])

* * *

창 내 식의 샘플 표준 편차를 반환합니다. 창은 현재 행의 오프셋으로 정의됩니다. 파티션의 첫 번째 또는 마지막 행의 오프셋에 대해 FIRST()+n 및 LAST()-n을 사용합니다. 시작 및 끝을 생략하면 전체 파티션이 사용됩니다.

#### 예

`WINDOW_STDEV(SUM([Profit]), FIRST()+1, 0)`은 두 번째 행에서 현재 행까지의 SUM(Profit)의 표준 편차를 계산합니다.

### WINDOW\_STDEVP(expression, \[start, end\])

* * *

창 내 식의 편향 표준 편차를 반환합니다. 창은 현재 행의 오프셋으로 정의됩니다. 파티션의 첫 번째 또는 마지막 행의 오프셋에 대해 FIRST()+n 및 LAST()-n을 사용합니다. 시작 및 끝을 생략하면 전체 파티션이 사용됩니다.

#### 예

`WINDOW_STDEVP(SUM([Profit]), FIRST()+1, 0)`은 두 번째 행에서 현재 행까지의 SUM(Profit)의 표준 편차를 계산합니다.

### WINDOW\_SUM(expression, \[start, end\])

* * *

창 내 식의 합계를 반환합니다. 창은 현재 행의 오프셋으로 정의됩니다. 파티션의 첫 번째 또는 마지막 행의 오프셋에 대해 FIRST()+n 및 LAST()-n을 사용합니다. 시작 및 끝을 생략하면 전체 파티션이 사용됩니다.

예를 들어 아래 뷰는 분기별 매출을 보여 줍니다. Date 파티션 내에서 계산된 창 합계는 모든 분기의 매출 합계를 반환합니다.

![창 합계 연산자가 있는 테이블 계산입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tablecalc_windowsum.png)

#### 예

`WINDOW_SUM(SUM([Profit]), FIRST()+1, 0)`은 두 번째 행에서 현재 행까지의 SUM(Profit)의 합계를 계산합니다.

### WINDOW\_VAR(expression, \[start, end\])

* * *

창 내 식의 샘플 분산을 반환합니다. 창은 현재 행의 오프셋으로 정의됩니다. 파티션의 첫 번째 또는 마지막 행의 오프셋에 대해 FIRST()+n 및 LAST()-n을 사용합니다. 시작 및 끝을 생략하면 전체 파티션이 사용됩니다.

#### 예

`WINDOW_VAR((SUM([Profit])), FIRST()+1, 0)`은 두 번째 행에서 현재 행까지의 SUM(Profit)의 분산을 계산합니다.

### WINDOW\_VARP(expression, \[start, end\])

* * *

창 내 식의 편향 분산을 반환합니다. 창은 현재 행의 오프셋으로 정의됩니다. 파티션의 첫 번째 또는 마지막 행의 오프셋에 대해 FIRST()+n 및 LAST()-n을 사용합니다. 시작 및 끝을 생략하면 전체 파티션이 사용됩니다.

#### 예

`WINDOW_VARP(SUM([Profit]), FIRST()+1, 0)`은 두 번째 행에서 현재 행까지의 SUM(Profit)의 분산을 계산합니다.

통과 함수(RAWSQL)

RAWSQL 통과 함수는 Tableau의 선행 해석 없이 SQL 식을 데이터베이스로 바로 보냅니다. Tableau에서 모르는 사용자 지정 데이터베이스 함수가 있는 경우 통과 함수를 사용하여 이러한 사용자 지정 함수를 호출할 수 있습니다.

Tableau에서 식을 해석하지 않기 때문에 필요한 경우 집계를 정의해야 합니다. 집계된 식을 전달해야 할 경우 함수의 `RAWSQLAGG` 버전을 사용할 수 있습니다.

RAWSQL 통과 함수는 페더레이션(서로 다른 데이터베이스에서 결합됨)되거나 게시된 데이터 원본에서 작동하지 않을 수 있습니다.

## RAWSQL 구문

RAWSQL 함수에는 집계 해제된 함수와 집계된 함수의 두 가지 유형이 있습니다. 이는 _RAWSQL_ 또는 _RAWSQLAGG_처럼 함수 이름의 첫 번째 부분에 지정됩니다. _BOOL_, _STR_, _INT_ 등 함수 이름의 마지막 부분은 출력 형식입니다. 모든 RAWSQL 함수에서 인수는 `"sql_expr", [arg1], ...[arg2]`입니다. 함수를 작성할 때 대체 구문인 `%n`을 사용하여 올바른 필드명이나 식을 삽입할 수 있습니다.

### %n 대체 구문

데이터베이스는 일반적으로 Tableau에 표시된 필드명을 이해하지 못합니다. 통과 함수의 SQL 식을 Tableau에서 해석하지 않기 때문에 Tableau 필드명을 식에 사용하면 오류가 발생할 수도 있습니다. `%n`을 사용하여 Tableau 계산에 올바른 필드명 또는 식을 통과 SQL에 삽입할 수 있습니다.

예를 들어 값 집합의 중앙값을 계산하는 함수가 있는 경우 다음과 같이 Tableau 열 \[Sales\]에서 해당 함수를 호출할 수 있습니다.

RAWSQLAGG\_REAL("MEDIAN(%1)", \[Sales\])

- `REALSQLAGG` - 집계를 지정하기 위해 사용합니다.
- `REAL` - 출력이 숫자이고 반드시 정수일 필요는 없기 때문에 사용합니다.
- `MEDIAN` - 집계 유형입니다.
- `%1`은 `[Sales]`의 자리 표시자입니다.

## RAWSQL 함수

SQL 식은 기초 데이터베이스에 바로 전달됩니다. SQL 식의 %n을 데이터베이스 값의 대체 구문으로 사용합니다.

Tableau에서 다음 RAWSQL 함수를 사용할 수 있습니다.

### RAWSQL\_BOOL

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>RAWSQL_BOOL("sql_expr", [arg1], …[argN])</code></td></tr><tr><td>출력</td><td>부울</td></tr><tr><td>정의</td><td>주어진 SQL 식의 부울 결과를 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">RAWSQL_BOOL("%1 &gt; %2", [Sales], [Profit])</pre><p>이 예에서 %1은 [Sales], %2는 [Profit]에 해당합니다.</p></td></tr></tbody></table>

### RAWSQLAGG\_BOOL

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>RAWSQLAGG_BOOL("sql_expr", [arg1], …[argN])</code></td></tr><tr><td>출력</td><td>부울</td></tr><tr><td>정의</td><td>주어진 집계 SQL 식의 부울 결과를 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">RAWSQLAGG_BOOL("SUM( %1) &gt;SUM( %2)", [Sales], [Profit]) </pre><p>이 예에서 %1은 [Sales], %2는 [Profit]에 해당합니다.</p></td></tr></tbody></table>

### RAWSQL\_DATE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>RAWSQL_DATE("sql_expr", [arg1], …[argN])</code></td></tr><tr><td>출력</td><td>날짜</td></tr><tr><td>정의</td><td>주어진 SQL 식의 날짜 결과를 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">RAWSQL_DATE("%1", [Order Date])</pre><p>이 예에서 %1은 [Order Date]에 해당합니다.</p></td></tr></tbody></table>

### RAWSQLAGG\_DATE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>RAWSQLAGG_DATE("sql_expr", [arg1], …[argN])</code></td></tr><tr><td>출력</td><td>날짜</td></tr><tr><td>정의</td><td>주어진 집계 SQL 식의 날짜 결과를 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">RAWSQLAGG_DATE("MAX(%1)", [Order Date])</pre><p>이 예에서 %1은 [Order Date]에 해당합니다.</p></td></tr></tbody></table>

### RAWSQL\_DATETIME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>RAWSQL_DATETIME("sql_expr", [arg1], …[argN])</code></td></tr><tr><td>출력</td><td>날짜/시간</td></tr><tr><td>정의</td><td>주어진 SQL 식의 날짜/시간 결과를 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">RAWSQL_DATETIME("%1", [Order Date])</pre><p>이 예에서 %1은 [Order Date]에 해당합니다.</p></td></tr></tbody></table>

### RAWSQLAGG\_DATETIME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>RAWSQLAGG_DATETIME("sql_expr", [arg1], …[argN])</code></td></tr><tr><td>출력</td><td>날짜/시간</td></tr><tr><td>정의</td><td>주어진 집계 SQL 식의 날짜/시간 결과를 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">RAWSQLAGG_DATETIME("MIN(%1)", [Order Date])</pre><p>이 예에서 %1은 [Order Date]에 해당합니다.</p></td></tr></tbody></table>

### RAWSQL\_INT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>RAWSQL_INT("sql_expr", [arg1], …[argN])</code></td></tr><tr><td>출력</td><td>정수</td></tr><tr><td>정의</td><td>주어진 SQL 식의 정수 결과를 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">RAWSQL_INT("500 + %1", [Sales])</pre><p>이 예에서 %1은 [Sales]에 해당합니다.</p></td></tr></tbody></table>

### RAWSQLAGG\_INT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>RAWSQLAGG_INT("sql_expr", [arg1,] …[argN])</code></td></tr><tr><td>출력</td><td>정수</td></tr><tr><td>정의</td><td>주어진 집계 SQL 식의 정수 결과를 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">RAWSQLAGG_INT("500 + SUM(%1)", [Sales])</pre><p>이 예에서 %1은 [Sales]에 해당합니다.</p></td></tr></tbody></table>

### RAWSQL\_REAL

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>RAWSQL_REAL("sql_expr", [arg1], …[argN])</code></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td>주어진 SQL 식의 숫자 결과를 반환합니다.</td></tr><tr><td>예</td><td><pre>RAWSQL_REAL("-123.98 * %1", [Sales])</pre><p>이 예에서 %1은 [Sales]에 해당합니다.</p></td></tr></tbody></table>

### RAWSQLAGG\_REAL

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>RAWSQLAGG_REAL("sql_expr", [arg1,] …[argN])</code></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td>주어진 집계 SQL 식의 숫자 결과를 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">RAWSQLAGG_REAL("SUM( %1)", [Sales])</pre><p>이 예에서 %1은 [Sales]에 해당합니다.</p></td></tr></tbody></table>

### RAWSQL\_SPATIAL

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>RAWSQL_SPATIAL("sql_expr", [arg1], …[argN])</code></td></tr><tr><td>출력</td><td>공간</td></tr><tr><td>정의</td><td>주어진 SQL 식의 공간 결과를 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">RAWSQL_SPATIAL("%1", [Geometry])</pre><p>이 예에서 %1은(는) [Geometry]에 해당합니다.</p></td></tr><tr><td>참고</td><td>이 함수의 <code>RAWSQLAGG</code> 버전이 없습니다.</td></tr></tbody></table>

### RAWSQL\_STR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>RAWSQL_STR("sql_expr", [arg1], …[argN])</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td>주어진 SQL 식의 문자열 결과를 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">RAWSQL_STR("%1", [Customer Name])</pre><p>이 예에서 %1은 [Customer Name]에 해당합니다.</p></td></tr></tbody></table>

### RAWSQLAGG\_STR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>RAWSQLAGG_STR("sql_expr", [arg1,] …[argN])</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td>주어진 집계 SQL 식의 문자열 결과를 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">RAWSQLAGG_STR("AVG(%1)", [Discount])</pre><p>이 예에서는 %1은 [Discount]에 해당합니다.</p></td></tr></tbody></table>

공간 함수

공간 함수를 사용하면 고급 공간 분석을 수행하고 공간 파일을 텍스트 파일이나 스프레드시트와 같은 다른 형식의 데이터와 결합할 수 있습니다.

### AREA

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>AREA(Spatial Polygon, 'units')</code></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td><code>&lt;spatial polygon&gt;</code>의 총 표면 면적을 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">AREA([Geometry], 'feet')</pre></td></tr><tr><td>참고</td><td><p>지원되는 단위 이름(예: <code>'miles'</code>와 같이 계산 시 따옴표로 묶어야 함):</p><ul><li><i>meters</i>: 미터, m</li><li><i>kilometers</i>: 킬로미터, km</li><li><i>miles</i>: 마일, mi</li><li><i>feet</i>: 피트, ft</li></ul><p></p></td></tr></tbody></table>

### BUFFER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>BUFFER(Spatial point, distance, 'units')</code><p><code>BUFFER(Spatial linestring, distance, 'units')</code></p><p><code>BUFFER(Spatial polygon, distance, 'units')</code></p><ul><li><i>meters</i>: 미터, m</li><li><i>kilometers</i>: 킬로미터, km</li><li><i>miles</i>: 마일, mi</li><li><i>feet</i>: 피트, ft</li></ul></td></tr><tr><td>출력</td><td>기하 도형</td></tr><tr><td>정의</td><td><p>공간 점의 경우 <code>&lt;spatial point&gt;</code>를 중심으로 <code>&lt;distance&gt;</code> 및 <code>&lt;unit&gt;</code> 값에 따라 반경이 결정되는 다각형 모양을 반환합니다.</p><p>LineString의 경우 LineString으로부터 반경 거리 내에 있는 모든 점을 포함하여 형성된 다각형을 계산합니다.</p><p>다각형의 경우 주어진 각 다각형의 내접(음의 거리) 또는 외접(양의 거리)인 다각형을 계산합니다.</p></td></tr><tr><td>예</td><td><pre xml:space="preserve">BUFFER([Spatial Point Geometry], 25, 'mi')</pre><pre xml:space="preserve">BUFFER(MAKEPOINT(47.59, -122.32), 3, 'km')</pre><pre xml:space="preserve">BUFFER(MAKELINE(MAKEPOINT(0, 20),MAKEPOINT (30, 30)),20,'km'))</pre></td></tr><tr><td>참고</td><td><p>지원되는 단위 이름(예: <code>'miles'</code>와 같이 계산 시 따옴표로 묶어야 함):</p><ul><li><i>meters</i>: 미터, m</li><li><i>kilometers</i>: 킬로미터, km</li><li><i>miles</i>: 마일, mi</li><li><i>feet</i>: 피트, ft</li></ul></td></tr></tbody></table>

### DIFFERENCE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>DIFFERENCE(Spatial, Spatial)</code></td></tr><tr><td>출력</td><td>공간 다각형</td></tr><tr><td>정의</td><td>겹치는 구역에서는 두 번째 인수의 모든 영역을 첫 번째 인수에서 제거하고 남은 영역의 부분을 계산합니다.겹치지 않는 구역에서는 두 번째 인수의 영역을 삭제합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">DIFFERENCE(Spatial Polygon1, Spatial Polygon2)</pre></td></tr><tr><td>참고</td><td><p>공간 점이나 선이 아닌 공간 다각형과 다각형을 지원합니다.</p></td></tr></tbody></table>

### DISTANCE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>DISTANCE(SpatialPoint1, SpatialPoint2, 'units')</code></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td>지정된 <code>&lt;unit&gt;</code>으로 두 점 사이의 거리 측정값을 반환합니다.</td></tr><tr><td>예</td><td><pre>DISTANCE([Origin Point],[Destination Point], 'km')</pre></td></tr><tr><td>참고</td><td><p>지원되는 단위 이름(예: <code>'miles'</code>와 같이 계산 시 따옴표로 묶어야 함):</p><ul><li><i>meters</i>: 미터, m</li><li><i>kilometers</i>: 킬로미터, km</li><li><i>miles</i>: 마일, mi</li><li><i>feet</i>: 피트, ft</li></ul></td></tr><tr><td>데이터베이스 제한 사항</td><td>이 함수는 라이브 연결로만 만들 수 있지만 데이터 원본이 추출로 변환될 경우 계속 작동합니다.</td></tr></tbody></table>

### INTERSECTION

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>INTERSECTION (spatial, spatial)</code></td></tr><tr><td>출력</td><td>다각형</td></tr><tr><td>정의</td><td>두 번째 인수의 영역에서 첫 번째 인수의 영역과 겹치는 부분을 계산하여 반환합니다.</td></tr><tr><td>예</td><td><tt>INTERSECTION(공간 다각형1, 공간 다각형2)</tt></td></tr><tr><td>참고</td><td>공간 점이나 선이 아닌 공간 다각형과 다각형을 지원합니다.</td></tr></tbody></table>

### INTERSECTS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>INTERSECTS (geometry1, geometry2)</code></td></tr><tr><td>출력</td><td>부울</td></tr><tr><td>정의</td><td>공간에서 두 기하 도형이 겹치는지 여부를 나타내는 true 또는 false를 반환합니다.</td></tr><tr><td>참고</td><td>지원되는 조합: 점/다각형, 선/다각형 및 다각형/다각형</td></tr></tbody></table>

### LENGTH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>LENGTH(geometry, 'units')</code></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td><code>&lt;geometry&gt;</code>에 있는 LineString의 최단 경로 길이를 지정된 <code>&lt;units&gt;</code>를 사용하여 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">LENGTH([Spatial], 'metres')</pre></td></tr><tr><td>참고</td><td>다른 요소는 허용되지만 기하학 인수에 LineString이 없으면 결과는 <code>&lt;NaN&gt;</code>입니다.</td></tr></tbody></table>

### MAKELINE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>MAKELINE(SpatialPoint1, SpatialPoint2)</code></td></tr><tr><td>출력</td><td>기하 도형(라인)</td></tr><tr><td>정의</td><td>두 점 사이에 라인 마크를 생성합니다.</td></tr><tr><td>예</td><td><pre>MAKELINE(MAKEPOINT(47.59, -122.32), MAKEPOINT(48.5, -123.1))</pre></td></tr><tr><td>참고</td><td>기점-종점 맵을 구축하는 데 유용합니다.</td></tr></tbody></table>

### MAKEPOINT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>MAKEPOINT(latitude, longitude, [SRID])</code></td></tr><tr><td>출력</td><td>기하 도형(점)</td></tr><tr><td>정의</td><td><p><code>&lt;latitude&gt;</code> 및 <code>&lt;longitude&gt;</code> 열의 데이터를 공간 개체로 변환합니다.</p><p>선택적 <code>&lt;SRID&gt;</code> 인수가 추가되면 입력은 다른 투영된 지리적 좌표가 될 수 있습니다.</p></td></tr><tr><td>예</td><td><pre>MAKEPOINT(48.5, -123.1)</pre><pre xml:space="preserve">MAKEPOINT([AirportLatitude], [AirportLongitude])</pre><pre xml:space="preserve">MAKEPOINT([Xcoord],[Ycoord], 3493)</pre></td></tr><tr><td>참고</td><td><p><code>MAKEPOINT</code>는 자동으로 생성된 위도 및 경도 필드를 사용할 수 없습니다.데이터 원본에는 기본적으로 좌표가 포함되어 있어야 합니다.</p><p><code>SRID</code>는 <a href="https://epsg.io/" target="_blank">ESPG 기준계 코드</a>를 사용하여 좌표계를 지정하는 공간 기준 식별자입니다.<code>SRID</code>를 지정하지 않으면 WGS84가 사용되고 매개 변수는 도 단위의 위도/경도로 처리됩니다.</p><p><code>MAKEPOINT</code>를 사용하면 공간 조인을 사용하여 공간 파일과 조인할 수 있도록 데이터 원본을 공간적으로 사용할 수 있습니다.자세한 내용은 <a href="https://help.tableau.com/current/pro/desktop/ko-kr/maps_spatial_join.htm" class="xref">Tableau에서 공간 파일 조인</a>을 참조하십시오.</p></td></tr></tbody></table>

### NO\_CUTOUTS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>NO_CUTOUTS (spatial)</code></td></tr><tr><td>출력</td><td>수정된 공간 다각형</td></tr><tr><td>정의</td><td>평평한 지구 해석에 따라 다각형의 방향이 반전되어야 하는 경우, 수정된 공간 다각형을 반환하고, 그렇지 않은 경우 원래 값을 반환합니다.</td></tr><tr><td>참고</td><td><p>Keyhole Markup Language(.kml)와 같은 공간 파일 형식에서는 다각형 경계가 특정 좌표 방향을 따라야 합니다.데이터 집합이 경계를 반대 방향으로 그릴 경우, Tableau는 바깥쪽 공간을 도형으로 해석합니다.<code>NO_CUTOUTS</code>가 이러한 좌표를 다시 정렬하여 올바른 레이아웃을 복원합니다.</p></td></tr></tbody></table>

### OUTLINE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>OUTLINE(spatial polygon)</code></td></tr><tr><td>출력</td><td>기하 도형</td></tr><tr><td>정의</td><td>다각형 기하 도형을 LineString으로 변환합니다.</td></tr><tr><td>참고</td><td><p>채우기와 다르게 스타일을 지정할 수 있는 윤곽선에 대해 별도의 레이어를 만드는 데 유용합니다.</p><p>다중 다각형 내의 다각형을 지원합니다.</p></td></tr></tbody></table>

### PARSE\_WKT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>PARSE_WKT (String)</code></td></tr><tr><td>출력</td><td>공간(지리)</td></tr><tr><td>정의</td><td>점, 선분 또는 다각형과 같은 지리적 엔터티의 WKT(Well-Known Text) 표현이 포함된 텍스트 문자열 필드를 공간 값으로 변환합니다.</td></tr><tr><td>참고</td><td><p>좌표는 WGS-84 위도 및 경도를 사용하는 것을 전제로 합니다.WKT에 대한 자세한 내용은 <a href="https://en.wikipedia.org/wiki/Well-known_text_representation_of_geometry">기하 도형의 WKT(Well-Known Text) 표현(영문)</a>을 참조하십시오.</p></td></tr></tbody></table>

### SHAPETYPE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>SHAPETYPE(geometry)</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td>Empty, Point, MultiPoint, LineString, MultiLinestring, Polygon, MultiPolygon, Mixed, unsupported 등 공간 <code>&lt;geometry&gt;</code>의 구조를 설명하는 문자열을 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">SHAPETYPE(MAKEPOINT(48.5, -123.1)) = "Point"</pre></td></tr></tbody></table>

### SYMDIFFERENCE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>SYMDIFFERENCE(spatial, spatial)</code></td></tr><tr><td>출력</td><td>기하 도형</td></tr><tr><td>정의</td><td>두 번째 인수의 영역에서 첫 번째 인수의 영역과 겹치는 부분을 계산하고 두 부분 모두에서 삭제합니다.두 인수 모두에서 영역의 나머지 부분을 반환합니다.</td></tr><tr><td>예</td><td><p><code>SYMDIFFERENCE(Spatial Polygon1, Spatial Polygon2)</code></p></td></tr></tbody></table>

### UNION

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>UNION(spatial 1, [spatial 2])</code></td></tr><tr><td>출력</td><td>기하 도형</td></tr><tr><td>정의</td><td>인접하거나 겹치는 경계를 해제하여 공간 기하 도형을 단일 공간 기하 도형으로 결합합니다.</td></tr><tr><td>참고</td><td><p>하나의 인수(<code>UNION(spatial)</code>)와 함께 사용하면 <code>UNION </code>함수는 행 전체에서 필드의 모든 공간 개체를 병합하는 집계 함수로 작동합니다.</p><p>두 개의 인수(<code>UNION(spatial1, spatial2)</code>)와 함께 사용하면 <code>UNION </code>함수는 서로 다른 두 공간 필드 또는 기하 도형을 병합합니다.</p><p>점 및 선분의 경우 <code>UNION </code>함수는 모든 요소를 단일 모음으로 결합합니다.다각형의 경우 서로 겹치거나 맞닿은 도형이 하나의 다각형 또는 다중 다각형으로 합해집니다.</p></td></tr></tbody></table>

### VALIDATE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>VALIDATE(spatial geometry)</code></td></tr><tr><td>출력</td><td>기하 도형</td></tr><tr><td>정의</td><td>공간 값에서 기하 도형의 위상적 정확성을 확인합니다.다각형의 둘레가 서로 교차하는 등의 문제로 인해 해당 값을 분석에 사용할 수 없는 경우 결과는 null이 됩니다.기하 도형이 올바르다면 그 결과는 원래의 기하 도형이 될 것입니다.</td></tr><tr><td>예</td><td><p><code>UNION(VALIDATE([Geometry]))</code></p></td></tr></tbody></table>

추가 함수

참고 항목: [통과 함수(RAWSQL)](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_passthrough.htm).

## 정규식 

정규식 구문에 대한 자세한 내용은 데이터 원본 설명서를 참조하십시오. Tableau 추출의 정규식 구문은 유니코드 지원, 소프트웨어 국제화 및 소프트웨어 세계화를 위한 C/C++ 및 Java 라이브러리의 발전된 오픈소스 프로젝트인 ICU(International Components for Unicode) 표준을 준수합니다. 자세한 내용은 온라인 ICU 사용자 가이드에서 [정규식(영문)](http://userguide.icu-project.org/strings/regexp) 페이지를 참조하십시오.

### REGEXP\_REPLACE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>REGEXP_REPLACE(string, pattern, replacement)</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td>지정된 문자열의 정규식 패턴을 대체 문자열로 바꾸고 그 복사본을 반환합니다.</td></tr><tr><td>예</td><td><pre>REGEXP_REPLACE('abc 123', '\s', '-') = 'abc-123'</pre></td></tr><tr><td>참고</td><td><p>이 함수는 텍스트 파일, Hadoop Hive, Google BigQuery, PostgreSQL, Tableau 데이터 추출, Microsoft Excel, Salesforce, Vertica, Pivotal Greenplum, Teradata(버전 14.1 이상), Snowflake 및 Oracle 데이터 원본에 사용할 수 있습니다.</p><p>Tableau 데이터 추출의 경우 pattern과 replacement가 상수여야 합니다.</p></td></tr></tbody></table>

### REGEXP\_MATCH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>REGEXP_MATCH(string, pattern)</code></td></tr><tr><td>출력</td><td>부울</td></tr><tr><td>정의</td><td>지정된 문자열의 부분 문자열이 정규식 패턴과 일치할 경우 true를 반환합니다.</td></tr><tr><td>예</td><td><pre>REGEXP_MATCH('-([1234].[The.Market])-','\[\s*(\w*\.)(\w*\s*\])')=true</pre></td></tr><tr><td>참고</td><td><p>이 함수는 텍스트 파일, Google BigQuery, PostgreSQL, Tableau 데이터 추출, Microsoft Excel, Salesforce, Vertica, Pivotal Greenplum, Teradata(버전 14.1 이상), Impala 2.3.0(Cloudera Hadoop 데이터 원본을 통해), Snowflake 및 Oracle 데이터 원본에 사용할 수 있습니다.</p><p>Tableau 데이터 추출의 경우 패턴이 상수여야 합니다.</p></td></tr></tbody></table>

### REGEXP\_EXTRACT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>REGEXP_EXTRACT(string, pattern)</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td>정규식 패턴과 일치하는 문자열 부분을 반환합니다.</td></tr><tr><td>예</td><td><pre>REGEXP_EXTRACT('abc 123', '[a-z]+\s+(\d+)') = '123'</pre></td></tr><tr><td>참고</td><td><p>이 함수는 텍스트 파일, Hadoop Hive, Google BigQuery, PostgreSQL, Tableau 데이터 추출, Microsoft Excel, Salesforce, Vertica, Pivotal Greenplum, Teradata(버전 14.1 이상), Snowflake 및 Oracle 데이터 원본에 사용할 수 있습니다.</p><p>Tableau 데이터 추출의 경우 패턴이 상수여야 합니다.</p></td></tr></tbody></table>

### REGEXP\_EXTRACT\_NTH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>REGEXP_EXTRACT_NTH(string, pattern, index)</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td>정규식 패턴과 일치하는 문자열 부분을 반환합니다. substring이 nth 캡처링 그룹과 일치합니다. 여기서 n은 해당 인덱스입니다. 인덱스가 0인 경우 전체 문자열이 반환됩니다.</td></tr><tr><td>예</td><td><pre>REGEXP_EXTRACT_NTH('abc 123', '([a-z]+)\s+(\d+)', 2) = '123'</pre></td></tr><tr><td>참고</td><td><p>이 함수는 텍스트 파일, PostgreSQL, Tableau 데이터 추출, Microsoft Excel, Salesforce, Vertica, Pivotal Greenplum, Teradata(버전 14.1 이상) 및 Oracle 데이터 원본에 사용할 수 있습니다.</p><p>Tableau 데이터 추출의 경우 패턴이 상수여야 합니다.</p></td></tr></tbody></table>

## Hadoop Hive 관련 함수

**참고**: Cloudera Impala 데이터 원본에는 PARSE\_URL 및 PARSE\_URL\_QUERY 함수만 사용할 수 있습니다.

### GET\_JSON\_OBJECT(JSON string, JSON path)

JSON 경로를 기반으로 JSON 문자열 내에 JSON 개체를 반환합니다.

### PARSE\_URL(string, url\_part)

구성 요소가 url\_part로 정의된 주어진 URL 문자열의 구성 요소를 반환합니다. 유효한 url\_part 값:'HOST', 'PATH', 'QUERY', 'REF', 'PROTOCOL', 'AUTHORITY', 'FILE', 'USERINFO'.

예

`PARSE_URL('http://www.tableau.com', 'HOST') = 'www.tableau.com'`

### PARSE\_URL\_QUERY(string, key)

주어진 URL 문자열에 지정된 쿼리 매개 변수 값을 반환합니다. 쿼리 매개 변수는 키로 정의됩니다.

예

`PARSE_URL_QUERY('http://www.tableau.com?page=1&cat=4', 'page') = '1'`

### XPATH\_BOOLEAN(XML string, XPath expression string)

XPath 식이 노드와 일치하거나 true로 평가될 경우 true를 반환합니다.

예

`XPATH_BOOLEAN('<values> <value id="0">1</value><value id="1">5</value>', 'values/value[@id="1"] = 5') = true`

### XPATH\_DOUBLE(XML string, XPath expression string)

XPath 식의 부동 소수점 값을 반환합니다.

예

`XPATH_DOUBLE('<values><value>1.0</value><value>5.5</value> </values>', 'sum(value/*)') = 6.5`

### XPATH\_FLOAT(XML string, XPath expression string)

XPath 식의 부동 소수점 값을 반환합니다.

예

`XPATH_FLOAT('<values><value>1.0</value><value>5.5</value> </values>','sum(value/*)') = 6.5`

### XPATH\_INT(XML string, XPath expression string)

XPath 식의 숫자 값 또는 0(XPath 식이 숫자로 연산될 수 없는 경우)을 반환합니다.

예

`XPATH_INT('<values><value>1</value><value>5</value> </values>','sum(value/*)') = 6`

### XPATH\_LONG(XML string, XPath expression string)

XPath 식의 숫자 값 또는 0(XPath 식이 숫자로 연산될 수 없는 경우)을 반환합니다.

예

`XPATH_LONG('<values><value>1</value><value>5</value> </values>','sum(value/*)') = 6`

### XPATH\_SHORT(XML string, XPath expression string)

XPath 식의 숫자 값 또는 0(XPath 식이 숫자로 연산될 수 없는 경우)을 반환합니다.

예

`XPATH_SHORT('<values><value>1</value><value>5</value> </values>','sum(value/*)') = 6`

### XPATH\_STRING(XML string, XPath expression string)

일치하는 첫 노드의 텍스트를 반환합니다.

예

`XPATH_STRING('<sites ><url domain="org">http://www.w3.org</url> <url domain="com">http://www.tableau.com</url></sites>', 'sites/url[@domain="com"]') = 'http://www.tableau.com'`

## Google BigQuery 관련 함수

### DOMAIN(string\_url)

주어진 URL 문자열에서 도메인을 문자열로 반환합니다.

예

`DOMAIN('http://www.google.com:80/index.html') = 'google.com'`

### GROUP\_CONCAT(expression)

각 레코드의 값을 쉼표로 구분된 단일 문자열로 연결합니다. 이 함수는 문자열의 SUM() 함수처럼 작동합니다.

예

`GROUP_CONCAT(Region) = "Central,East,West"`

### HOST(string\_url)

주어진 URL 문자열에서 호스트 이름을 문자열로 반환합니다.

예

`HOST('http://www.google.com:80/index.html') = 'www.google.com:80'`

### LOG2(number)

숫자 로그 밑수 2를 반환합니다.

예

`LOG2(16) = '4.00'`

### LTRIM\_THIS(string, string)

두 번째 문자열의 선행 공백을 제거한 상태에서 첫 문자열을 반환합니다.

예

`LTRIM_THIS('[-Sales-]','[-') = 'Sales-]'`

### RTRIM\_THIS(string, string)

두 번째 문자열의 후행 공백을 제거하고 첫 문자열을 반환합니다.

예

`RTRIM_THIS('[-Market-]','-]') = '[-Market'`

### TIMESTAMP\_TO\_USEC(expression)

TIMESTAMP 데이터 유형을 마이크로초 단위의 UNIX 타임스탬프로 변환합니다.

예

`TIMESTAMP_TO_USEC(#2012-10-01 01:02:03#)=1349053323000000`

### USEC\_TO\_TIMESTAMP(expression)

마이크로초 단위의 UNIX 타임스탬프를 TIMESTAMP 데이터 유형으로 변환합니다.

예

`USEC_TO_TIMESTAMP(1349053323000000) = #2012-10-01 01:02:03#`

### TLD(string\_url)

주어진 URL 문자열에서 URL에 최상위 수준의 도메인과 특정 국가 도메인을 반환합니다.

예

`TLD('http://www.google.com:80/index.html') = '.com'`

`TLD('http://www.google.co.uk:80/index.html') = '.co.uk'`

  
  

## 함수에 대해 더 자세히 알고 싶으십니까?

[함수 항목](https://help.tableau.com/current/pro/desktop/ko-kr/functions.htm)을 읽어 보십시오.

## 참고 항목

[Tableau 함수(사전순)](https://help.tableau.com/current/pro/desktop/ko-kr/functions_all_alphabetical.htm)