---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 10bed567886d646e966ce634f0aec6694d45aae134ca39a6527cdf7359f7e0b2
title: 데이터 원본 업그레이드
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/upgrading_connection.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/upgrading_connection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3bfada3a5dc11beb7a157024d9d9400a177f0a40dde1e7a164c05fd7a4d0414d
description: Upgrade Excel and text file data sources in Tableau Desktop.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터 원본 업그레이드

Tableau Desktop 8.2 이전 버전에서 Microsoft Excel 또는 텍스트 파일 데이터 원본을 사용하여 만든 통합 문서가 있거나 Excel 또는 텍스트 파일 레거시 연결을 사용하는 경우 통합 문서에서 데이터 원본을 업그레이드할 수 있습니다. Excel 및 텍스트 파일 데이터 원본을 업그레이드하여 Mac에서 1.) 데이터 해석의 정확성과 2.) 호환성을 높일 수 있습니다. 새로운 연결을 사용하도록 기존 통합 문서를 업그레이드하려는 경우 아래의 표를 검토하여 레거시 연결 유형과 기본 연결 유형 사이에서 데이터가 처리되고 표시되는 방식을 비교하십시오.

데이터가 의존하는 특정 Jet 드라이버 기능이 있는 경우 필요한 결과를 얻기 위해 레거시 연결을 사용해야 할 수도 있습니다. Tableau Desktop 8.2 이전 버전에서 Excel 및 텍스트 파일 데이터 원본을 사용하여 만든 통합 문서는 자동으로 레거시 연결을 사용합니다. Tableau Desktop에서 기존 연결을 사용하는 새 통합 문서를 만들려면 Excel 또는 텍스트 파일 데이터로 이동하고 **열기**에 있는 드롭다운 화살표를 클릭한 다음 **레거시 연결로 열기**를 선택합니다.

