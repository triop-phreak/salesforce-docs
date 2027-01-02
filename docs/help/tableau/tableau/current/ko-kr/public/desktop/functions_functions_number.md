---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 68a214ac12462f261ad65978e5ceadcff570f223c7c59210e3dbb463a94699ba
title: 숫자 함수
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/functions_functions_number.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/functions_functions_number.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b597ae4d5bc31bf5acea5967374f3e955464d563189e3f0f0defccb2a86d3177
description: Reference for Tableau number functions used in calculations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 숫자 함수

이 문서에서는 Tableau의 숫자 함수와 관련 사용법을 소개합니다. 또한 예제를 사용하여 숫자 계산을 만드는 방법을 보여 줍니다.

## 숫자 함수를 사용하는 이유

숫자 함수를 사용하면 필드의 데이터 값에 대한 계산을 수행할 수 있습니다. 숫자 함수는 숫자 값을 포함하는 필드에서만 사용할 수 있습니다. 자세한 내용은 [데이터 유형](https://help.tableau.com/current/public/desktop/ko-kr/datafields_typesandroles_datatypes.htm)을 참조하십시오.

예를 들어 Budget Variance라는 이름으로, 예산의 분산 값을 포함하는 필드가 있다고 가정합니다. 분산 값 중 하나는 -7입니다. ABS 함수를 사용하여 해당 숫자의 절대값과 해당 필드의 다른 모든 숫자를 반환할 수 있습니다.

계산은 다음과 비슷한 모양입니다.

`ABS[Budget Variance]`

\-7 값의 경우 출력은 7이 됩니다.

## Tableau에서 사용할 수 있는 숫자 함수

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

## 숫자 계산 만들기

아래의 단계를 수행하여 숫자 계산을 만드는 방법을 배워 보십시오.

1. Tableau Desktop에서 Tableau와 함께 제공된 **샘플 – 슈퍼스토어**라는 저장된 데이터 원본에 연결합니다.
2. 워크시트로 이동하고 분석 \> 계산된 필드 만들기를 선택합니다.
3. 계산 에디터가 열리면 다음을 수행합니다.

- 계산된 필드의 이름을 Minimum Sales transaction으로 지정합니다.
- 다음 수식을 입력합니다.
    
    `MIN(Sales)`
- 작업을 마쳤으면 확인을 클릭합니다.

새 숫자 계산이 **데이터** 패널의 **측정값** 아래에 나타납니다. 다른 필드와 마찬가지로, 하나 이상의 비주얼리제이션에서 이 필드를 사용할 수 있습니다.

Minimum Sales를 워크시트에 있는 마크 카드의 텍스트 위에 배치하면 이름이 **AGG(Minimum Sales)**로 변경되며, 이미 가장 낮은 세부 수준(모든 레코드에 대해 가장 작은 매출 값)까지 집계되었으므로 더 이상 집계되지 않는다는 것을 알 수 있습니다.

이 예에서는 범주별 최소 매출을 보여 줍니다.

![범주와 연관 값을 표시하는 테이블입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/number_function1.png)

하위 범주를 뷰로 가져오면 각 하위 범주의 최소 매출이 표시됩니다.

![다양한 범주 및 하위 범주 내 품목의 수량을 표시하는 테이블입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/number_function2.png)

## 참고 항목

[Tableau의 함수](https://help.tableau.com/current/public/desktop/ko-kr/functions.htm)

[Tableau 함수(사전순)](https://help.tableau.com/current/public/desktop/ko-kr/functions_all_alphabetical.htm)

[Tableau 함수(범주별)](https://help.tableau.com/current/public/desktop/ko-kr/functions_all_categories.htm)

[Tableau에서 계산 작성](https://help.tableau.com/current/public/desktop/ko-kr/functions_operators.htm)