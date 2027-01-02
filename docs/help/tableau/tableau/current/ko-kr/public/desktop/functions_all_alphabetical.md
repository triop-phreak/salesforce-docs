---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fe6c468a48875fe6f3c567dc922da6a1803ccb383ca00aa79262abf158916eaa
title: 모든 함수(사전순)
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/functions_all_alphabetical.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/functions_all_alphabetical.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4ab8eb87d3c183ca4c12df9ee6566b553f459d7ae4e9491c7ff828ce7c89b673
description: Reference of all Tableau calculation functions organized in alphabetical order.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau 함수(사전순)

이 참조의 Tableau 함수는 사전순으로 구성되어 있습니다. 문자를 클릭하면 목록의 해당 위치로 이동됩니다. Ctrl+F(Mac의 경우 Command-F)를 사용하여 검색 상자를 열어 특정 함수를 검색할 수도 있습니다.

[A](#A) [B](#B) [C](#C) [D](#D) [E](#E) [F](#F) [G](#G) [H](#H) [I](#I) [J](#J) [K](#K) [L](#L) [M](#M) [N](#N) [O](#O) [P](#P) [Q](#Q) [R](#R) [S](#S) [T](#T) [U](#U) [V](#V) [W](#W) [X](#X) [Y](#Y) [Z](#Z)

  

## A

### ABS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ABS(number)</code></td></tr><tr><td>출력</td><td>숫자(양수)</td></tr><tr><td>정의</td><td>주어진 <code>&lt;number&gt;</code>의 절대값을 반환합니다.</td></tr><tr><td>예</td><td><pre>ABS(-7) = 7<br>ABS([Budget Variance])</pre><p>두 번째 예에서는 Budget Variance 필드에 포함된 모든 숫자에 대해 절대값을 반환합니다.</p></td></tr><tr><td>참고</td><td><code><a href="#SIGN" class="xref">SIGN</a></code>도 참조하십시오.</td></tr></tbody></table>

### ACOS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ACOS(number)</code></td></tr><tr><td>출력</td><td>숫자(라디언 단위의 각도)</td></tr><tr><td>정의</td><td>주어진 <code>&lt;number&gt;</code>의 아크코사인(각도)을 반환합니다.</td></tr><tr><td>예</td><td><pre>ACOS(-1) = 3.14159265358979</pre></td></tr><tr><td>참고</td><td>역함수 <code><a href="#COS" class="xref">COS</a></code>는 라디언 단위의 각도를 인수로 사용하고 코사인을 반환합니다.</td></tr></tbody></table>

### AND

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>&lt;expr1&gt; AND &lt;expr2&gt;</code></td></tr><tr><td>정의</td><td>두 식에 대한 논리곱을 수행합니다. (양변 모두 참이면 논리 테스트는 true를 반환합니다.)</td></tr><tr><td>출력</td><td>부울</td></tr><tr><td>예</td><td><pre>IF [Season] = "Spring" AND "[Season] = "Fall" <br>THEN "It's the apocalypse and footwear doesn't matter" <br>END</pre><p><i>"(Season = Spring) 및 (Season = Fall)이 동시에 참이면 'It's the apocalypse and footwear doesn't matter'가 반환됩니다."</i></p></td></tr><tr><td>참고</td><td><p>경우에 따라 <a href="#IF" class="xref">IF</a> 및 <a href="#IIF" class="xref">IIF</a>와 함께 사용됩니다. 또한 <a href="#NOT" class="xref">NOT</a> 및 <a href="#OR" class="xref">OR</a>을 참조하십시오.</p><p>두 식이 모두 <code>TRUE</code>(즉, <code>FALSE</code> 또는 <code>NULL</code>이 아님)이면 결과는 <code>TRUE</code>입니다. 식이 하나라도 <code>NULL</code>이면 결과는 <code>NULL</code>입니다. 다른 모든 경우의 결과는 <code>FALSE</code>입니다.</p><p><code>AND</code> 비교의 결과가 워크시트에 표시되는 계산을 만드는 경우 <code>TRUE</code> 및 <code>FALSE</code>가 표시됩니다. 이 설정을 변경하려면 서식 대화 상자의 형식 영역을 사용합니다.</p><p class="note"><b>참고</b>: <code>AND</code> 연산자는 <i>단락 평가</i>를 사용합니다. 즉, 첫 번째 식이 <code>FALSE</code>로 평가되면 두 번째 식은 평가되지 않습니다. 이 기능은 첫 번째 식이 <code>FALSE</code>이고 두 번째 식에서 오류가 발생하는 경우에 유용할 수 있습니다. 이 경우 두 번째 식은 평가되지 않기 때문입니다.</p></td></tr></tbody></table>

### AREA

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>AREA(Spatial Polygon, 'units')</code></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td><code>&lt;spatial polygon&gt;</code>의 총 표면 면적을 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">AREA([Geometry], 'feet')</pre></td></tr><tr><td>참고</td><td><p>지원되는 단위 이름(예: <code>'miles'</code>와 같이 계산 시 따옴표로 묶어야 함):</p><ul><li><i>meters</i>: 미터, m</li><li><i>kilometers</i>: 킬로미터, km</li><li><i>miles</i>: 마일, mi</li><li><i>feet</i>: 피트, ft</li></ul><p></p></td></tr></tbody></table>

### ASCII

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ASCII(string)</code></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td><code>&lt;string&gt;</code>에서 첫 번째 문자의 ASCII 코드를 반환합니다.</td></tr><tr><td>예</td><td><pre>ASCII('A') = 65</pre></td></tr><tr><td>참고</td><td><code>CHAR</code> 함수의 반대입니다.</td></tr></tbody></table>

### ASIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ASIN(number)</code></td></tr><tr><td>출력</td><td>숫자(라디언 단위의 각도)</td></tr><tr><td>정의</td><td>주어진 <code>&lt;number&gt;</code>의 아크사인(각도)을 반환합니다.</td></tr><tr><td>예</td><td><pre>ASIN(1) = 1.5707963267949</pre></td></tr><tr><td>참고</td><td>역함수 <code><a href="#SIN" class="xref">SIN</a></code>은 라디언 단위의 각도를 인수로 사용하고 사인을 반환합니다.</td></tr></tbody></table>

### ATAN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ATAN(number)</code></td></tr><tr><td>출력</td><td>숫자(라디언 단위의 각도)</td></tr><tr><td>정의</td><td>주어진 <code>&lt;number&gt;</code>의 아크탄젠트(각도)를 반환합니다.</td></tr><tr><td>예</td><td><pre>ATAN(180) = 1.5652408283942</pre></td></tr><tr><td>참고</td><td><p>역함수 <code>TAN</code>은 라디언 단위의 각도를 인수로 사용하고 탄젠트를 반환합니다.</p><p>또한 <code><a href="#ATAN2" class="xref">ATAN2</a></code> 및 <code><a href="#COT" class="xref">COT</a></code>를 참조하십시오.</p></td></tr></tbody></table>

### ATAN2

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ATAN2(y number, x number)</code></td></tr><tr><td>출력</td><td>숫자(라디언 단위의 각도)</td></tr><tr><td>정의</td><td>두 숫자(<code>&lt;y number&gt;</code> 및 <code>&lt;x number&gt;</code>) 사이의 아크탄젠트(각도)를 반환합니다. 결과는 라디언 단위입니다. 결과는 라디언 단위입니다.</td></tr><tr><td>예</td><td><pre>ATAN2(2, 1) = 1.10714871779409</pre></td></tr><tr><td>참고</td><td>또한 <code><a href="#ATAN" class="xref">ATAN</a></code>, <code><a href="#TAN" class="xref">TAN</a></code> 및 <code><a href="#COT" class="xref">COT</a></code>를 참조하십시오.</td></tr></tbody></table>

### ATTR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ATTR(expression)</code></td></tr><tr><td>정의</td><td>모든 행에 대해 단일 값이 있으면 <code>&lt;expression&gt;</code>의 값을 반환합니다. 그렇지 않으면 별표를 반환합니다. Null 값은 무시됩니다.</td></tr></tbody></table>

### AVG

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>AVG(expression)</code></td></tr><tr><td>정의</td><td><code>&lt;expression&gt;</code>에서 모든 값의 평균을 반환합니다. Null 값은 무시됩니다.</td></tr><tr><td>참고</td><td><code>AVG</code>는 숫자 필드에서만 사용할 수 있습니다.</td></tr></tbody></table>

[맨 위로 이동](#top)

## B

### BUFFER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>BUFFER(Spatial Point, distance, 'units')</code></td></tr><tr><td>출력</td><td>기하 도형</td></tr><tr><td>정의</td><td><code>&lt;distance&gt;</code> 및 <code>&lt;unit&gt;</code> 값에 따라 반경이 결정되는 <code>&lt;spatial point&gt;</code> 중심의 다각형 모양을 반환합니다.</td></tr><tr><td>예</td><td><pre>BUFFER([Spatial Point Geometry], 25, 'mi')</pre><pre>BUFFER(MAKEPOINT(47.59, -122.32), 3, 'km')</pre></td></tr><tr><td>참고</td><td><p>지원되는 단위 이름(예: <code>'miles'</code>와 같이 계산 시 따옴표로 묶어야 함):</p><ul><li><i>meters</i>: 미터, m</li><li><i>kilometers</i>: 킬로미터, km</li><li><i>miles</i>: 마일, mi</li><li><i>feet</i>: 피트, ft</li></ul></td></tr></tbody></table>

[맨 위로 이동](#top)

## C

### CASE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code><b>CASE</b> &lt;expression&gt; 
							<br>WHEN &lt;value1&gt; THEN &lt;then1&gt; 
							<br>WHEN &lt;value2&gt; THEN &lt;then2&gt; 
							<br>...
						<br>[ELSE &lt;default&gt;]<br>END</code></td></tr><tr><td>출력</td><td>데이터 유형의 <code>&lt;then&gt;</code> 값에 따라 다릅니다.</td></tr><tr><td>정의</td><td><p><code>expression</code>을 평가하고 지정된 옵션(<code>&lt;value1&gt;</code>, <code>&lt;value2&gt;</code> 등)과 비교합니다. 식과 일치하는 <code>value</code>가 있으면 CASE가 해당 <code>return</code> 값을 반환합니다. 일치 항목이 없으면 (선택 사항) 기본값이 반환됩니다. 기본값이 없고 일치하는 값도 없으면 Null이 반환됩니다.</p></td></tr><tr><td>예</td><td><pre><code><b>CASE</b> [Season] <br>WHEN 'Summer' THEN 'Sandals' <br>WHEN 'Winter' THEN 'Boots' <br>ELSE 'Sneakers' <br>END</code></pre><p><i>"Season 필드를 보십시오. 값이 Summer이면 Sandals를 반환합니다. 값이 Winter이면 Boots를 반환합니다. 계산의 옵션 중 Season 필드의 옵션과 일치하는 것이 없으면 Sneakers를 반환합니다."</i></p></td></tr><tr><td>참고</td><td><p>또한 <a href="#IF" class="xref">IF</a> 및 <a href="#IIF" class="xref">IIF</a>을 참조하십시오.</p><p><a href="#WHEN" class="xref">WHEN</a>, <a href="#THEN" class="xref">THEN</a>, <a href="#ELSE" class="xref">ELSE</a> 및 <a href="#END" class="xref">END</a>와 함께 사용됩니다.</p><blockquote><p>[!TIP]</p><p><b>팁</b>: 그룹을 여러 번 사용하여 복잡한 CASE 함수와 동일한 결과를 얻거나 이전 예와 같이 CASE를 사용하여 기본 그룹화 함수를 대체할 수 있습니다. 해당하는 시나리오에 어느 함수의 성능이 더 우수한지 테스트하는 것이 좋을 수 있습니다.</p></blockquote></td></tr></tbody></table>

### CEILING

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>CEILING(number)</code></td></tr><tr><td>출력</td><td>정수</td></tr><tr><td>정의</td><td>같거나 더 큰 값의 가장 근접한 <code>&lt;number&gt;</code>로 반올림/반내림합니다.</td></tr><tr><td>예</td><td><pre>CEILING(2.1) = 3</pre></td></tr><tr><td>참고</td><td>또한 <code><a href="#FLOOR" class="xref">FLOOR</a></code> 및 <code><a href="#ROUND" class="xref">ROUND</a></code>를 참조하십시오.</td></tr><tr><td>데이터베이스 제한 사항</td><td><p><code>CEILING</code>은 Microsoft Excel, 텍스트 파일, 통계 파일, 게시된 데이터 원본, Amazon EMR Hadoop Hive, Amazon Redshift, Cloudera Hadoop, DataStax Enterprise, Google Analytics, Google BigQuery, Hortonworks Hadoop Hive, MapR&nbsp;Hadoop Hive, Microsoft SQL Server, Salesforce, Spark SQL 등의 커넥터를 통해 사용할 수 있습니다.</p></td></tr></tbody></table>

### CHAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>CHAR(number)</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td>ASCII 코드 <code>&lt;number&gt;</code>로 인코딩되는 문자를 반환합니다.</td></tr><tr><td>예</td><td><pre>CHAR(65) = 'A'</pre></td></tr><tr><td>참고</td><td><code>ASCII</code> 함수의 반대입니다.</td></tr></tbody></table>

### COLLECT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>COLLECT(spatial)</code></td></tr><tr><td>정의</td><td>인수 필드의 값을 결합하는 집계 계산입니다. Null 값은 무시됩니다.</td></tr><tr><td>참고</td><td><code>COLLECT</code>는 공간 필드에만 사용할 수 있습니다.</td></tr></tbody></table>

### CONTAINS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>CONTAINS(string, substring)</code></td></tr><tr><td>출력</td><td>부울</td></tr><tr><td>정의</td><td>주어진 <code>&lt;string&gt;</code>에 지정한 <code>&lt;substring&gt;</code>이 포함되어 있으면 true를 반환합니다.</td></tr><tr><td>예</td><td><pre>CONTAINS("Calculation", "alcu") = true</pre></td></tr><tr><td>참고</td><td><a href="https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_additional.htm" target="_blank">추가 함수 설명서</a>에서 <a href="https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_logical.htm" target="_blank">논리 함수</a> <code>IN</code>과 지원되는 RegEx도 참조하십시오.</td></tr></tbody></table>

### CORR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>CORR(expression1, expression2)</code></td></tr><tr><td>출력</td><td>-1부터 1까지의 숫자</td></tr><tr><td>정의</td><td>두 식의 피어슨 상관 계수를 반환합니다.</td></tr><tr><td>예</td><td><pre>example</pre></td></tr><tr><td>참고</td><td><p>피어슨 상관 계수는 두 변수 간의 선형 관계를 측정합니다. 결과는 -1에서 +1(포함) 사이이며, 1은 정확한 양의 선형 관계를 나타내고 0은 변화 사이에 선형 관계가 없음을 나타내고, −1은 정확한 음의 관계를 나타냅니다.</p><p>CORR 결과의 제곱은 선형 추세선 모델의 R-제곱 값에 해당합니다. 자세한 내용은 <a href="https://help.tableau.com/current/pro/desktop/ko-kr/trendlines_add.htm#Terms" target="_blank">추세선 모델 용어</a>를 참조하십시오.</p><p><b>테이블 범위 LOD 식과 함께 사용:</b></p><p>CORR을 사용하면 <a href="https://help.tableau.com/current/pro/desktop/ko-kr/calculations_calculatedfields_lod.htm#Table" target="_blank">테이블 범위 세부 수준 식</a>을 통해 집계되지 않은 분산의 상관 관계를 시각화할 수 있습니다. 예:</p><pre>{CORR(Sales, Profit)}</pre><p>세부 수준 식을 사용하면 상관 관계가 모든 행에서 실행됩니다. <code>CORR(Sales, Profit)</code>(세부 수준 식으로 만들려면 대괄호로 묶지 않아야 함) 같은 수식을 사용하는 경우 분산형 차트의 개별 점과 다른 점 간의 상관 관계(아직 정의되지 않음)가 뷰에 표시됩니다.</p></td></tr><tr><td>데이터베이스 제한 사항</td><td><p><code>CORR</code>는 Tableau 데이터 추출, Cloudera Hive, EXASolution, Firebird(버전 3.0 이상), Google BigQuery, Hortonworks Hadoop Hive, IBM PDA(Netezza), Oracle, PostgreSQL, Presto, SybaseIQ, Teradata, Vertica와 같은 데이터 원본에서 사용할 수 있습니다.</p><p>다른 데이터 원본의 경우 데이터를 추출하거나 <code>WINDOW_CORR</code>를 사용하십시오. <a href="https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_tablecalculation.htm" target="_blank">테이블 계산 함수</a>를 참조하십시오.</p></td></tr></tbody></table>

### COS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>COS(number)</code><p>숫자 인수는 라디언 단위의 각도입니다.</p></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td>각도의 코사인을 반환합니다.</td></tr><tr><td>예</td><td><pre>COS(PI( ) /4) = 0.707106781186548</pre></td></tr><tr><td>참고</td><td><p>역함수 <code><a href="#ACOS" class="xref">ACOS</a></code>는 코사인을 인수로 사용하고 각도를 라디언으로 반환합니다.</p><p><code><a href="#PI" class="xref">PI</a></code>도 참조하십시오.</p></td></tr></tbody></table>

### COT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>COT(number)</code><p>숫자 인수는 라디언 단위의 각도입니다.</p></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td>각도의 코탄젠트를 반환합니다.</td></tr><tr><td>예</td><td><pre>COT(PI( ) /4) = 1</pre></td></tr><tr><td>참고</td><td>또한 <code><a href="#ATAN" class="xref">ATAN</a></code>, <code><a href="#TAN" class="xref">TAN</a></code> 및 <code><a href="#PI" class="xref">PI</a></code>를 참조하십시오.</td></tr></tbody></table>

### COUNT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>COUNT(expression)</code></td></tr><tr><td>정의</td><td>항목 수를 반환합니다. Null 값은 계산되지 않습니다.</td></tr></tbody></table>

### COUNTD

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>COUNTD(expression)</code></td></tr><tr><td>정의</td><td>그룹의 고유 항목 수를 반환합니다. Null 값은 계산되지 않습니다.</td></tr></tbody></table>

### COVAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>COVAR(expression1, expression2)</code></td></tr><tr><td>정의</td><td>두 식의 <i>표본</i> 공분산을 반환합니다.</td></tr><tr><td>참고</td><td><p>공분산은 두 변수가 함께 변화하는 정도를 정량화합니다. 양의 공분산은 두 변수가 같은 방향으로 이동하는 경향을 나타냅니다. 즉, 한 변수의 값이 커질수록 다른 변수의 값도 평균적으로 커집니다. <i>표본 공분산</i>에서는 Null이 아닌 n - 1개의 데이터 요소를 사용하여 공분산 계산을 정규화합니다. 모집단 공분산(<code>COVARP</code> 함수로 사용할 수 있음)에서 사용되는 n개가 아니라는 것에 주의하십시오. 데이터가 대규모 모집단의 분산을 예측하는 데 사용되는 임의 샘플인 경우 표본 공분산을 선택하는 것이 좋습니다.</p><p><code>COVAR([profit], [profit])</code> 같이 <code>&lt;expression1&gt;</code>과 <code>&lt;expression2&gt;</code>가 동일한 경우 <code>COVAR</code>은 값이 분산된 정도를 나타내는 값을 반환합니다.</p><p><code>COVAR(X, X)</code> 값은 <code>VAR(X)</code> 값에 해당하며 <code>STDEV(X)^2</code> 값에도 해당합니다.</p></td></tr><tr><td>데이터베이스 제한 사항</td><td><p><code>COVAR</code>는 Tableau 데이터 추출, Cloudera Hive, EXASolution, Firebird(버전 3.0 이상), Google BigQuery, Hortonworks Hadoop Hive, IBM PDA(Netezza), Oracle, PostgreSQL, Presto, SybaseIQ, Teradata, Vertica와 같은 데이터 원본에서 사용할 수 있습니다.</p><p>다른 데이터 원본의 경우 데이터를 추출하거나 <code>WINDOW_COVAR</code>를 사용하십시오. <a href="https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_tablecalculation.htm" target="_blank">테이블 계산 함수</a>를 참조하십시오.</p></td></tr></tbody></table>

### COVARP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>COVARP(expression 1, expression2)</code></td></tr><tr><td>정의</td><td>두 식의 <i>모집단 공분산</i>을 반환합니다.</td></tr><tr><td>참고</td><td><p>공분산은 두 변수가 함께 변화하는 정도를 정량화합니다. 양의 공분산은 두 변수가 같은 방향으로 이동하는 경향을 나타냅니다. 즉, 한 변수의 값이 커질수록 다른 변수의 값도 평균적으로 커집니다. <i>모집단 공분산</i>은 표본 공분산에 (n-1)/n을 곱한 값입니다. 여기서, n은 Null이 아닌 데이터 요소의 총 수입니다. 항목의 임의 하위 집합만 있어 <code>COVAR</code> 함수를 사용하는 표본 공분산이 적합한 경우와 달리 관심 대상인 모든 항목에서 데이터를 사용할 수 있는 경우 모집단 공분산을 선택하는 것이 좋습니다.</p><p><code>COVARP([profit], [profit])</code> 같이 <code>&lt;expression1&gt;</code>과 <code>&lt;expression2&gt;</code>가 동일한 경우 <code>COVARP</code>은 값이 분산된 정도를 나타내는 값을 반환합니다. 참고: <code>COVARP(X, X)</code> 값은 <code>VARP(X)</code> 값에 해당하며 <code>STDEVP(X)^2</code> 값에도 해당합니다.</p></td></tr><tr><td>데이터베이스 제한 사항</td><td><p><code>COVARP</code>은 Tableau 데이터 추출, Cloudera Hive, EXASolution, Firebird(버전 3.0 이상), Google BigQuery, Hortonworks Hadoop Hive, IBM PDA(Netezza), Oracle, PostgreSQL, Presto, SybaseIQ, Teradata, Vertica와 같은 데이터 원본에서 사용할 수 있습니다.</p><p>다른 데이터 원본의 경우 데이터를 추출하거나 <code>WINDOW_COVAR</code>를 사용하십시오. <a href="https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_tablecalculation.htm" target="_blank">테이블 계산 함수</a>를 참조하십시오.</p></td></tr></tbody></table>

[맨 위로 이동](#top)

## D

### DATE

인식할 수 있는 형식의 문자열 및 숫자 식을 날짜로 변경하는 형식 변환 함수입니다.

<table class="table--plain"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>DATE(expression)</code></td></tr><tr><td>출력</td><td>날짜</td></tr><tr><td>정의</td><td>숫자, 문자열 또는 날짜 <code>&lt;expression&gt;</code>이 주어진 날짜를 반환합니다.</td></tr><tr><td>예</td><td><pre>DATE([Employee Start Date])</pre><pre>DATE("September 22, 2018") </pre><pre>DATE("9/22/2018")</pre><pre>DATE(#2018-09-22 14:52#)</pre></td></tr><tr><td>참고</td><td><p><code><a href="#DATEPARSE" class="xref">DATEPARSE</a></code>와 달리 <code>DATE</code>는 다양한 표준 날짜 형식을 자동으로 인식하므로 패턴을 제공할 필요가 없습니다. 그러나 <code>DATE</code>가 입력을 인식하지 못하면 <code>DATEPARSE</code>를 사용하여 형식을 지정해 보십시오.</p><p><code><a href="#MAKEDATE" class="xref">MAKEDATE</a></code>도 비슷한 함수이지만 <code>MAKEDATE</code>에는 연도, 월, 일에 대한 숫자 값을 입력해야 합니다.</p></td></tr></tbody></table>

### DATEADD

시작 날짜에 지정된 수의 날짜 부분(월, 일 등)을 추가합니다.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>DATEADD(date_part, interval, date)</code></td></tr><tr><td>출력</td><td>날짜</td></tr><tr><td>정의</td><td>지정된 숫자의 <code>&lt;interval&gt;</code>을 해당 날짜의 지정된 <code>&lt;date_part</code>&gt;에 더해 지정된 날짜를 반환합니다. 예를 들어 시작 날짜에 3개월 또는 12일을 추가합니다.</td></tr><tr><td>예</td><td><p>모든 만기 날짜를 1주일 단위로 푸시</p><pre>DATEADD('week', 1, [due date])</pre><p>날짜 2021년 2월 20일에 280일을 더하기</p><pre>DATEADD('day', 280, #2/20/21#) = #November 27, 2021#</pre></td></tr><tr><td>참고</td><td>ISO 8601 날짜를 지원합니다.</td></tr></tbody></table>

### DATEDIFF

두 날짜 사이의 날짜 부분(주, 년 등) 수를 반환합니다.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>DATEDIFF(date_part, date1, date2, [start_of_week])</code></td></tr><tr><td>출력</td><td>정수</td></tr><tr><td>정의</td><td><code>date_part</code> 단위로 표시된 <code>date1</code>과 <code>date2</code>의 차이를 반환합니다. 예를 들어 누군가가 밴드를 가입하고 탈퇴한 날짜를 빼면 해당 밴드 체류 기간을 확인할 수 있습니다.</td></tr><tr><td>예</td><td><p>1986년 3월 25일과 2021년 2월 20일 사이의 일 수</p><pre>DATEDIFF('day', #3/25/1986#, #2/20/2021#) = 12,751</pre><p>밴드 체류 개월 수</p><pre>DATEDIFF('month', [date joined band], [date left band])</pre></td></tr><tr><td>참고</td><td>ISO 8601 날짜를 지원합니다.</td></tr></tbody></table>

### DATENAME

지정된 날짜 부분의 이름을 불연속형 문자열로 반환합니다.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>DATENAME(date_part, date, [start_of_week])</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td>날짜의 <code>&lt;date_part&gt;</code>를 문자열로 반환합니다.</td></tr><tr><td>예</td><td><pre>DATENAME('year', #3/25/1986#) = "1986"</pre><pre>DATENAME('month', #1986-03-25#) = "March"</pre></td></tr><tr><td>참고</td><td><p>ISO 8601 날짜를 지원합니다.</p><p>매우 유사한 계산은 <a href="#DATEPART" class="xref">DATEPART</a>이며, 이 계산에서는 지정된 날짜 부분의 값을 연속형 정수로 반환합니다. <code>DATEPART</code>는 숫자 연산이므로 속도가 더 빠릅니다.</p><p>계산 결과의 특성(차원 또는 측정값, 연속형 또는 불연속형)과 날짜 형식을 변경하면 <code>DATEPART</code> 및 <code>DATENAME</code>의 결과 서식이 동일하게 지정될 수 있습니다.</p><p>역함수는 <code><a href="#DATEPARSE" class="xref">DATEPARSE</a></code>이며, 문자열 값을 가져와 날짜 형식으로 지정합니다.</p></td></tr></tbody></table>

### DATEPARSE

특정 형식의 문자열을 날짜로 반환합니다.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>DATEPARSE(date_format, date_string)</code></td></tr><tr><td>출력</td><td>날짜</td></tr><tr><td>정의</td><td><code>&lt;date_format&gt;</code> 인수는 <code>&lt;date_string&gt;</code> 필드가 정렬되는 방식을 설명합니다. 문자열 필드를 정렬할 수 있는 방법이 다양하므로 <code>&lt;date_format&gt;</code>이 정확히 일치해야 합니다. 이에 대한 전체 설명은 <a href="https://help.tableau.com/current/pro/desktop/ko-kr/data_dateparse.htm" target="_blank">필드를 날짜 필드로 변환</a>을 참조하십시오.</td></tr><tr><td>예</td><td><pre>DATEPARSE('yyyy-MM-dd', "1986-03-25") = #March 25, 1986#</pre></td></tr><tr><td>참고</td><td><p><code><a href="#DATE" class="xref">DATE</a></code>는 다양한 표준 날짜 형식을 자동으로 인식하는 유사한 함수입니다. <code>DATE</code>가 입력 패턴을 인식하지 못하는 경우 <code>DATEPARSE</code>가 더 나은 옵션이 될 수 있습니다.</p><p><code><a href="#MAKEDATE" class="xref">MAKEDATE</a></code>도 비슷한 함수이지만 <code>MAKEDATE</code>에는 연도, 월, 일에 대한 숫자 값을 입력해야 합니다.</p><p>날짜를 구분하고 해당 부분 값을 반환하는 역함수는 <code><a href="#DATEPART" class="xref">DATEPART</a></code>(정수 출력) 및 <code><a href="#DATENAME" class="xref">DATENAME</a></code>(문자열 출력)입니다.</p></td></tr><tr><td>데이터베이스 제한 사항</td><td><p><code>DATEPARSE</code>는 레거시가 아닌 Excel 및 텍스트 파일 연결, Amazon EMR Hadoop Hive, Cloudera Hadoop, Google 스프레드시트, Hortonworks Hadoop Hive, MapR Hadoop Hive, MySQL, Oracle, PostgreSQL 및 Tableau 추출 커넥터를 통해 사용할 수 있습니다. 일부 형식은 일부 연결에 사용할 수 없습니다.</p><p><code>DATEPARSE</code>는 Hive 버전에서 지원되지 않습니다. Denodo, Drill 및 Snowflake에서만 지원됩니다.</p></td></tr></tbody></table>

### DATEPART

지정된 날짜 부분의 이름을 정수로 반환합니다.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>DATEPART(date_part, date, [start_of_week])</code></td></tr><tr><td>출력</td><td>정수</td></tr><tr><td>정의</td><td>날짜의 <code>&lt;date_part&gt;</code>를 정수로 반환합니다.</td></tr><tr><td>예</td><td><pre>DATEPART('year', #1986-03-25#) = 1986</pre><pre>DATEPART('month', #1986-03-25#) = 3</pre></td></tr><tr><td>참고</td><td><p>ISO 8601 날짜를 지원합니다.</p><p>매우 유사한 계산은 <code><a href="#DATENAME" class="xref">DATENAME</a></code>이며, 이 계산에서는 지정된 날짜 부분의 이름을 불연속형 문자열로 반환합니다. <code>DATEPART</code>는 숫자 연산이므로 속도가 더 빠릅니다. 필드 특성(차원 또는 측정값, 연속형 또는 불연속형)과 날짜 형식을 변경하면 <code>DATEPART</code> 및 <code>DATENAME</code>의 결과 서식이 동일하게 지정될 수 있습니다.</p><p>역함수는 <code><a href="#DATEPARSE" class="xref">DATEPARSE</a></code>이며, 문자열 값을 가져와 날짜 형식으로 지정합니다.</p></td></tr></tbody></table>

### DATETIME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>DATETIME(expression)</code></td></tr><tr><td>출력</td><td>날짜/시간</td></tr><tr><td>정의</td><td>숫자, 문자열 또는 날짜 식이 주어진 날짜/시간을 반환합니다.</td></tr><tr><td>예</td><td><pre>DATETIME("April 15, 2005 07:59:00") = April 15, 2005 07:59:00</pre></td></tr></tbody></table>

### DATETRUNC

이 함수는 날짜 반올림이라고 할 수 있습니다. 특정 날짜를 사용하여 원하는 특이성으로 해당 날짜의 버전을 반환합니다. 모든 날짜에는 일, 월, 분기 및 연도 값이 있어야 하므로 `DATETRUNC`는 이 값을 지정된 날짜 부분까지 각 날짜 부분에 대해 가장 낮은 값으로 설정합니다. 자세한 내용은 예를 참조하십시오.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>DATETRUNC(date_part, date, [start_of_week])</code></td></tr><tr><td>출력</td><td>날짜</td></tr><tr><td>정의</td><td><code>&lt;date&gt;</code>를 <code>&lt;date_part&gt;</code>에 지정된 정확도에 따라 잘라냅니다. 이 함수는 새 날짜를 반환합니다. 예를 들어 월 수준에서 월의 가운데에 있는 날짜를 잘라내면 이 함수는 월의 첫째 날을 반환합니다.</td></tr><tr><td>예</td><td><pre>DATETRUNC('day', #9/22/2018#) = #9/22/2018#</pre><pre>DATETRUNC('iso-week', #9/22/2018#) = #9/17/2018#</pre><p>(9/22/2018을 포함하는 주의 월요일)</p><pre>DATETRUNC(quarter, #9/22/2018#) = #7/1/2018# </pre><p>(9/22/2018을 포함하는 분기의 첫째 날)</p><p class="note">참고: 주 및 ISO 주의 경우 <code>start_of_week</code>가 적용됩니다. ISO 주는 항상 월요일에서 시작합니다. 이 예의 로캘에서 지정되지 않은 <code>start_of_week</code>는 주가 일요일에 시작됨을 의미합니다.</p></td></tr><tr><td>참고</td><td><p>ISO 8601 날짜를 지원합니다.</p><p>예를 들어 비주얼리제이션의 날짜/시간 필드에 시간 표시를 중지하기 위해 <code>DATETRUNC</code>를 사용해서는 안 됩니다. 날짜 <i>표시</i>를 반올림하지 않고 자르려면 <a href="https://help.tableau.com/current/pro/desktop/ko-kr/dates_custom_date_formats.htm" target="_blank">서식을 조정</a>합니다.</p><p>예를 들어, <code>DATETRUNC('day', #5/17/2022 3:12:48 PM#)</code>가 비주얼리제이션에서 초를 표시하도록 서식이 지정된 경우 <code>5/17/2022 12:00:00 AM</code>으로 표시됩니다.</p></td></tr></tbody></table>

### DAY

특정 월의 일자(1~31)를 정수로 반환합니다.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>DAY(date)</code></td></tr><tr><td>출력</td><td>정수</td></tr><tr><td>정의</td><td>주어진 <code>&lt;date&gt;</code>의 일을 정수로 반환합니다.</td></tr><tr><td>예</td><td><pre>Day(#September 22, 2018#) = 22</pre></td></tr><tr><td>참고</td><td><code><a href="#WEEK" class="xref">WEEK</a></code>, <code><a href="#MONTH" class="xref">MONTH</a></code>, <code><a href="#QUARTER" class="xref">분기</a></code>, <code><a href="#YEAR" class="xref">YEAR</a></code> 및 해당 ISO 날짜도 참조하십시오.</td></tr></tbody></table>

### DEGREES

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>DEGREES(number)</code><p>숫자 인수는 라디언 단위의 각도입니다.</p></td></tr><tr><td>출력</td><td>숫자(도)</td></tr><tr><td>정의</td><td>각도를 라디언에서 도 단위로 변환합니다.</td></tr><tr><td>예</td><td><pre>DEGREES(PI( )/4) = 45.0</pre></td></tr><tr><td>참고</td><td><p>역함수 <code><a href="#RADIANS" class="xref">RADIANS</a></code>는 도 단위의 각도를 라디언 단위의 각도로 반환합니다.</p><p><code><a href="#PI" class="xref">PI</a>()</code>도 참조하십시오.</p></td></tr></tbody></table>

### DISTANCE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>DISTANCE(&lt;SpatialPoint1&gt;, &lt;SpatialPoint2&gt;, 'units')</code></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td>지정된 <code>units</code>으로 두 점 사이의 거리 측정값을 반환합니다.</td></tr><tr><td>예</td><td><pre>DISTANCE([Origin Point],[Destination Point], 'km')</pre></td></tr><tr><td>참고</td><td><p>지원되는 단위 이름(계산 시 따옴표로 묶어야 함):</p><ul><li><i>meters</i>: 미터, m</li><li><i>kilometers</i>: 킬로미터, km</li><li><i>miles</i>: 마일, mi</li><li><i>feet</i>: 피트, ft</li></ul></td></tr><tr><td>데이터베이스 제한 사항</td><td>이 함수는 라이브 연결로만 만들 수 있지만 데이터 원본이 추출로 변환될 경우 계속 작동합니다.</td></tr></tbody></table>

### DIV

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>DIV(integer1, integer2)</code></td></tr><tr><td>출력</td><td>정수</td></tr><tr><td>정의</td><td><code>&lt;integer1&gt;</code>을 <code>&lt;integer2&gt;</code>로 나누는 나누기 연산의 정수 부분을 반환합니다.</td></tr><tr><td>예</td><td><pre>DIV(11,2) = 5</pre></td></tr></tbody></table>

### DOMAIN

`DOMAIN(string_url)`

Google BigQuery에 연결된 경우에만 지원됩니다. 자세한 내용은 [추가 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_additional.htm)를 참조하십시오.

[맨 위로 이동](#top)

## E

### ELSE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>CASE &lt;expression&gt; 
							<br>WHEN &lt;value1&gt; THEN &lt;then1&gt; 
							<br>WHEN &lt;value2&gt; THEN &lt;then2&gt; 
							<br>...
						<br>[<b>ELSE</b> &lt;default&gt;]<br>END</code></td></tr><tr><td>정의</td><td>테스트된 식 중 참이 아닌 경우 반환할 기본값을 지정하는 데 사용되는 <code>IF</code> 또는 <code>CASE</code> 식의 선택적 부분입니다.</td></tr><tr><td>예</td><td><pre>IF [Season] = "Summer"&nbsp;THEN&nbsp;'Sandals' <br>ELSEIF&nbsp;[Season] = "Winter"&nbsp;THEN&nbsp;'Boots' <br><b>ELSE</b>&nbsp;'Sneakers'&nbsp;<br>END</pre><pre>CASE [Season] <br>WHEN 'Summer' THEN 'Sandals' <br>WHEN 'Winter' THEN 'Boots' <br><b>ELSE</b> 'Sneakers' <br>END</pre></td></tr><tr><td>참고</td><td><p><a href="#CASE" class="xref">CASE</a>, <a href="#WHEN" class="xref">WHEN</a>, <a href="#IF" class="xref">IF</a>, <a href="#ELSEIF" class="xref">ELSEIF</a>, <a href="#THEN" class="xref">THEN</a> 및 <a href="#END" class="xref">END</a>와 함께 사용됩니다.</p><p><code>ELSE</code>는 <code>CASE</code> 및 <code>IF</code>와 함께 선택 사항입니다. <code>ELSE</code>가 지정되지 않은 계산의 경우 <code>&lt;test&gt;</code> 중 어느 것도 참이 아니면 전체 계산은 null을 반환합니다.</p><p><code>ELSE</code>는 조건이 필요하지 않고(예: <code>[Season] = "Winter"</code>) 이는 null 처리의 한 형태로 간주될 수 있습니다.</p></td></tr></tbody></table>

### ELSEIF

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>[<b>ELSEIF</b> &lt;test2&gt; THEN &lt;then2&gt;]</code></td></tr><tr><td>정의</td><td>초기 IF 이외의 추가 조건을 지정하는 데 사용되는 <code>IF</code> 식의 선택적 부분입니다.</td></tr><tr><td>예</td><td><pre>IF [Season] = "Summer" THEN 'Sandals' <br><b>ELSEIF</b> [Season] = "Winter" THEN 'Boots' <br><b>ELSEIF</b> [Season] = "Spring" THEN 'Sneakers' <br><b>ELSEIF</b> [Season] = "Autumn" THEN 'Sneakers'<br>ELSE 'Bare feet' <br>END</pre></td></tr><tr><td>참고</td><td><p><a href="#IF" class="xref">IF</a>, <a href="#THEN" class="xref">THEN</a>, <a href="#ELSE" class="xref">ELSE</a> 및 <a href="#END" class="xref">END</a>와 함께 사용됩니다.</p><p><code>ELSEIF</code>는 추가 <code>IF</code> 절로 간주될 수 있습니다. <code>ELSEIF</code>는 선택 사항이며 여러 번 반복할 수 있습니다.</p><p><code>ELSE</code>와 달리 <code>ELSEIF</code>는 조건이 필요합니다(예: <code>[Season] = "Winter"</code>).</p></td></tr></tbody></table>

### END

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>정의</td><td><code>IF</code> 또는 <code>CASE</code> 식을 닫는 데 사용됩니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">IF [Season] = "Summer"&nbsp;THEN&nbsp;'Sandals' <br>ELSEIF&nbsp;[Season] = "Winter"&nbsp;THEN&nbsp;'Boots' <br>ELSE&nbsp;'Sneakers'&nbsp;<br><b>END</b></pre><p><i>"Season = Summer이면 Sandals을 반환합니다. 그렇지 않으면 옆의 식을 봅니다. Season = Winter이면 Boots를 반환합니다. 두 식 중 어느 것도 참이 아니면 Sneakers를 반환합니다."</i></p><pre>CASE [Season] <br>WHEN 'Summer' THEN 'Sandals' <br>WHEN 'Winter' THEN 'Boots' <br>ELSE 'Sneakers' <br><b>END</b></pre><p><i>"Season 필드를 보십시오. 값이 Summer이면 Sandals를 반환합니다. 값이 Winter이면 Boots를 반환합니다. 계산의 옵션 중 Season 필드의 옵션과 일치하는 것이 없으면 Sneakers를 반환합니다."</i></p></td></tr><tr><td>참고</td><td><p><a href="#CASE" class="xref">CASE</a>, <a href="#WHEN" class="xref">WHEN</a>, <a href="#IF" class="xref">IF</a>, <a href="#ELSEIF" class="xref">ELSEIF</a>, <a href="#THEN" class="xref">THEN</a> 및 <a href="#ELSE" class="xref">ELSE</a>와 함께 사용됩니다.</p></td></tr></tbody></table>

### ENDSWITH

### ENDSWITH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ENDSWITH(string, substring)</code></td></tr><tr><td>출력</td><td>부울</td></tr><tr><td>정의</td><td>주어진 <code>&lt;string&gt;</code>이 지정한 <code>&lt;substring&gt;</code>으로 끝나면 true를 반환합니다. 후행 공백은 무시됩니다.</td></tr><tr><td>예</td><td><pre>ENDSWITH("Tableau", "leau") = true</pre></td></tr><tr><td>참고</td><td><a href="https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_additional.htm" target="_blank">추가 함수 설명서</a>에서 지원되는 RegEx도 참조하십시오.</td></tr></tbody></table>

### EXCLUDE

자세한 내용은 [세부 수준 식](https://help.tableau.com/current/pro/desktop/ko-kr/calculations_calculatedfields_lod.htm)을 참조하십시오.

### EXP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>EXP(number)</code></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td>주어진 <code>&lt;number&gt;</code>를 지수로 한 e의 거듭제곱을 반환합니다.</td></tr><tr><td>예</td><td><pre>EXP(2) = 7.389<br>EXP(-[Growth Rate]*[Time])</pre></td></tr><tr><td>참고</td><td><code><a href="#LN" class="xref">LN</a></code>도 참조하십시오.</td></tr></tbody></table>

[맨 위로 이동](#top)

## F

### FIND

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>FIND(string, substring, [start])</code></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td><p><code>&lt;string&gt;</code>에서 <code>&lt;substring&gt;</code>의 인덱스 위치를 반환하거나, substring을 찾을 수 없으면 0을 반환합니다. 문자열에서 첫 번째 문자가 위치 1입니다.</p><p>선택적 숫자 인수 <code>start</code>를 추가하면 이 함수는 시작 위치 앞에 나타나는 부분 문자열의 인스턴스를 무시합니다.</p></td></tr><tr><td>예</td><td><pre>FIND("Calculation", "alcu") = 2</pre><pre>FIND("Calculation", "Computer") = 0</pre><pre>FIND("Ca<b>l</b>culation", "a", <b>3</b>) = 7</pre><pre>FIND("C<b>a</b>lculation", "a", <b>2</b>) = 2</pre><pre>FIND("Calcula<b>t</b>ion", "a", <b>8</b>) = 0</pre></td></tr><tr><td>참고</td><td><a href="https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_additional.htm" target="_blank">추가 함수 설명서</a>에서 지원되는 RegEx도 참조하십시오.</td></tr></tbody></table>

### FINDNTH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>FINDNTH(string, substring, occurrence)</code></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td>지정된 <code>&lt;string&gt;</code> 내 <code>&lt;substring&gt;</code> 에서 n번째 일치 항목의 위치를 반환합니다. 여기서, n은 <code>&lt;occurence&gt;</code> 인수로 정의됩니다.</td></tr><tr><td>예</td><td><pre>FINDNTH("Calculation", "a", 2) = 7</pre></td></tr><tr><td>참고</td><td><p><code>FINDNTH</code>는 일부 데이터 원본에 사용할 수 없습니다.</p><p><a href="https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_additional.htm" target="_blank">추가 함수 설명서</a>에서 지원되는 RegEx도 참조하십시오.</p></td></tr></tbody></table>

### FIRST

`FIRST()`

자세한 내용은 [테이블 계산 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_tablecalculation.htm)를 참조하십시오.

### FIXED

자세한 내용은 [세부 수준 식](https://help.tableau.com/current/pro/desktop/ko-kr/calculations_calculatedfields_lod.htm)을 참조하십시오.

### FLOAT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>FLOAT(expression)</code></td></tr><tr><td>출력</td><td>부동 소수점 수(실수)</td></tr><tr><td>정의</td><td>인수를 부동 소수점 수로 캐스팅합니다.</td></tr><tr><td>예</td><td><pre>FLOAT(3) = 3.000</pre></td></tr><tr><td>참고</td><td>또한 정수를 반환하는 <code><a href="#INT" class="xref">INT</a></code>를 참조합니다.</td></tr></tbody></table>

### FLOOR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>FLOOR(number)</code></td></tr><tr><td>출력</td><td>정수</td></tr><tr><td>정의</td><td><code>&lt;number&gt;</code>를 같거나 더 적은 값의 가장 근접한 정수로 반올림/반내림합니다.</td></tr><tr><td>예</td><td><pre>FLOOR(7.9) = 7</pre></td></tr><tr><td>참고</td><td>또한 <code><a href="#CEILING" class="xref">CEILING</a></code> 및 <code><a href="#ROUND" class="xref">ROUND</a></code>를 참조하십시오.</td></tr><tr><td>데이터베이스 제한 사항</td><td><p><code>FLOOR</code>는 Microsoft Excel, 텍스트 파일, 통계 파일, 게시된 데이터 원본, Amazon EMR Hadoop Hive, Cloudera Hadoop, DataStax Enterprise, Google Analytics, Google BigQuery, Hortonworks Hadoop Hive, MapR&nbsp;Hadoop Hive, Microsoft SQL Server, Salesforce, Spark SQL 등의 커넥터를 통해 사용할 수 있습니다.</p></td></tr></tbody></table>

### FULLNAME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>FULLNAME( )</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td><p>현재 사용자의 전체 이름을 반환합니다.</p></td></tr><tr><td>예</td><td><pre>FULLNAME( )</pre><p>로그인한 사용자의 전체 이름(예: "Hamlin Myrer")을 반환합니다.</p><pre>[Manager] = FULLNAME( )</pre><p>관리자 "Hamlin Myrer"가 로그인된 경우 이 예에서는 뷰의 관리자 필드에 "Hamlin Myrer"가 포함된 경우에만 TRUE를 반환합니다.</p></td></tr><tr><td>참고</td><td><p>이 함수는 다음을 확인합니다.</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 및 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>: 로그인한 사용자의 전체 이름</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: 사용자의 로컬 또는 네트워크 전체 이름</li></ul><p><b>사용자 필터</b></p><p><code>[Username field] = FULLNAME( )</code> 등의 계산된 필드를 필터로 사용하면 서버에 로그인한 사람과 관련된 데이터만 표시하는 사용자 필터를 만들 수 있습니다.</p></td></tr></tbody></table>

[맨 위로 이동](#top)

## G

### GET\_JSON\_OBJECT

`GET_JSON_OBJECT(JSON string, JSON path)`

Hadoop Hive에 연결된 경우에만 지원됩니다. 자세한 내용은 [추가 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_additional.htm)를 참조하십시오.

### GROUP\_CONCAT

`GROUP_CONCAT(expression)`

Google BigQuery에 연결된 경우에만 지원됩니다. 자세한 내용은 [추가 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_additional.htm)를 참조하십시오.

[맨 위로 이동](#top)

## H

### HEXBINX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>HEXBINX(number, number)</code></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td>x, y 좌표를 가장 가까운 육방정계 구간차원의 x 좌표로 매핑합니다. 구간차원의 측면 길이는 1이므로 입력에 적절한 배율을 적용해야 합니다.</td></tr><tr><td>예</td><td><pre>HEXBINX([Longitude]*2.5, [Latitude]*2.5)</pre></td></tr><tr><td>참고</td><td><code>HEXBINX </code>및 <code><a href="#HEXBINY" class="xref">HEXBINY</a></code>는 육방정계 구간차원을 위한 구간 지정 및 그리기 함수입니다. 육방정계 구간차원은 지도와 같은 x/y 평면에서 데이터를 시각화할 수 있는 효율적이고 세련된 옵션입니다. 구간차원이 육방정계이므로 각 구간차원은 원으로 근사화되고 데이터 요소부터 구간차원 중심까지의 거리 변동이 최소화됩니다. 따라서 클러스터링이 더욱 정확해지고 많은 정보를 제공하게 됩니다.</td></tr></tbody></table>

### HEXBINY

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>HEXBINY(number, number)</code></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td>x, y 좌표를 가장 가까운 육방정계 구간차원의 y 좌표로 매핑합니다. 구간차원의 측면 길이는 1이므로 입력에 적절한 배율을 적용해야 합니다.</td></tr><tr><td>예</td><td><pre>HEXBINY([Longitude]*2.5, [Latitude]*2.5)</pre></td></tr><tr><td>참고</td><td><code><a href="#HEXBINX" class="xref">HEXBINX</a></code>도 참조하십시오.</td></tr></tbody></table>

### HOST

`HOST(string_url)`

Google BigQuery에 연결된 경우에만 지원됩니다. 자세한 내용은 [추가 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_additional.htm)를 참조하십시오.

[맨 위로 이동](#top)

## I

### IF

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code><b>IF</b> &lt;test1&gt; THEN &lt;then1&gt; <br>[ELSEIF &lt;test2&gt; THEN &lt;then2&gt;...]<br>[ELSE &lt;default&gt;] <br>END</code></td></tr><tr><td>출력</td><td>데이터 유형의 <code>&lt;then&gt;</code> 값에 따라 다릅니다.</td></tr><tr><td>정의</td><td><p>일련의 식을 테스트하여 true인 첫 번째 <code>&lt;test&gt;</code>에 대해 <code>&lt;then&gt;</code> 값을 반환합니다.</p></td></tr><tr><td>예</td><td><pre>IF [Season] = "Summer"&nbsp;THEN&nbsp;'Sandals' <br>ELSEIF&nbsp;[Season] = "Winter"&nbsp;THEN&nbsp;'Boots' <br>ELSE&nbsp;'Sneakers'&nbsp;<br><b>END</b></pre><p><i>"Season = Summer이면 Sandals을 반환합니다. 그렇지 않으면 옆의 식을 봅니다. Season = Winter이면 Boots를 반환합니다. 두 식 중 어느 것도 참이 아니면 Sneakers를 반환합니다."</i></p></td></tr><tr><td>참고</td><td><p>또한 <a href="#IF" class="xref">IF</a> 및 <a href="#IIF" class="xref">IIF</a>을 참조하십시오.</p><p><a href="#ELSEIF" class="xref">ELSEIF</a>, <a href="#THEN" class="xref">THEN</a>, <a href="#ELSE" class="xref">ELSE</a> 및 <a href="#END" class="xref">END</a>와 함께 사용됩니다.</p></td></tr></tbody></table>

### IFNULL

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>IFNULL(expr1, expr2)</code></td></tr><tr><td>출력</td><td>데이터 유형의 <code>&lt;expr&gt;</code> 값에 따라 다릅니다.</td></tr><tr><td>정의</td><td><p>null이 아니면 <code>&lt;expr1&gt;</code>을 반환하고, 그렇지 않으면 <code>&lt;expr2&gt;</code>를 반환합니다.</p></td></tr><tr><td>예</td><td><pre>IFNULL([Assigned Room], "TBD")</pre><p><i>"Assigned Room 필드가 null이 아닌 경우 해당 값을 반환합니다. Assigned Room 필드가 null인 경우 대신 TBD를 반환합니다."</i></p></td></tr><tr><td>참고</td><td><p><a href="#ISNULL" class="xref">ISNULL</a>과 비교하십시오. <code>IFNULL</code>은 항상 값을 반환합니다. <code>ISNULL</code>은 부울(true 또는 false)을 반환합니다.</p><p><a href="#ZN" class="xref">ZN</a>도 참조하십시오.</p></td></tr></tbody></table>

### IIF

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code><b>IIF</b>(&lt;test&gt;, &lt;then&gt;, &lt;else&gt;, [&lt;unknown&gt;])</code></td></tr><tr><td>출력</td><td>식에 있는 값의 데이터 유형에 따라 다릅니다.</td></tr><tr><td>정의</td><td>조건이 충족되는지 확인하고(<code>&lt;test&gt;</code>) 테스트가 참이면 <code>&lt;then&gt;</code>을 반환하고, 테스트가 거짓이면 <code>&lt;else&gt;</code>를 반환하며, 테스트가 null이면 <code>&lt;unknown&gt;</code>에 대한 선택적 값을 반환합니다. 선택적 unknown이 지정되지 않은 경우 <code>IIF</code>가 null을 반환합니다.</td></tr><tr><td>예</td><td><pre>IIF([Season] = 'Summer', 'Sandals', 'Other footwear')</pre><p><i>"Season = Summer이면 Sandals을 반환합니다. 그렇지 않은 경우 Other footwear를 반환합니다."</i></p><pre>IIF([Season] = 'Summer', 'Sandals', <br>   IIF('Season' = 'Winter', 'Boots',  'Other footwear')<br>)</pre><p><i>"Season = Summer이면 Sandals을 반환합니다. 그렇지 않으면 옆의 식을 봅니다. Season = Winter이면 Boots를 반환합니다. 둘 다 참이 아니면 Sneakers를 반환합니다."</i></p><pre>IIF('Season' = 'Summer', 'Sandals', <br>   IIF('Season' = 'Winter', 'Boots',  <br>      IIF('Season' = 'Spring', 'Sneakers', 'Other footwear')<br>   )<br>)</pre><p><i>"Season = Summer이면 Sandals을 반환합니다. 그렇지 않으면 옆의 식을 봅니다. Season = Winter이면 Boots를 반환합니다. 식 중 어느 것도 참이 아니면 Sneakers를 반환합니다."</i></p></td></tr><tr><td>참고</td><td><p>또한 <a href="#IF" class="xref">IF</a> 및 <a href="#CASE" class="xref">CASE</a>를 참조하십시오.</p><p><code>IIF</code>에는 <code>ELSEIF</code>(예: <code>IF</code>) 또는 반복되는 <code>WHEN</code> 절(예: <code>CASE</code>)과 상응하는 것이 없습니다. 대신 <code>IIF</code> 문을 <code>&lt;unknown&gt;</code> 요소로 중첩하여 여러 테스트를 순차적으로 평가할 수 있습니다. 가장 바깥쪽에 있는 첫 번째 true가 반환됩니다.</p><p>즉, 아래 계산에서는 A=A가 true로 평가되자마자 식 평가가 중지되므로 결과는 Orange가 아닌 Red가 됩니다.</p><p><code>IIF('A' = 'A', 'Red', IIF('B' = 'B', 'Orange',  IIF('C' = 'D', 'Yellow', 'Green')))</code></p></td></tr></tbody></table>

### IN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>&lt;expr1&gt; IN &lt;expr2&gt;</code></td></tr><tr><td>출력</td><td>부울(true 또는 false)</td></tr><tr><td>정의</td><td><code>&lt;expr1&gt;</code>의 값이 <code>&lt;expr2&gt;</code>의 값 중 하나와 일치하는 경우 <code>TRUE</code>를 반환합니다.</td></tr><tr><td>예</td><td><pre>SUM([Cost]) IN&nbsp;(1000, 15, 200)</pre><p><i>"Cost 필드의 값이 1000, 15 또는 200입니까?"</i></p><pre>[Field] IN&nbsp;[Set]</pre><p><i>"Field의 값이 Set에 존재합니까?"</i></p></td></tr><tr><td>참고</td><td><p><code>&lt;expr2&gt;</code>의 값은 집합, 리터럴 값의 목록 또는 결합된 필드일 수 있습니다.</p><p><a href="#WHEN" class="xref">WHEN</a>도 참조하십시오.</p></td></tr></tbody></table>

### INCLUDE

자세한 내용은 [세부 수준 식](https://help.tableau.com/current/pro/desktop/ko-kr/calculations_calculatedfields_lod.htm)을 참조하십시오.

### INDEX

`INDEX( )`

자세한 내용은 [테이블 계산 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_tablecalculation.htm)를 참조하십시오.

### INT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>INT(expression)</code></td></tr><tr><td>출력</td><td>정수</td></tr><tr><td>정의</td><td>인수를 정수로 캐스팅합니다. 식에서 이 함수는 결과를 0에 가장 근접한 정수로 잘라냅니다.</td></tr><tr><td>예</td><td><pre>INT(8/3) = 2</pre><pre>INT(-9.7) = -9</pre></td></tr><tr><td>참고</td><td><p>문자열을 정수로 변환하는 경우 먼저 실수로 변환된 다음 반올림/반내림됩니다.</p><p>또한 실수를 반환하는 <code><a href="#FLOAT" class="xref">FLOAT</a></code>를 참조하십시오.<br>또한 <a href="#ROUND" class="xref">ROUND</a>, <a href="#CEILING" class="xref">CEILING</a> 및 <a href="#FLOOR" class="xref">FLOOR</a>를 참조하십시오.</p></td></tr></tbody></table>

### INTERSECTS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>INTERSECTS (&lt;geometry1&gt;, &lt;geometry2&gt;)</code></td></tr><tr><td>출력</td><td>부울</td></tr><tr><td>정의</td><td>공간에서 두 기하 도형이 겹치는지 여부를 나타내는 true 또는 false를 반환합니다.</td></tr><tr><td>참고</td><td>지원되는 조합: 점/다각형, 선/다각형 및 다각형/다각형</td></tr></tbody></table>

### ISDATE

문자열이 유효한 날짜 형식인지 확인합니다.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ISDATE(string)</code></td></tr><tr><td>출력</td><td>부울</td></tr><tr><td>정의</td><td>주어진 <code>&lt;string&gt;</code>이 유효한 날짜이면 true를 반환합니다.</td></tr><tr><td>예</td><td><pre>ISDATE(09/22/2018) = true</pre><pre>ISDATE(22SEP18) = false</pre></td></tr><tr><td>참고</td><td>필수 인수는 문자열이어야 합니다. 날짜 데이터 유형이 있는 필드에는 ISDATE를 사용할 수 없습니다. 계산 시 오류가 반환됩니다.</td></tr></tbody></table>

### ISFULLNAME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ISFULLNAME("User Full Name")</code></td></tr><tr><td>출력</td><td>부울</td></tr><tr><td>정의</td><td><p>현재 사용자의 전체 이름이 지정된 전체 이름과 일치하면 <code>TRUE</code>를 반환하고 그렇지 않으면 <code>FALSE</code>를 반환합니다.</p></td></tr><tr><td>예</td><td><pre>ISFULLNAME("Hamlin Myrer")</pre></td></tr><tr><td>참고</td><td><p><code>&lt;"User Full Name"&gt;</code> 인수는 필드 값이 아닌 리터럴 문자열이어야 합니다.</p><p>이 함수는 다음을 확인합니다.</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 및 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>: 로그인한 사용자의 전체 이름</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: 사용자의 로컬 또는 네트워크 전체 이름</li></ul></td></tr></tbody></table>

### ISMEMBEROF

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ISMEMBEROF("Group Name")</code></td></tr><tr><td>출력</td><td>부울 또는 null</td></tr><tr><td>정의</td><td><p>현재 Tableau를 사용하고 있는 사람이 지정된 문자열과 일치하는 그룹의 멤버인 경우 <code>TRUE</code>를 반환하고, 멤버가 아닌 경우 <code>FALSE</code>를 반환하고, 로그인하지 않은 경우 <code>NULL</code>을 반환합니다.</p></td></tr><tr><td>예</td><td><pre>ISMEMBEROF('Superstars')</pre><pre>ISMEMBEROF('domain.lan\Sales')</pre></td></tr><tr><td>참고</td><td><p><code>&lt;"Group Full Name"&gt;</code> 인수는 필드 값이 아닌 리터럴 문자열이어야 합니다.</p><p>사용자가 <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 또는 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>에 로그인한 경우 그룹 멤버십은 Tableau 그룹에 따라 결정됩니다. 주어진 문자열이 "All Users"인 경우 함수는 TRUE를 반환합니다.</p><p><code>ISMEMBEROF( )</code> 함수에 Active Directory 도메인도 사용할 수 있습니다. 계산에서 그룹 이름을 사용하여 Active Directory 도메인이 선언되어야 합니다.</p></td></tr></tbody></table>

### ISNULL

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ISNULL(expression)</code></td></tr><tr><td>출력</td><td>부울(true 또는 false)</td></tr><tr><td>정의</td><td><p><code>&lt;expression&gt;</code>이 NULL인 경우(유효한 데이터를 포함하지 않는 경우) true를 반환합니다.</p></td></tr><tr><td>예</td><td><pre>ISNULL([Assigned Room])</pre><p><i>"Assigned Room 필드가 null입니까?"</i></p></td></tr><tr><td>참고</td><td><p><a href="#IFNULL" class="xref">IFNULL</a>과 비교하십시오. <code>IFNULL</code>은 항상 값을 반환합니다. <code>ISNULL</code>은 부울을 반환합니다.</p><p><a href="#ZN" class="xref">ZN</a>도 참조하십시오.</p></td></tr></tbody></table>

### ISOQUARTER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ISOQUARTER(date)</code></td></tr><tr><td>출력</td><td>정수</td></tr><tr><td>정의</td><td>주어진 <code>&lt;date&gt;</code>의 ISO8601 주 기반 분기를 정수로 반환합니다.</td></tr><tr><td>예</td><td><pre>ISOQUARTER(#1986-03-25#) = 1</pre></td></tr><tr><td>참고</td><td><code><a href="#ISOWEEK" class="xref">ISOWEEK</a></code>, <code><a href="#ISOWEEKDAY" class="xref">ISOWEEKDAY</a></code>, <code><a href="#ISOYEAR" class="xref">ISOYEAR</a></code> 및 해당 ISO 이외의 날짜도 참조하십시오.</td></tr></tbody></table>

### ISOWEEK

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ISOWEEK(date)</code></td></tr><tr><td>출력</td><td>정수</td></tr><tr><td>정의</td><td>주어진 <code>&lt;date&gt;</code>의 ISO8601 주 기반 주를 정수로 반환합니다.</td></tr><tr><td>예</td><td><pre>ISOWEEK(#1986-03-25#) = 13</pre></td></tr><tr><td>참고</td><td><code><a href="#ISOWEEKDAY" class="xref">ISOWEEKDAY</a></code>, <code><a href="#ISOQUARTER" class="xref">ISOQUARTER</a></code>, <code><a href="#ISOYEAR" class="xref">ISOYEAR</a></code> 및 해당 ISO 이외의 날짜도 참조하십시오.</td></tr></tbody></table>

### ISOWEEKDAY

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ISOWEEKDAY(date)</code></td></tr><tr><td>출력</td><td>정수</td></tr><tr><td>정의</td><td>주어진 <code>&lt;date&gt;</code>의 ISO8601 주 기반 요일을 정수로 반환합니다.</td></tr><tr><td>예</td><td><pre>ISOWEEKDAY(#1986-03-25#) = 2</pre></td></tr><tr><td>참고</td><td>또한 <code><a href="#ISOWEEK" class="xref">ISOWEEK</a></code>, <code><a href="#ISOQUARTER" class="xref">ISOQUARTER</a></code>, <code><a href="#ISOYEAR" class="xref">ISOYEAR</a></code> 및 해당 ISO 이외의 날짜도 참조하십시오.</td></tr></tbody></table>

### ISOYEAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ISOYEAR(date)</code></td></tr><tr><td>출력</td><td>정수</td></tr><tr><td>정의</td><td>주어진 날짜의 ISO8601 주 기반 연도를 정수로 반환합니다.</td></tr><tr><td>예</td><td><pre>ISOYEAR(#1986-03-25#) = 1,986</pre></td></tr><tr><td>참고</td><td><code><a href="#ISOWEEK" class="xref">ISOWEEK</a></code>, <code><a href="#ISOWEEKDAY" class="xref">ISOWEEKDAY</a></code>, <code><a href="#ISOQUARTER" class="xref">ISOQUARTER</a></code> 및 해당 ISO 이외의 날짜도 참조하십시오.</td></tr></tbody></table>

### ISUSERNAME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ISUSERNAME("username")</code></td></tr><tr><td>출력</td><td>부울</td></tr><tr><td>정의</td><td>현재 사용자의 사용자 이름이 지정된 <code>&lt;username&gt;</code>과 일치하면 <code>TRUE</code>를 반환하고, 일치하지 않으면 <code>FALSE</code>를 반환합니다.</td></tr><tr><td>예</td><td><pre>ISUSERNAME("hmyrer")</pre></td></tr><tr><td>참고</td><td><p><code>&lt;"username"&gt;</code> 인수는 필드 값이 아닌 리터럴 문자열이어야 합니다.</p><p>이 함수는 다음을 확인합니다.</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 및 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>: 로그인한 사용자의 사용자 이름</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: 사용자의 로컬 또는 네트워크 사용자 이름</li></ul></td></tr></tbody></table>

[맨 위로 이동](#top)

## J

[맨 위로 이동](#top)

## K

[맨 위로 이동](#top)

## L

### LAST

`LAST()`

자세한 내용은 [테이블 계산 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_tablecalculation.htm)를 참조하십시오.

### LEFT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>	LEFT(string, number)</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td>문자열의 가장 왼쪽에서 <code>&lt;number&gt;</code>개 문자를 반환합니다.</td></tr><tr><td>예</td><td><pre>LEFT("Matador", 4) = "Mata"</pre></td></tr><tr><td>참고</td><td>또한 <a href="#MID" class="xref">MID</a> 및 <a href="#RIGHT" class="xref">RIGHT</a>을 참조하십시오.</td></tr></tbody></table>

### LEN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>LEN(string)</code></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td><code>&lt;string&gt;</code>의 길이를 반환합니다.</td></tr><tr><td>예</td><td><pre>LEN("Matador") = 7</pre></td></tr><tr><td>참고</td><td>공간 함수 <code><a href="#LENGTH" class="xref">LENGTH</a></code>와 혼동하지 마십시오.</td></tr></tbody></table>

### LENGTH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>LENGTH(geometry, 'units')</code></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td><code>&lt;geometry&gt;</code>에 있는 LineString의 최단 경로 길이를 지정된 <code>&lt;units&gt;</code>를 사용하여 반환합니다.</td></tr><tr><td>예</td><td><pre>LENGTH([Spatial], 'metres')</pre></td></tr><tr><td>참고</td><td><p>다른 요소는 허용되지만 기하학 인수에 LineString이 없으면 결과는 <code>&lt;NaN&gt;</code>입니다.</p><p>문자열 함수 <code><a href="#LEN" class="xref">LEN</a></code>과 혼동하지 마십시오.</p></td></tr></tbody></table>

### LN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>LN(number)</code></td></tr><tr><td>출력</td><td><p>숫자</p><p>인수가 0보다 작거나 같은 경우 출력은 <code>Null</code>입니다.</p></td></tr><tr><td>정의</td><td><code>&lt;number&gt;</code>의 자연 로그를 반환합니다.</td></tr><tr><td>예</td><td><pre>LN(50) = 3.912023005</pre></td></tr><tr><td>참고</td><td>또한 <code><a href="#EXP" class="xref">EXP</a></code> 및 <code><a href="#LOG" class="xref">LOG</a></code>를 참조하십시오.</td></tr></tbody></table>

### LOG

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>LOG(number, [base])</code><p>선택적 기본 인수가 없으면 밑수 10이 사용됩니다.</p></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td>주어진 <code>&lt;base&gt;</code>에 대한 <code>&lt;number&gt;</code>의 로그를 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">LOG(16,4) = 2</pre></td></tr><tr><td>참고</td><td><code><a href="#POWER" class="xref">POWER</a></code> <code><a href="#LN" class="xref">LN</a></code>도 참조하십시오.</td></tr></tbody></table>

### LOG2

`LOG2(number)`

Google BigQuery에 연결된 경우에만 지원됩니다. 자세한 내용은 [추가 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_additional.htm)를 참조하십시오.

### LOOKUP

`LOOKUP(expression, [offest])`

자세한 내용은 [테이블 계산 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_tablecalculation.htm)를 참조하십시오.

### LOWER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>LOWER(string)</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td>제공된 <code>&lt;string&gt;</code>을 모두 소문자로 반환합니다.</td></tr><tr><td>예</td><td><pre>LOWER("ProductVersion") = "productversion"</pre></td></tr><tr><td>참고</td><td>또한 <a href="#UPPER" class="xref">UPPER</a> 및 <a href="#PROPER" class="xref">PROPER</a>을 참조하십시오.</td></tr></tbody></table>

### LTRIM

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>	LTRIM(string)</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td>모든 선행 공백을 제거하여 제공된 <code>&lt;string&gt;</code>을 반환합니다.</td></tr><tr><td>예</td><td><pre>LTRIM(" Matador ") = "Matador "</pre></td></tr><tr><td>참고</td><td><a href="#RTRIM" class="xref">RTRIM</a>도 참조하십시오.</td></tr></tbody></table>

### LTRIM\_THIS

`LTRIM_THIS(string, string)`

Google BigQuery에 연결된 경우에만 지원됩니다. 자세한 내용은 [추가 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_additional.htm)를 참조하십시오.

[맨 위로 이동](#top)

## M

### MAKEDATE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>MAKEDATE(year, month, day)</code></td></tr><tr><td>출력</td><td>날짜</td></tr><tr><td>정의</td><td>지정된 <code>&lt;year&gt;</code>, <code>&lt;month&gt;</code> 및 <code>&lt;day&gt;</code>로 구성된 날짜 값을 반환합니다.</td></tr><tr><td>예</td><td><pre>MAKEDATE(1986,3,25) = #1986-03-25#</pre></td></tr><tr><td>참고</td><td><p class="note"><b>참고:</b> 값을 잘못 입력하면 4월 31일이 없다는 오류를 반환하는 대신 <code>MAKEDATE(2020,4,31) = May 1, 2020</code>처럼 날짜가 조정됩니다.</p><p>Tableau 데이터 추출에 사용할 수 있습니다. 다른 데이터 원본에서는 사용 가능한지 확인해야 합니다.</p><p><code>MAKEDATE</code>에는 날짜 부분에 대한 숫자 입력이 필요합니다. 데이터가 날짜를 나타내는 문자열이면 <code><a href="#DATE" class="xref">DATE</a></code> 함수를 사용해 보십시오. <code>DATE</code>는 다양한 표준 날짜 형식을 자동으로 인식합니다. <code>DATE</code>가 입력을 인식하지 못하면 <code><a href="#DATEPARSE" class="xref">DATEPARSE</a></code>를 사용해 보십시오.</p></td></tr></tbody></table>

### MAKEDATETIME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>MAKEDATETIME(date, time)</code></td></tr><tr><td>출력</td><td>날짜/시간</td></tr><tr><td>정의</td><td><code>&lt;date&gt;</code> 및 <code>&lt;time&gt;</code>을 결합하는 날짜/시간을 반환합니다. 날짜는 날짜, 날짜/시간 또는 문자열 유형일 수 있습니다. 시간은 날짜/시간이어야 합니다.</td></tr><tr><td>예</td><td><pre>MAKEDATETIME("1899-12-30", #07:59:00#) = #12/30/1899 7:59:00 AM#</pre><pre>MAKEDATETIME([Date], [Time]) = #1/1/2001 6:00:00 AM#</pre></td></tr><tr><td>참고</td><td><p>이 함수는 MySQL 호환 연결에만 사용할 수 있습니다(Tableau에서는 MySQL 및 Amazon Aurora).</p><p><code><a href="#MAKETIME" class="xref">MAKETIME</a></code>은 Tableau 데이터 추출 및 일부 다른 데이터 원본에 사용할 수 있는 유사한 함수입니다.</p></td></tr></tbody></table>

### MAKELINE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>MAKELINE(SpatialPoint1, SpatialPoint2)</code></td></tr><tr><td>출력</td><td>기하 도형(라인)</td></tr><tr><td>정의</td><td>두 점 사이에 라인 마크를 생성합니다.</td></tr><tr><td>예</td><td><pre>MAKELINE(MAKEPOINT(47.59, -122.32), MAKEPOINT(48.5, -123.1))</pre></td></tr><tr><td>참고</td><td>기점-종점 맵을 구축하는 데 유용합니다.</td></tr></tbody></table>

### MAKEPOINT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>MAKEPOINT(latitude, longitude, [SRID])</code></td></tr><tr><td>출력</td><td>기하 도형(점)</td></tr><tr><td>정의</td><td><p><code>&lt;latitude&gt;</code> 및 <code>&lt;longitude&gt;</code> 열의 데이터를 공간 개체로 변환합니다.</p><p>선택적 <code>&lt;SRID&gt;</code> 인수가 추가되면 입력은 다른 투영된 지리적 좌표가 될 수 있습니다.</p></td></tr><tr><td>예</td><td><pre>MAKEPOINT(48.5, -123.1)</pre><pre>MAKEPOINT([AirportLatitude], [AirportLongitude])</pre><pre>MAKEPOINT([Xcoord],[Ycoord], 3493)</pre></td></tr><tr><td>참고</td><td><p><code>MAKEPOINT</code>는 자동으로 생성된 위도 및 경도 필드를 사용할 수 없습니다. 데이터 원본에는 기본적으로 좌표가 포함되어 있어야 합니다.</p><p>SRID는 <a href="https://epsg.io/" target="_blank">ESPG 기준계 코드</a>를 사용하여 좌표계를 지정하는 공간 기준 식별자입니다. SRID를 지정하지 않으면 WGS84가 사용되고 매개 변수는 도 단위의 위도/경도로 처리됩니다.</p><p><code>MAKEPOINT</code>를 사용하면 공간 조인을 사용하여 공간 파일과 조인할 수 있도록 데이터 원본을 공간적으로 사용할 수 있습니다. 자세한 내용은 <a href="https://help.tableau.com/current/pro/desktop/ko-kr/maps_spatial_join.htm" target="_blank">Tableau에서 공간 파일 조인</a>을 참조하십시오.</p></td></tr></tbody></table>

### MAKETIME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>MAKETIME(hour, minute, second)</code></td></tr><tr><td>출력</td><td>날짜/시간</td></tr><tr><td>정의</td><td>지정된 <code>&lt;hour&gt;</code>, <code>&lt;minute&gt;</code> 및 <code>&lt;second&gt;</code>로 구성된 날짜 값을 반환합니다.</td></tr><tr><td>예</td><td><pre>MAKETIME(14, 52, 40) = #1/1/1899 14:52:40#</pre></td></tr><tr><td>참고</td><td><p>Tableau는 시간 데이터 유형을 지원하지 않고 날짜/시간만 지원하므로 출력은 날짜/시간입니다. 필드의 날짜 부분은 1/1/1899입니다.</p><p><code><a href="#MAKEDATETIME" class="xref">MAKEDATETIME</a></code>과 유사한 함수, MYSQL 호환 연결에서만 사용할 수 있습니다.</p></td></tr></tbody></table>

### MAX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>MAX(expression)</code> 또는 <code>MAX(expr1, expr2)</code></td></tr><tr><td>출력</td><td>인수와 동일한 데이터 유형이거나, 인수의 일부가 null인 경우 <code>NULL&nbsp;</code>값이 출력됩니다.</td></tr><tr><td>정의</td><td><p>두 인수의 최대값을 반환합니다(두 인수가 동일한 데이터 유형이어야 함).</p><p><code>MAX</code> 함수를 단일 필드에 집계로 적용할 수도 있습니다.</p></td></tr><tr><td>예</td><td><pre>MAX(4,7) = 7<br>MAX(#3/25/1986#, #2/20/2021#) = #2/20/2021# <br>MAX([Name]) = "Zander"</pre></td></tr><tr><td>참고</td><td><p><b>문자열의 경우</b></p><p><code>MAX</code>는 일반적으로 사전순으로 마지막에 오는 값입니다.</p><p class="note">데이터베이스 데이터 원본의 경우 <code>MAX</code> 문자열 값은 데이터베이스가 해당 열에 정의한 정렬 순서에서 가장 높은 값을 찾습니다.</p><p><b>날짜의 경우</b></p><p>날짜의 경우 <code>MAX</code>는 가장 최근 날짜입니다. <code>MAX</code>가 집계인 경우 결과에 날짜 계층 구조가 없습니다. <code>MAX</code>가 비교인 경우 결과에 날짜 계층 구조가 유지됩니다.</p><p><b>집계 형식</b></p><p><code>MAX(expression)</code>는 집계 함수이며 단일 집계 결과를 반환합니다. 이는 비주얼리제이션에서 <code>AGG(expression)</code>와 같이 표시됩니다.</p><p><b>비교 형식</b></p><p><code>MAX(expr1, expr2)</code>는 두 값을 비교하여 행 수준 값을 반환합니다.</p><p><code><a href="#MIN" class="xref">MIN</a></code>도 참조하십시오.</p></td></tr></tbody></table>

### MEDIAN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>MEDIAN(expression)</code></td></tr><tr><td>정의</td><td>모든 레코드에 대한 식의 중앙값을 반환합니다. Null 값은 무시됩니다.</td></tr><tr><td>참고</td><td><code>MEDIAN</code>는 숫자 필드에서만 사용할 수 있습니다.</td></tr><tr><td>데이터베이스 제한 사항</td><td><p><code>MEDIAN</code>은 데이터 원본이 Access, Amazon Redshift, Cloudera Hadoop, HP Vertica, IBM DB2, IBM PDA (Netezza), Microsoft SQL Server, MySQL, SAP HANA, Teradata인 경우 사용할 수 <b>없습니다</b>.</p><p>다른 데이터 원본의 경우 데이터를 추출 파일로 추출하여 이 함수를 사용할 수 있습니다. <a href="https://help.tableau.com/current/pro/desktop/ko-kr/extracting_data.htm" target="_blank">데이터 추출</a>을 참조하십시오.</p></td></tr></tbody></table>

### MID

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>(MID(string, start, [length])</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td><p>지정된 <code>&lt;start&gt;</code> 위치에서 시작하는 문자열을 반환합니다. 문자열에서 첫 번째 문자가 위치 1입니다.</p><p>선택적 숫자 인수 <code>&lt;length&gt;</code>를 추가하면 반환된 문자열에 문자 수만 포함됩니다.</p></td></tr><tr><td>예</td><td><pre>MID("Calculation", 2) = "alculation"</pre><pre>MID("Calculation", 2, 5) ="alcul"</pre></td></tr><tr><td>참고</td><td><a href="https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_additional.htm" target="_blank">추가 함수 설명서</a>에서 지원되는 RegEx도 참조하십시오.</td></tr></tbody></table>

### MIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>MIN(expression)</code> 또는 <code>MIN(expr1, expr2)</code></td></tr><tr><td>출력</td><td>인수와 동일한 데이터 유형이거나, 인수의 일부가 null인 경우 <code>NULL&nbsp;</code>값이 출력됩니다.</td></tr><tr><td>정의</td><td><p>두 인수의 최소값을 반환합니다(두 인수가 동일한 데이터 유형이어야 함).</p><p><code>MIN </code>함수를 단일 필드에 집계로 적용할 수도 있습니다.</p></td></tr><tr><td>예</td><td><pre>MIN(4,7) = 4<br>MIN(#3/25/1986#, #2/20/2021#) = #3/25/1986#<br>MIN([Name]) = "Abebi"</pre></td></tr><tr><td>참고</td><td><p><b>문자열의 경우</b></p><p><code>MIN</code>은 일반적으로 사전순으로 맨 처음 나타나는 값입니다.</p><p class="note">데이터베이스 데이터 원본의 경우 <code>MIN</code> 문자열 값은 데이터베이스가 해당 열에 정의한 정렬 순서에서 가장 낮은 값을 찾습니다.</p><p><b>날짜의 경우</b></p><p>날짜의 경우 <code>MIN</code>은 가장 이른 날짜입니다. <code>MIN</code>가 집계인 경우 결과에 날짜 계층 구조가 없습니다. <code>MIN</code>가 비교인 경우 결과에 날짜 계층 구조가 유지됩니다.</p><p><b>집계 형식</b></p><p><code>MIN(expression)</code>는 집계 함수이며 단일 집계 결과를 반환합니다. 이는 비주얼리제이션에서 <code>AGG(expression)</code>와 같이 표시됩니다.</p><p><b>비교 형식</b></p><p><code>MIN(expr1, expr2)</code>는 두 값을 비교하여 행 수준 값을 반환합니다.</p><p><code><a href="#MAX" class="xref">MAX</a></code>도 참조하십시오.</p></td></tr></tbody></table>

### 모델 확장 프로그램

자세한 내용은 [테이블 계산 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_tablecalculation.htm)를 참조하십시오.

- MODEL\_EXTENSION\_BOOL
- MODEL\_EXTENSION\_INT
- MODEL\_EXTENSION\_REAL
- MODEL\_EXTENSION\_STR

### MODEL\_PERCENTILE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>MODEL_PERCENTILE(
							<br>model_specification (optional),
							<br>target_expression,
						<br>predictor_expression(s))</code></td></tr><tr><td>정의</td><td>대상 식 및 기타 예측자에 의해 정의된 대로 예상 값이 관찰된 마크보다 작거나 같을 확률(0과 1 사이)을 반환합니다. 이것은 누적 분포 함수(CDF)라고도 하는 사후 예측 분포 함수입니다.</td></tr><tr><td>예</td><td><pre>MODEL_PERCENTILE( SUM([Sales]),COUNT([Orders]))</pre></td></tr></tbody></table>

### MODEL\_QUANTILE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>MODEL_QUANTILE(
							<br>model_specification (optional), 
							<br>quantile, 
							<br>target_expression,
						<br>predictor_expression(s))</code></td></tr><tr><td>정의</td><td>지정된 사분위수에서 대상 식 및 기타 예측자에 의해 정의되는 확률 범위 내에서 대상 숫자 값을 반환합니다. 이것은 사후 예측 사분위수입니다.</td></tr><tr><td>예</td><td><pre>MODEL_QUANTILE(0.5, SUM([Sales]), COUNT([Orders]))</pre></td></tr></tbody></table>

### MONTH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>MONTH(date)</code></td></tr><tr><td>출력</td><td>정수</td></tr><tr><td>정의</td><td>주어진 <code>&lt;date&gt;</code>의 월을 정수로 반환합니다.</td></tr><tr><td>예</td><td><pre>MONTH(#1986-03-25#) = 3</pre></td></tr><tr><td>참고</td><td><code><a href="#DAY" class="xref">DAY</a></code>, <code><a href="#WEEK" class="xref">WEEK</a></code>, <code><a href="#QUARTER" class="xref">분기</a></code>, <code><a href="#YEAR" class="xref">YEAR</a></code> 및 해당 ISO 날짜도 참조하십시오.</td></tr></tbody></table>

[맨 위로 이동](#top)

## N

### NOT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>NOT&nbsp;&lt;expression&gt;</code></td></tr><tr><td>출력</td><td>부울(true 또는 false)</td></tr><tr><td>정의</td><td>식에 대한 논리 부정을 수행합니다.</td></tr><tr><td>예</td><td><pre>IF <b>NOT</b> [Season] = "Summer" <br>THEN 'Don't wear sandals' <br>ELSE&nbsp;'Wear sandals'&nbsp;<br><b>END</b></pre><p><i>"Season이 Summer와 같지 않으면 </i>Don't wear sandals<i>를 반환합니다. 그렇지 않은 경우</i> Wear sandals<i>를 반환합니다."</i></p></td></tr><tr><td>참고</td><td><p>경우에 따라 <a href="#IF" class="xref">IF</a> 및 <a href="#IIF" class="xref">IIF</a>와 함께 사용됩니다. 또한 <a href="#top" class="xref">이 참조의 Tableau 함수는 사전순으로 구성되어 있습니다. 문자를 클릭하면 목록의 해당 위치로 이동됩니다. Ctrl+F(Mac의 경우 Command-F)를 사용하여 검색 상자를 열어 특정 함수를 검색할 수도 있습니다.</a> 및 <a href="#OR" class="xref">OR</a>을 참조하십시오.</p></td></tr></tbody></table>

### NOW

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>NOW()</code></td></tr><tr><td>출력</td><td>날짜/시간</td></tr><tr><td>정의</td><td>현재 로컬 시스템 날짜 및 시간을 반환합니다.</td></tr><tr><td>예</td><td><pre>NOW() = 1986-03-25 1:08:21 PM</pre></td></tr><tr><td>참고</td><td><p><code>NOW</code>는 인수를 사용하지 않습니다.</p><p>날짜/시간 대신 날짜를 반환하는 유사한 계산인 <code><a href="#TODAY" class="xref">TODAY</a></code>도 참조하십시오.</p><p>데이터 원본이 라이브 연결인 경우 시스템 날짜 및 시간이 다른 시간대에 있을 수 있습니다. 이 문제를 해결하는 방법에 대한 자세한 내용은 <a href="https://kb.tableau.com/articles/issue/now-function-returns-utc-time?lang=ko-kr">기술 자료</a>를 참조하십시오.</p></td></tr></tbody></table>

[맨 위로 이동](#top)

## O

### OR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>&lt;expr1&gt; OR &lt;expr2&gt;</code></td></tr><tr><td>출력</td><td>부울(true 또는 false)</td></tr><tr><td>정의</td><td>두 식에 대한 논리합을 수행합니다.</td></tr><tr><td>예</td><td><pre>IF [Season] = "Spring"&nbsp;<b>OR</b>&nbsp;[Season] = "Fall" <br>THEN&nbsp;"Sneakers" <br>END</pre><p><i>"(Season = Spring) 또는 (Season = Fall)이 참인 경우 Sneakers를 반환합니다."</i></p></td></tr><tr><td>참고</td><td><p>경우에 따라 <a href="#IF" class="xref">IF</a> 및 <a href="#IIF" class="xref">IIF</a>와 함께 사용됩니다. 또한 <a href="#top" class="xref">이 참조의 Tableau 함수는 사전순으로 구성되어 있습니다. 문자를 클릭하면 목록의 해당 위치로 이동됩니다. Ctrl+F(Mac의 경우 Command-F)를 사용하여 검색 상자를 열어 특정 함수를 검색할 수도 있습니다.</a> 및 <a href="#NOT" class="xref">NOT</a>을 참조하십시오.</p><p>식이 하나라도 <code>TRUE</code>이면 결과는 <code>TRUE</code>입니다. 두 식이 모두 <code>FALSE</code>이면 결과는 <code>FALSE</code>입니다. 두 식이 모두 <code>NULL</code>이면 결과는 <code>NULL</code>입니다.</p><p><code>OR</code> 비교의 결과가 워크시트에 표시되는 계산을 만드는 경우 Tableau에 <code>TRUE</code> 및 <code>FALSE</code>가 표시됩니다. 이 설정을 변경하려면 서식 대화 상자의 형식 영역을 사용합니다.</p><p class="note"><b>참고</b>:&nbsp;<code>OR</code> 연산자는 <em>단락 평가</em>를 사용합니다. 즉, 첫 번째 식이 <code>TRUE</code>로 평가되면 두 번째 식은 평가되지 않습니다. 이 기능은 첫 번째 식이 <code>TRUE</code>이고 두 번째 식에서 오류가 발생하는 경우에 유용할 수 있습니다. 이 경우 두 번째 식은 평가되지 않기 때문입니다.</p></td></tr></tbody></table>

### OUTLINE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>OUTLINE(&lt;spatial polygon&gt;)</code></td></tr><tr><td>출력</td><td>기하 도형</td></tr><tr><td>정의</td><td>다각형 기하 도형을 LineString으로 변환합니다.</td></tr><tr><td>참고</td><td><p>채우기와 다르게 스타일을 지정할 수 있는 윤곽선에 대해 별도의 레이어를 만드는 데 유용합니다.</p><p>다중 다각형 내의 다각형을 지원합니다.</p></td></tr></tbody></table>

[맨 위로 이동](#top)

## P

### PARSE\_URL

`PARSE_URL(string, url_part)`

Cloudera Impala에 연결된 경우에만 지원됩니다. 자세한 내용은 [추가 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_additional.htm)를 참조하십시오.

### PARSE\_URL\_QUERY

`PARSE_URL_QUERY(string, key)`

Cloudera Impala에 연결된 경우에만 지원됩니다. 자세한 내용은 [추가 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_additional.htm)를 참조하십시오.

### PERCENTILE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>PERCENTILE(expression, number)</code></td></tr><tr><td>정의</td><td>지정된 <code>&lt;expression&gt;</code>에서 지정한 <code>&lt;number&gt;</code>에 해당하는 백분위수 값을 반환합니다. <code>&lt;number&gt;</code>는 0과 1을 포함하여 0에서 1 사이의 상수여야 합니다.</td></tr><tr><td>예</td><td><pre>PERCENTILE([Score], 0.9)</pre></td></tr><tr><td>데이터베이스 제한 사항</td><td><p>이 함수는 레거시가 아닌 Microsoft Excel 및 텍스트 파일 연결, 추출 및 추출 전용 데이터 원본 유형(예: Google Analytics, OData 또는 Salesforce), Sybase IQ 15.1 이상 데이터 원본, Oracle 10 이상 데이터 원본, Cloudera Hive 및 Hortonworks Hadoop Hive 데이터 원본, EXASolution 4.2 이상 데이터 원본 등의 데이터 원본에 사용할 수 있습니다.</p><p>다른 데이터 원본의 경우 데이터를 추출 파일로 추출하여 이 함수를 사용할 수 있습니다. <a href="https://help.tableau.com/current/pro/desktop/ko-kr/extracting_data.htm" target="_blank">데이터 추출</a>을 참조하십시오.</p></td></tr></tbody></table>

### PI

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>PI()</code></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td>숫자 상수 pi 3.14159...를 반환합니다.</td></tr><tr><td>예</td><td><pre>PI()&nbsp;= 3.14159</pre></td></tr><tr><td>참고</td><td>입력이 라디언 단위인 삼각 함수에 유용합니다.</td></tr></tbody></table>

### POWER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>POWER(number, power)</code></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td><code>&lt;number&gt;</code>를 지정한 지수의 <code>&lt;power&gt;</code>로 반환합니다.</td></tr><tr><td>예</td><td><pre>POWER(5,3) = 125<br>POWER([Temperature], 2)</pre></td></tr><tr><td>참고</td><td><code>5^3 = POWER(5,3) = 125</code>와 같이 ^ 기호를 사용할 수도 있습니다.<p>또한 <code><a href="#EXP" class="xref">EXP</a></code>, <code><a href="#LOG" class="xref">LOG</a></code> 및 <code><a href="#SQUARE" class="xref">SQUARE</a></code>를 참조하십시오.</p></td></tr></tbody></table>

### PREVIOUS\_VALUE

`PREVIOUS_VALUE(expression)`

자세한 내용은 [테이블 계산 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_tablecalculation.htm)를 참조하십시오.

### PROPER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>PROPER(string)</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td><p>각 단어의 첫 글자를 대문자로 표시하고 나머지 글자를 소문자로 표시하도록 제공된 <code>&lt;string&gt;</code>을 반환합니다.</p></td></tr><tr><td>예</td><td><pre>PROPER("PRODUCT name") = "Product Name"</pre><pre>PROPER("darcy-mae") = "Darcy-Mae"</pre></td></tr><tr><td>참고</td><td><p>문장 부호와 같은 영숫자 외 문자와 공백은 구분 기호로 처리됩니다.</p><p>또한 <a href="#LOWER" class="xref">LOWER</a> 및 <a href="#UPPER" class="xref">UPPER</a>을 참조하십시오.</p></td></tr></tbody></table>

[맨 위로 이동](#top)

## Q

### 분기

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>QUARTER(date)</code></td></tr><tr><td>출력</td><td>정수</td></tr><tr><td>정의</td><td>주어진 <code>&lt;date&gt;</code>의 분기를 정수로 반환합니다.</td></tr><tr><td>예</td><td><pre>QUARTER(#1986-03-25#) = 1</pre></td></tr><tr><td>참고</td><td><code><a href="#DAY" class="xref">DAY</a></code>, <code><a href="#WEEK" class="xref">WEEK</a></code>, <code><a href="#MONTH" class="xref">MONTH</a></code>, <code><a href="#YEAR" class="xref">YEAR</a></code> 및 해당 ISO 날짜도 참조하십시오.</td></tr></tbody></table>

[맨 위로 이동](#top)

## R

### RADIANS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>RADIANS(number)</code></td></tr><tr><td>출력</td><td>숫자(라디언 단위의 각도)</td></tr><tr><td>정의</td><td>주어진 <code>&lt;number&gt;</code>를 각도에서 라디언 단위로 변환합니다.</td></tr><tr><td>예</td><td><pre>RADIANS(180) = 3.14159</pre></td></tr><tr><td>참고</td><td>역함수 <code><a href="#DEGREES" class="xref">DEGREES</a></code>는 라디언 단위의 각도를 도 단위의 각도로 반환합니다.</td></tr></tbody></table>

### RANK 테이블 계산 함수

자세한 내용은 [테이블 계산 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_tablecalculation.htm)를 참조하십시오.

- `RANK(expression, ['asc' | 'desc'])`
- `RANK_DENSE(expression, ['asc' | 'desc'])`
- `RANK_MODIFIED(expression, ['asc' | 'desc'])`
- `RANK_PERCENTILE(expression, ['asc' | 'desc'])`
- `RANK_UNIQUE(expression, ['asc' | 'desc'])`

### RAWSQL 함수

자세한 내용은 [통과 함수(RAWSQL)](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_passthrough.htm)를 참조하십시오.

- `RAWSQL_BOOL("sql_expr", [arg1], … [argN])`
- `RAWSQL_DATE("sql_expr", [arg1], … [argN])`
- `RAWSQL_DATETIME("sql_expr", [arg1], … [argN])`
- `RAWSQL_INT("sql_expr", [arg1], … [argN])`
- `RAWSQL_REAL("sql_expr", [arg1], … [argN])`
- `RAWSQL_SPATIAL`
- `RAWSQL_STR("sql_expr", [arg1], … [argN])`
- `RAWSQLAGG_BOOL("sql_expr", [arg1], … [argN])`
- `RAWSQLAGG_DATE("sql_expr", [arg1], … [argN])`
- `RAWSQLAGG_DATETIME("sql_expr", [arg1], … [argN])`
- `RAWSQLAGG_INT("sql_expr", [arg1], … [argN])`
- `RAWSQLAGG_REAL("sql_expr", [arg1], … [argN])`
- `RAWSQLAGG_STR("sql_expr", [arg1], … [argN])`

### REGEXP 함수

자세한 내용은 [추가 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_additional.htm)를 참조하십시오.

- `REGEXP_EXTRACT(string, pattern)`
- `REGEXP_EXTRACT_NTH(string, pattern, index)`
- `REGEXP_EXTRACT_NTH(string, pattern, index)`
- `REGEXP_MATCH(string, pattern)`
- `REGEXP_REPLACE(string, pattern, replacement)`

### REPLACE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>REPLACE(string, substring, replacement</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td><code>&lt;string&gt;</code>에서 <code>&lt;substring&gt;</code>을 검색하여 <code>&lt;replacement&gt;</code>로 바꿉니다. <code>&lt;substring&gt;</code>이 없으면 문자열이 변경되지 않습니다.</td></tr><tr><td>예</td><td><pre>REPLACE("Version 3.8", "3.8", "4x") = "Version 4x"</pre></td></tr><tr><td>참고</td><td><a href="https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_additional.htm" target="_blank">추가 함수 설명서</a>에서 <code>REGEXP_REPLACE</code>도 참조하십시오.</td></tr></tbody></table>

### RIGHT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>RIGHT(string, number)</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td>문자열의 가장 오른쪽에서 <code>&lt;number&gt;</code>개 문자를 반환합니다.</td></tr><tr><td>예</td><td><pre>RIGHT("Calculation", 4) = "tion"</pre></td></tr><tr><td>참고</td><td>또한 <a href="#LEFT" class="xref">LEFT</a> 및 <a href="#MID" class="xref">MID</a>을 참조하십시오.</td></tr></tbody></table>

### ROUND

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ROUND(number, [decimals])</code></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td><p><code>&lt;number&gt;</code>를 지정한 자릿수로 반올림/반내림합니다.</p><p>선택적 <code>decimals</code> 인수는 최종 결과에 포함할 소수 자릿수를 지정합니다. <code>decimals</code>가 생략되면 숫자가 가장 근접한 정수로 반올림/반내림됩니다.</p></td></tr><tr><td>예</td><td><pre>ROUND(1/3, 2) = 0.33</pre></td></tr><tr><td>참고</td><td><p>SQL Server 등의 일부 데이터베이스에서는 음수 길이를 지정할 수 있습니다. 여기서 -1은 십의 자리로 반올림하고, -2는 백의 자리로 반올림하는 식입니다. 모든 데이터베이스에 적용되는 것은 아닙니다. 예를 들어 Excel 또는 Access에는 적용되지 않습니다.</p><blockquote><p>[!TIP]</p><p><b>팁</b>: ROUND를 사용하는 경우 숫자의 기초 부동 소수점 표현으로 인한 문제가 발생할 수 있습니다. 예를 들어 9.405가 9.40으로 반올림됩니다. 따라서 반올림을 사용하는 대신 원하는 소수점 자릿수로 <a href="https://help.tableau.com/current/pro/desktop/ko-kr/formatting_specific_numbers.htm">숫자 서식을 지정</a>하는 것이 좋을 수 있습니다. 9.405를 소수점 두 자리로 지정하면 예상한 9.41이 반환됩니다.</p></blockquote><p>또한 <code><a href="#CEILING" class="xref">CEILING</a></code> 및 <code><a href="#FLOOR" class="xref">FLOOR</a></code>를 참조하십시오.</p></td></tr></tbody></table>

### RTRIM

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>RTRIM(string)</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td>모든 후행 공백을 제거하여 제공된 <code>&lt;string&gt;</code>을 반환합니다.</td></tr><tr><td>예</td><td><pre>RTRIM(" Calculation ") = " Calculation"</pre></td></tr><tr><td>참고</td><td>또한 <a href="#LTRIM" class="xref">LTRIM</a> 및 <a href="#TRIM" class="xref">TRIM</a>을 참조하십시오.</td></tr></tbody></table>

### RTRIM\_THIS

`RTRIM_THIS(string, string)`

Google BigQuery에 연결된 경우에만 지원됩니다. 자세한 내용은 [추가 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_additional.htm)를 참조하십시오.

### RUNNING 테이블 계산 함수

자세한 내용은 [테이블 계산 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_tablecalculation.htm)를 참조하십시오.

- `RUNNING_AVG(expression)`
- `RUNNING_COUNT(expression)`
- `RUNNING_MAX(expression)`
- `RUNNING_MIN(expression)`
- `RUNNING_SUM(expression)`

[맨 위로 이동](#top)

## S

### SCRIPT 분석 확장 프로그램

자세한 내용은 [테이블 계산 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_tablecalculation.htm)를 참조하십시오.

- `SCRIPT_BOOL`
- `SCRIPT_INT`
- `SCRIPT_REAL`
- `SCRIPT_STR`

### SHAPETYPE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>SHAPETYPE(&lt;geometry&gt;)</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td>Empty, Point, MultiPoint, LineString, MultiLinestring, Polygon, MultiPolygon, Mixed, unsupported 등 공간 기하 도형의 구조를 설명하는 문자열을 반환합니다.</td></tr><tr><td>예</td><td><pre>SHAPETYPE(MAKEPOINT(48.5, -123.1)) = "Point"</pre></td></tr></tbody></table>

### SIGN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>SIGN(number)</code></td></tr><tr><td>출력</td><td>-1, 0 또는 1</td></tr><tr><td>정의</td><td><code>&lt;number&gt;</code>의 부호를 반환합니다. 가능한 반환 값은 숫자가 음수이면 -1이고, 숫자가 0이면 0이고, 숫자가 양수이면 1입니다.</td></tr><tr><td>예</td><td><pre>SIGN(AVG(Profit)) = -1</pre></td></tr><tr><td>참고</td><td><code><a href="#ABS" class="xref">ABS</a></code>도 참조하십시오.</td></tr></tbody></table>

### SIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>SIN(number)</code></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td>각도의 사인을 라디언 단위로 반환합니다.</td></tr><tr><td>예</td><td><pre>SIN(0) = 1.0<br>SIN(PI( )/4) = 0.707106781186548</pre></td></tr><tr><td>참고</td><td><p>역함수 <code><a href="#ASIN" class="xref">ASIN</a></code>는 사인을 인수로 사용하고 각도를 라디언으로 반환합니다.</p><p><code><a href="#PI" class="xref">PI</a></code>도 참조하십시오. 각도를 도에서 라디언으로 변환하려면 <code><a href="#RADIANS" class="xref">RADIANS</a></code>를 사용하십시오.</p></td></tr></tbody></table>

### SIZE

`SIZE()`

자세한 내용은 [테이블 계산 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_tablecalculation.htm)를 참조하십시오.

### SPACE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>SPACE(number)</code></td></tr><tr><td>출력</td><td>문자열(특히 공백)</td></tr><tr><td>정의</td><td>지정된 숫자만큼 반복된 공백으로 구성된 문자열을 반환합니다.</td></tr><tr><td>예</td><td><pre>SPACE(2) = "  "</pre></td></tr></tbody></table>

### SPLIT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>SPLIT(string, delimiter, token number)</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td><code>&lt;delimiter&gt;</code> 문자를 사용하여 문자열을 <code>&lt;tokens&gt;</code> 시퀀스로 분할하는 방식으로 <code>&lt;string&gt;</code>에서 부분 문자열을 반환합니다.</td></tr><tr><td>예</td><td><pre>SPLIT ("a-b-c-d", "-", 2) = "b"</pre><pre>SPLIT ("a|b|c|d", "|", -2) = "c"</pre></td></tr><tr><td>참고</td><td><p>문자열은 구분 기호와 토큰이 교대로 나타나는 형식으로 해석됩니다. 따라서 구분 문자가 '<code>-</code>'인 문자열 <code>abc-defgh-i-jkl</code>의 경우 토큰은 (1) <code>abc</code>, (2) <code>defgh</code>, (3) <code>i</code> 및 (4) <code>jlk</code>입니다.</p><p><code>SPLIT</code>는 토큰 번호에 해당하는 토큰을 반환합니다. 토큰 번호가 양수인 경우 토큰은 문자열의 왼쪽 끝에서부터 계산되고, 토큰 번호가 음수인 경우 토큰은 오른쪽에서부터 계산됩니다.</p><p><a href="https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_additional.htm" target="_blank">추가 함수 설명서</a>에서 지원되는 REGEX도 참조하십시오.</p></td></tr><tr><td>데이터베이스 제한 사항</td><td><p>분할 및 사용자 지정 분할 명령을 사용할 수 있는 데이터 원본 유형은 Tableau 데이터 추출, Microsoft Excel, 텍스트 파일, PDF 파일, Salesforce, OData, Microsoft Azure Market Place, Google 애널리틱스, Vertica, Oracle, MySQL, PostgreSQL, Teradata, Amazon Redshift, Aster Data, Google Big Query, Cloudera Hadoop Hive, Hortonworks Hive 및 Microsoft SQL Server입니다.</p><p>일부 데이터 원본은 문자열 분할에 제한이 있습니다. 이 항목 뒷부분의 SPLIT 함수 제한 사항을 참조하십시오.</p></td></tr></tbody></table>

### SQRT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>SQRT(number)</code></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td><code>&lt;number&gt;</code>의 제곱근을 반환합니다.</td></tr><tr><td>예</td><td><pre>SQRT(25) = 5</pre></td></tr><tr><td>참고</td><td><code><a href="#SQUARE" class="xref">SQUARE</a></code>도 참조하십시오.</td></tr></tbody></table>

### SQUARE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>SQUARE(number)</code></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td><code>&lt;number&gt;</code>의 제곱을 반환합니다.</td></tr><tr><td>예</td><td><pre>SQUARE(5) = 25</pre></td></tr><tr><td>참고</td><td>또한 <code><a href="#SQRT" class="xref">SQRT</a></code> 및 <code><a href="#POWER" class="xref">POWER</a></code>를 참조하십시오.</td></tr></tbody></table>

### STARTSWITH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>STARTSWITH(string, substring)</code></td></tr><tr><td>출력</td><td>부울</td></tr><tr><td>정의</td><td><code>string</code>이 <code>substring</code>으로 시작하면 true를 반환합니다. 선행 공백은 무시됩니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">STARTSWITH("Matador, "Ma") = TRUE</pre></td></tr><tr><td>참고</td><td><a href="https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_additional.htm" target="_blank">추가 함수 설명서</a>에서 <a href="#CONTAINS" class="xref">CONTAINS</a>와 지원되는 REGEX도 참조하십시오.</td></tr></tbody></table>

### STDEV

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>STDEV(expression)</code></td></tr><tr><td>정의</td><td>샘플 모집단을 기준으로 주어진 <code>&lt;expression&gt;</code>에 있는 모든 값의 통계적 표준 편차를 반환합니다.</td></tr></tbody></table>

### STDEVP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>STDEVP(expression)</code></td></tr><tr><td>정의</td><td>편향 모집단을 기준으로 주어진 <code>&lt;expression&gt;</code>에 있는 모든 값의 통계적 표준 편차를 반환합니다.</td></tr></tbody></table>

### STR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>STR(expression)</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td>인수를 문자열로 캐스팅합니다.</td></tr><tr><td>예</td><td><pre>STR([ID])</pre></td></tr></tbody></table>

### SUM

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>SUM(expression)</code></td></tr><tr><td>정의</td><td><code>&lt;expression&gt;</code>에서 모든 값의 합계를 반환합니다. Null 값은 무시됩니다.</td></tr><tr><td>참고</td><td><code>SUM</code>는 숫자 필드에서만 사용할 수 있습니다.</td></tr></tbody></table>

[맨 위로 이동](#top)

## T

### TAN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>TAN(number)</code><p><code>&lt;number&gt;</code> 인수는 라디언 단위의 각도입니다.</p></td></tr><tr><td>출력</td><td>숫자</td></tr><tr><td>정의</td><td>각도의 탄젠트를 반환합니다.</td></tr><tr><td>예</td><td><pre>TAN(PI ( )/4) = 1.0</pre></td></tr><tr><td>참고</td><td>또한 <code><a href="#ATAN" class="xref">ATAN</a></code>, <code><a href="#ATAN2" class="xref">ATAN2</a></code>,<code><a href="#COT" class="xref">COT</a></code> 및 <code><a href="#PI" class="xref">PI</a></code>를 참조하십시오. 각도를 도에서 라디언으로 변환하려면 <code><a href="#RADIANS" class="xref">RADIANS</a></code>를 사용하십시오.</td></tr></tbody></table>

### THEN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>IF &lt;test1&gt; <b>THEN</b> &lt;then1&gt; 
							<br>[ELSEIF &lt;test2&gt; <b>THEN</b> &lt;then2&gt;...]
							<br>[ELSE &lt;default&gt;] 
						<br>END</code></td></tr><tr><td>정의</td><td>특정 값이나 테스트가 true인 경우 반환할 결과를 정의하는 데 사용되는 <code>IF</code>, <code>ELSEIF</code> 또는 <code>CASE</code> 식의 필수 부분입니다.</td></tr><tr><td>예</td><td><pre>IF [Season] = "Summer"&nbsp;<b>THEN</b>&nbsp;'Sandals' <br>ELSEIF&nbsp;[Season] = "Winter"&nbsp;<b>THEN</b>&nbsp;'Boots' <br>ELSE&nbsp;'Sneakers'&nbsp;<br>END</pre><p><i>"Season = Summer이면 Sandals을 반환합니다. 그렇지 않으면 옆의 식을 봅니다. Season = Winter이면 Boots를 반환합니다. 두 식 중 어느 것도 참이 아니면 Sneakers를 반환합니다."</i></p><pre>CASE [Season] <br>WHEN 'Summer' <b>THEN</b> 'Sandals' <br>WHEN 'Winter' <b>THEN</b> 'Boots' <br>ELSE 'Sneakers' <br>END</pre><p><i>"Season 필드를 보십시오. 값이 Summer이면 Sandals를 반환합니다. 값이 Winter이면 Boots를 반환합니다. 계산의 옵션 중 Season 필드의 옵션과 일치하는 것이 없으면 Sneakers를 반환합니다."</i></p></td></tr><tr><td>참고</td><td><p><a href="#CASE" class="xref">CASE</a>, <a href="#WHEN" class="xref">WHEN</a>, <a href="#IF" class="xref">IF</a>, <a href="#ELSEIF" class="xref">ELSEIF</a>, <a href="#THEN" class="xref">THEN</a>, <a href="#ELSE" class="xref">ELSE</a> 및 <a href="#END" class="xref">END</a>와 함께 사용됩니다.</p></td></tr></tbody></table>

### TIMESTAMP\_TO\_USEC

`TIMESTAMP_TO_USEC(expression)`

Google BigQuery에 연결된 경우에만 지원됩니다. 자세한 내용은 [추가 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_additional.htm)를 참조하십시오.

### TLD

`TLD(string_url)`

Google BigQuery에 연결된 경우에만 지원됩니다. 자세한 내용은 [추가 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_additional.htm)를 참조하십시오.

### TODAY

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>TODAY()</code></td></tr><tr><td>출력</td><td>날짜</td></tr><tr><td>정의</td><td>현재 로컬 시스템 날짜를 반환합니다.</td></tr><tr><td>예</td><td><pre>TODAY() = 1986-03-25</pre></td></tr><tr><td>참고</td><td><p><code>TODAY</code>는 인수를 사용하지 않습니다.</p><p>날짜 대신 날짜/시간을 반환하는 유사한 계산인 <code><a href="#NOW" class="xref">NOW</a></code>도 참조하십시오.</p><p>데이터 원본이 라이브 연결인 경우 시스템 날짜가 다른 시간대에 있을 수 있습니다. 이 문제를 해결하는 방법에 대한 자세한 내용은 <a href="https://kb.tableau.com/articles/issue/now-function-returns-utc-time?lang=ko-kr">기술 자료</a>를 참조하십시오.</p></td></tr></tbody></table>

### TOTAL

`TOTAL(expression)`

자세한 내용은 [테이블 계산 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_tablecalculation.htm)를 참조하십시오.

### TRIM

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>TRIM(string)</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td>선행 공백과 후행 공백이 모두 제거된 <code>&lt;string&gt;</code>을 반환합니다.</td></tr><tr><td>예</td><td><pre>TRIM(" Calculation ") = "Calculation"</pre></td></tr><tr><td>참고</td><td>또한 <a href="#LTRIM" class="xref">LTRIM</a> 및 <a href="#RTRIM" class="xref">RTRIM</a>을 참조하십시오.</td></tr></tbody></table>

[맨 위로 이동](#top)

## U

### UPPER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>UPPER(string)</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td>제공된 <code>&lt;string&gt;</code>을 모두 대문자로 반환합니다.</td></tr><tr><td>예</td><td><pre>UPPER("Calculation") = "CALCULATION"</pre></td></tr><tr><td>참고</td><td>또한 <a href="#PROPER" class="xref">PROPER</a> 및 <a href="#LOWER" class="xref">LOWER</a>을 참조하십시오.</td></tr></tbody></table>

### USEC\_TO\_TIMESTAMP

`USEC_TO_TIMESTAMP(expression)`

Google BigQuery에 연결된 경우에만 지원됩니다. 자세한 내용은 [추가 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_additional.htm)를 참조하십시오.

### USERDOMAIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>USERDOMAIN(&nbsp;)</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td>현재 사용자의 도메인을 반환합니다.</td></tr><tr><td>참고</td><td><p>이 함수는 다음을 확인합니다.</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 및 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>: 로그인한 사용자의 사용자 도메인</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: 사용자가 도메인에 있는 경우 로컬 도메인</li></ul></td></tr></tbody></table>

### USERNAME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>USERNAME( )</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td>현재 사용자의 사용자 이름을 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">USERNAME( )</pre><p>로그인한 사용자의 사용자 이름(예: "hmyrer")을 반환합니다.</p><pre xml:space="preserve">[Manager] = USERNAME( )</pre><p>관리자 "hmyrer"가 로그인된 경우 이 예에서는 뷰의 관리자 필드에 "hmyrer"가 포함된 경우에만 TRUE를 반환합니다.</p></td></tr><tr><td>참고</td><td><p>이 함수는 다음을 확인합니다.</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 및 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>: 로그인한 사용자의 사용자 이름</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: 사용자의 로컬 또는 네트워크 사용자 이름</li></ul><p><b>사용자 필터</b></p><p><code>[Username field] = USERNAME( )</code> 등의 계산된 필드를 필터로 사용하면 서버에 로그인한 사람과 관련된 데이터만 표시하는 사용자 필터를 만들 수 있습니다.</p></td></tr></tbody></table>

### USER ATTRIBUTE JSON 웹 토큰 함수

- `USERATTRIBUTE('attribute_name')`
- `USERATTRIBUTEINCLUDES('attribute_name', 'expected_value')`

자세한 내용은 [사용자 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_user.htm)를 참조하십시오.

[맨 위로 이동](#top)

## V

### VAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>VAR(expression)</code></td></tr><tr><td>정의</td><td>샘플 모집단을 기준으로 주어진 식에 있는 모든 값의 통계적 분산을 반환합니다.</td></tr></tbody></table>

### VARP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>VARP(expression)</code></td></tr><tr><td>정의</td><td>전체 모집단을 기준으로 주어진 식에 있는 모든 값의 통계적 분산을 반환합니다.</td></tr></tbody></table>

[맨 위로 이동](#top)

## W

### WEEK

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>WEEK(date)</code></td></tr><tr><td>출력</td><td>정수</td></tr><tr><td>정의</td><td>주어진 <code>&lt;date&gt;</code>의 주를 정수로 반환합니다.</td></tr><tr><td>예</td><td><pre>WEEK(#1986-03-25#) = 13</pre></td></tr><tr><td>참고</td><td><code><a href="#DAY" class="xref">DAY</a></code>, <code><a href="#MONTH" class="xref">MONTH</a></code>, <code><a href="#QUARTER" class="xref">분기</a></code>, <code><a href="#YEAR" class="xref">YEAR</a></code> 및 해당 ISO 날짜도 참조하십시오.</td></tr></tbody></table>

### WHEN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>CASE &lt;expression&gt;<br><b>WHEN</b> &lt;value1&gt; THEN &lt;then1&gt;<br><b>WHEN</b> &lt;value2&gt; THEN &lt;then2&gt;<br>...<br>[ELSE &lt;default&gt;]<br>END</code></td></tr><tr><td>정의</td><td><code>CASE</code> 식의 필수 부분입니다. <code>&lt;expression&gt;</code>과 일치하는 첫 번째 <code>&lt;value&gt;</code>를 찾고 해당 <code>&lt;then&gt;</code>을 반환합니다.</td></tr><tr><td>예</td><td><pre>CASE [Season] <br><b>WHEN</b> 'Summer' THEN 'Sandals' <br><b>WHEN</b> 'Winter' THEN 'Boots' <br>ELSE 'Sneakers' <br>END</pre><p><i>"Season 필드를 보십시오. 값이 Summer이면 Sandals를 반환합니다. 값이 Winter이면 Boots를 반환합니다. 계산의 옵션 중 Season 필드의 옵션과 일치하는 것이 없으면 Sneakers를 반환합니다."</i></p></td></tr><tr><td>참고</td><td><p><a href="#CASE" class="xref">CASE</a>, <a href="#THEN" class="xref">THEN</a>, <a href="#ELSE" class="xref">ELSE</a> 및 <a href="#END" class="xref">END</a>와 함께 사용됩니다.</p><p><code>CASE</code>는 다음과 같은 <code>WHEN IN</code> 구성도 지원합니다.</p><pre xml:space="preserve">CASE &lt;expression&gt; <br><b>WHEN IN</b> &lt;set1&gt; THEN &lt;then1&gt; <br><b>WHEN IN</b> &lt;combinedfield&gt; THEN &lt;then2&gt; <br>... <br>ELSE &lt;default&gt; <br>END</pre><p><code>WHEN IN</code>에서 비교하는 값은 집합, 리터럴 값의 목록 또는 결합된 필드여야 합니다. <a href="#IN" class="xref">IN</a>도 참조하십시오.</p></td></tr></tbody></table>

### 창 테이블 계산

자세한 내용은 [테이블 계산 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_tablecalculation.htm)를 참조하십시오.

- `WINDOW_AVG(expression, [start, end])`
- `WINDOW_CORR(expression1, expression2, [start, end])`
- `WINDOW_COUNT(expression, [start, end])`
- `WINDOW_COVAR(expression1, expression2, [start, end])`
- `WINDOW_COVARP(expression1, expression2, [start, end])`
- `WINDOW_MAX(expression, [start, end])`
- `WINDOW_MEDIAN(expression, [start, end])`
- `WINDOW_MIN(expression, [start, end])`
- `WINDOW_PERCENTILE(expression, number, [start, end])`
- `WINDOW_STDEV(expression, [start, end])`
- `WINDOW_STDEVP(expression, [start, end])`
- `WINDOW_SUM(expression, [start, end])`
- `WINDOW_VAR(expression, [start, end])`
- `WINDOW_VARP(expression, [start, end])`

[맨 위로 이동](#top)

## X

### XPATH 함수

Hadoop Hive에 연결된 경우에만 지원됩니다. 자세한 내용은 [통과 함수(RAWSQL)](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_passthrough.htm)를 참조하십시오.

- `XPATH_BOOLEAN(XML string, XPath expression string)`
- `XPATH_DOUBLE(XML string, XPath expression string)`
- `XPATH_FLOAT(XML string, XPath expression string)`
- `XPATH_INT(XML string, XPath expression string)`
- `XPATH_LONG(XML string, XPath expression string)`
- `XPATH_SHORT(XML string, XPath expression string)`
- `XPATH_STRING(XML string, XPath expression string)`

[맨 위로 이동](#top)

## Y

### YEAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>YEAR(date)</code></td></tr><tr><td>출력</td><td>정수</td></tr><tr><td>정의</td><td>주어진 <code>&lt;date&gt;</code>의 년을 정수로 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">YEAR(#1986-03-25#) = 1,986</pre></td></tr><tr><td>참고</td><td><code><a href="#DAY" class="xref">DAY</a></code>, <code><a href="#WEEK" class="xref">WEEK</a></code>, <code><a href="#MONTH" class="xref">MONTH</a></code>, <code><a href="#QUARTER" class="xref">분기</a></code> 및 해당 ISO 날짜도 참조하십시오.</td></tr></tbody></table>

[맨 위로 이동](#top)

## Z

### ZN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ZN(expression)</code></td></tr><tr><td>출력</td><td><code>&lt;expression&gt;</code>의 데이터 유형에 따라 달라지거나 0입니다.</td></tr><tr><td>정의</td><td>null이 아니면 <code>&lt;expression&gt;</code>을 반환하고, 그렇지 않으면 0을 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">ZN([Test Grade])</pre><p><i>"test grade가 null이 아닌 경우 해당 값을 반환합니다. test grade가 null이면 0을 반환합니다."</i></p></td></tr><tr><td>참고</td><td><p><code>ZN</code>은 식이 null인 경우 계산에 지정되지 않고 항상 0이 되는 <a href="#IFNULL" class="xref">IFNULL</a>의 특수한 경우입니다.</p><p><code>ZN</code>은 추가 계산을 수행할 때 특히 유용하며 null은 전체 계산을 null로 렌더링합니다. 그러나 이러한 결과에서 null이 항상 0을 의미하는 것은 아니며 누락된 데이터를 나타낼 수 있으므로 해석할 때는 주의해야 합니다.</p><p><a href="#ISNULL" class="xref">ISNULL</a>도 참조하십시오.</p></td></tr></tbody></table>

[맨 위로 이동](#top)

## 참고 항목

[Tableau 함수(범주별)](https://help.tableau.com/current/public/desktop/ko-kr/functions_all_categories.htm)

[Tableau의 함수](https://help.tableau.com/current/public/desktop/ko-kr/functions.htm)