**참고:** Tableau 2020.2부터 레거시 Excel 및 텍스트 연결은 더 이상 지원되지 않습니다. 레거시 연결 사용을 위한 대체 방법은 Tableau 커뮤니티에서 [레거시 연결 대안(영문)](https://community.tableau.com/s/question/0D54T00000CWdGaSAL/legacy-connection-alternatives) 문서를 참조하십시오.

## 파일 형식 및 특성

다음 표에서는 Excel 및 텍스트 파일의 몇 가지 예와 레거시 및 기본 연결 유형 사용 시 Tableau에서 연결할 수 있는 테이블을 보여 줍니다.

### Excel

| 데이터 | 레거시 연결 | 기본 연결 |
| --- | --- | --- |
| .xlsb 파일 형식 | .xlsb 파일 형식의 Excel 데이터 연결을 허용합니다. | .xlsb 형식의 Excel 데이터 연결을 허용하지 않습니다. 대신 .xls 또는 .xlsx 파일 형식의 Excel 데이터 연결을 사용할 수 있습니다. |
| Excel의 명명된 기본 제공 범위 | 명명된 기본 제공 범위에 대한 연결을 허용합니다. | 명명된 기본 제공 범위는 숨겨집니다. |
| 숨겨진 시트 | 숨겨진 시트의 테이블에 대한 연결을 허용합니다. | 숨겨진 시트의 테이블을 숨깁니다. |
| 강하게 숨겨진 시트 | 강하게 숨겨진 시트의 테이블에 대한 연결을 허용합니다. | 강하게 숨겨진 시트의 테이블을 숨깁니다. |
| 차트를 포함하는 테이블 | Excel 차트를 포함하는 테이블에 대한 연결을 허용합니다. 하지만 테이블은 어떠한 값도 포함하지 않습니다. | Excel 차트를 포함하는 테이블을 숨깁니다. |
| 빈 테이블 | 빈 테이블에 대한 연결을 허용합니다. | 빈 테이블을 숨깁니다. |
| 테이블 머리글 | 테이블의 첫 번째 행을 머리글로 취급합니다. | 테이블의 첫 번째 행이 머리글인지 여부를 자동으로 감지합니다. |
| 테이블 너비 | 테이블 너비를 255개 열로 제한합니다. | 테이블 너비 제약 조건이 없습니다. |
| 빈 열 및 행 | 빈 열 및 행이 표시됩니다. | 빈 열 및 행은 값을 포함하지 않기 때문에 숨겨집니다. |

### 텍스트

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">데이터</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">레거시 연결</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">기본 연결</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">파일 이름 길이</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">파일 이름이 64자보다 긴 파일에 대한 연결을 허용하지 않습니다.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">파일 이름에 대한 길이 제약 조건이 없습니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">파일 이름에 있는 여러 개의 마침표</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">파일 이름에 여러 개의 마침표가 포함된 파일에 대한 연결을 허용하지 않습니다.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">파일 이름에 대한 마침표 제약 조건이 없습니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">파일의 열 수</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">첫 번째 행에 나타난 필드의 수를 사용하여 파일의 열 수를 결정합니다.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">전체 파일을 검사하고 행의 가장 일반적인 필드 수를 사용하여 파일의 열 수를 결정합니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">머리글 행</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>파일의 첫 번째 행이 머리글인지 여부를 자동으로 감지하지 않습니다.</p><p><b>참고:</b> 파일의 첫 번째 행이 머리글인지 수동으로 지정할 수 있습니다.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>파일의 첫 번째 행이 머리글인지 여부를 자동으로 감지합니다.</p><p><b>참고:</b> 감지 결과를 수동으로 재정의할 수 있습니다.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">빈 열</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">빈 열이 표시됩니다.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">빈 열은 값을 포함하지 않기 때문에 숨겨집니다.</td></tr></tbody></table>

## 문자 및 서식

다음 표에서는 레거시 및 기본 연결 유형 사용 시 Tableau에서 Excel 및 텍스트 파일 데이터를 표시할 수 있는 방법의 몇 가지 예제를 보여 줍니다.

### Excel

<table class="TableStyle-Basic-Border" style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">데이터</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">레거시 연결</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">기본 연결</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">필드 이름의 문자 수</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">필드 이름이 64자로 잘립니다.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">필드 이름의 문자 수에 대한 제약 조건이 없습니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">필드 이름의 특수 문자</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">필드 이름에서 특수 문자가 허용되지 않습니다. 예를 들어 따옴표와 마침표 같은 특수 문자가 숫자 기호로 변환됩니다. 대괄호는 둥근 괄호로 변환됩니다.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">필드 이름에서 특수 문자가 허용됩니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">필드 이름의 선행 및 후행 공백</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">필드 이름의 선행 및 후행 공백이 허용됩니다.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">필드 이름의 선행 및 후행 공백이 열 이름에서 자동으로 제거됩니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">중복되는 필드 이름</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>중복되는 필드 이름의 경우 필드 이름에 인덱스 숫자가 추가됩니다.</p><p>예를 들어 Test Scores1이 됩니다.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>중복되는 필드 이름의 경우 필드 이름에 공백 및 인덱스 숫자가 추가됩니다.</p><p>예를 들어 Test Scores 1이 됩니다.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Excel 셀 서식</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Excel에서 셀 서식 옵션을 사용하여 구성한 셀 서식을 지원합니다.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Excel에서 셀 서식 옵션을 사용하여 구성한 셀 서식을 지원하지 않습니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">통화 값의 정밀도</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">통화 값을 포함하는 필드가 최대 정밀도 4자리로 표시됩니다.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">통화 값의 전체 정밀도가 표시됩니다.</td></tr></tbody></table>

### 텍스트

<table class="TableStyle-Basic-Border" style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">데이터</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">레거시 연결</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">기본 연결</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">파일 이름의 특수 문자</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>파일 이름에서 특수 문자가 허용되지 않습니다.</p><p>예를 들어 마침표 같은 특수 문자가 숫자 기호로 변환됩니다.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">특수 문자가 허용됩니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">머리글 필드 이름의 문자</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">머리글 필드 이름에서 선행 공백을 자동으로 제거합니다.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">머리글 필드 이름에서 선행 및 후행 공백을 자동으로 제거합니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">필드 구분 기호</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>쉼표만 필드 구분 기호로 인식합니다.</p><p><b>참고:</b> 감지 결과를 수동으로 재정의할 수 있습니다.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>필드 구분 기호를 자동으로 감지합니다.</p><p><b>참고:</b> 감지 결과를 수동으로 재정의할 수 있습니다.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">따옴표로 묶인 텍스트</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">텍스트 값을 묶는 데 사용되는 따옴표가 그대로 표시됩니다.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">텍스트 값을 묶는 데 사용되는 따옴표가 자동으로 숨겨집니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ANSI 및 OEM 코드 페이지</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ANSI 및 OEM 코드 페이지가 지원됩니다.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ANSI 및 OEM 코드 페이지가 자동으로 플랫폼 간 호환 코드로 변환됩니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">BOM 코드 페이지</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">BOM 코드 페이지가 상황에 따라 다르게 지원됩니다.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">BOM 코드 페이지가 지원됩니다.</td></tr></tbody></table>

## 데이터 유형 감지

다음 표에서는 레거시 및 기본 연결 유형 사용 시 데이터 유형이 감지되는 방식과 특정 값이 Tableau에서 표시되는 방식의 몇 가지 예제를 보여 줍니다.

### Excel

<table class="TableStyle-Basic-Border" style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">데이터 유형 감지</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">레거시 연결</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">기본 연결</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">열</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>열의 데이터 유형이 첫 8개 행으로 결정됩니다.</p><p>&nbsp;</p><p><b>참고:</b> 테이블의 열 데이터 유형이 결정된 후에는 변경할 수 없습니다.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>열의 데이터 유형이 첫 10000개 행 중 95% 확률로 결정됩니다.</p><p>&nbsp;</p><p><b>참고:</b> 감지 결과를 수동으로 재정의할 수 있습니다.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">시간이 없는 날짜 값</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">날짜 값에 날짜/시간 데이터 유형이 할당됩니다.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">시간이 없는 날짜 값에 날짜 데이터 유형이 할당됩니다. 시간이 있는 날짜 값에 날짜/시간 데이터 유형이 할당됩니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">숫자 값</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">모든 숫자 값이 실수로 표시됩니다.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">소수점이 없는 숫자 값이 정수로 표시됩니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Null 값</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">열에 Null 셀이 포함된 경우 열의 데이터 유형이 자동으로 문자열 데이터 유형으로 지정됩니다.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Null 셀이 데이터 유형 감지에 영향을 미치지 않습니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">참조 오류 또는 빈 셀</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">열에 참조 오류가 있는 셀이나 빈 셀이 포함된 경우 전체 열이 문자열 데이터 유형으로 해석됩니다.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">참조 오류 또는 값이 없는 셀이 데이터 유형 감지에 영향을 미치지 않습니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">데이터 유형 감지 재정의</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">테이블의 열 데이터 유형이 결정된 후에는 변경할 수 없습니다.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">자동 감지된 열의 데이터 유형을 변경할 수 있습니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">시간 값 정밀도</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">시간 값의 가장 작은 측정값이 정수 초입니다.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">시간 값의 가장 작은 측정값이 소수 자릿수 초입니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">DecimalSymbol 및 CurrencyDecimalSymbol schema.ini 값</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">DecimalSymbol 및 CurrencyDecimalSymbol schema.ini 값이 모두 인식됩니다.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">DecimalSymbol 및 CurrencyDecimalSymbol scheam.ini 값이 인식됩니다. 하지만 두 값이 모두 사용된 경우 DecimalSymbol이 우선합니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">텍스트로 서식이 지정된 셀</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Excel의 셀 서식 옵션을 사용하여 셀의 서식이 텍스트로 지정된 경우 열의 데이터 유형이 문자열 데이터 유형으로 감지됩니다.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Excel에서 셀 서식 옵션을 사용하여 구성한 셀 서식을 지원하지 않습니다.</td></tr></tbody></table>

### 텍스트

| 데이터 유형 감지 | 레거시 연결 | 기본 연결(8.2 이상) |
| --- | --- | --- |
| 열 | 열의 데이터 유형이 첫 25개 행으로 결정됩니다. | 열의 데이터 유형이 첫 1024개 행으로 결정됩니다. |
| 부울(True/False) 값 | 부울 값에 문자열 데이터 유형이 할당됩니다. | 부울 값에 부울 데이터 유형이 할당됩니다. |
| Null이 되는 값 | 셀의 공백은 따옴표로 묶여 있는지 여부와 관계없이 Null 값으로 취급됩니다. Null 값이 있는 열이 문자열 데이터 유형으로 감지됩니다. | 한 행에 필드 구분 기호 두 개가 있는 경우 Null 값으로 취급됩니다. Null 값은 데이터 유형 감지 중에 무시됩니다. |

## 데이터 원본 연결 속성

다음 표에서는 레거시 및 기본 연결 유형 사용 시 Tableau의 데이터 원본 연결 속성의 차이점에 대한 몇 가지 예제를 보여 줍니다.

| 속성 | 레거시 연결 | 기본 연결 |
| --- | --- | --- |
| 사용자 지정 SQL | 사용자 지정 SQL이 허용됩니다. | 사용자 지정 SQL의 사용을 허용하지 않습니다. |
| 조인 유형 | 왼쪽 조인, 오른쪽 조인 및 내부 조인 유형을 허용합니다. | 왼쪽, 오른쪽, 내부 및 완전 외부 조인 유형을 허용합니다. |
| 조인 연산자 | 같음(=), 보다 큼(>), 보다 크거나 같음(>=), 보다 작음(<), 보다 작거나 같음(<=) 및 같지 않음(<>) 조인 연산자를 허용합니다. | 같음(=) 조인 연산자를 허용합니다. |