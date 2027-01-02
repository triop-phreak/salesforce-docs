---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4f65bf15437ba3ee33109ca62d2e1c24fe9d7ab2f497d12392d00f5dc57de4a0
title: 필드 유형 감지 및 명명 기능 개선 사항 이해
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/data_clean_adm.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/data_clean_adm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2c55f5260e7a8d40975e026cc864ea94d9fab8f15e5c8530bec4f55e13211c7c
description: Understand how Tableau detects field types and improves field names automatically.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 필드 유형 감지 및 명명 기능 개선 사항 이해

Tableau에서는 자주 사용하는 패턴의 모음을 사용하여 데이터를 자동으로 감지하고 작업하기 쉬운 형태로 변환합니다. 예를 들어 데이터 패널에서 필드로 작업하는 경우 Tableau가 데이터 원본의 데이터를 가져오고 해당 유형을 감지한 후 차원과 측정값으로 나눕니다.

> [!TIP]
> 
> **참고:** Tableau는 기초 데이터를 변경하지 않습니다.

또한 Tableau는 차원으로 처리해야 하는 필드를 감지하고 필드명을 정리하여 더욱 알아 보기 쉽게 만듭니다. 단, 이러한 향상된 기능은 데이터 원본의 열 머리글로 제공되는 필드명이 아래에 설명되어 있는 패턴이나 조건과 일치하는 경우에만 확인할 수 있습니다.

## 기초 데이터에 추가된 새 필드

기초 데이터에 새 필드를 추가한 다음 Tableau에서 데이터 원본을 새로 고치면 새로 추가된 필드는 원래 데이터베이스 이름을 유지합니다. Tableau에서 자동으로 이러한 필드의 이름을 바꾸려면 같은 데이터 원본에 대한 새 연결을 만들어야 합니다.

기초 데이터의 필드 유형과 필드명을 유지하려는 경우 이 문서의 맨 아래에서 [Tableau가 수행한 변경 실행 취소](#Revert) 섹션을 참조하십시오.

## 차원으로 간주되는 필드

특정 키워드를 포함하는 필드명은 해당 필드에 포함된 값이 숫자인 경우에도 차원으로 처리됩니다.

### 키워드 Code, Key 및 ID

다음 키워드를 포함하며 나열된 조건을 충족하는 필드 이름은 측정값이 아닌 차원으로 처리됩니다.

**조건:**

- 키워드 Code, ID 또는 Key를 포함합니다.
- 키워드는 필드 이름에서 글자가 아닌 문자로 다른 텍스트와 분리되어 있거나, 모든 대문자이거나, 대/소문자가 혼합된 필드 이름에서 첫 문자가 대문자입니다.
- 키워드가 필드명의 처음이나 끝에 있으며, 그 뒤나 앞에 글자가 아닌 문자가 있습니다. 중국어, 일본어 및 한국어에서는 키워드가 필드명 끝에 있어야 합니다.

| 언어 | 키워드 |
| --- | --- |
| 영어(영국 및 미국) | Code, Id, Key |
| 중국어(간체) | 代码, ID, 键 |
| 중국어(번체) | 代碼, ID, 金鑰 |
| 네덜란드어 | Code, ID, Sleutel |
| 프랑스어(캐나다 및 프랑스) | Code, ID, Clé |
| 독일어 | Code, ID, Schlüssel |
| 이탈리아어 | Codice, ID, Chiave |
| 일본어 | コード, ID, キー |
| 한국어 | 코드, ID, 키 |
| 포르투갈어 | Código, ID, Chave |
| 스페인어 | Código, ID, Clave |
| 스웨덴어 | Kod, ID, NPh eyckel |
| 태국어 | รหัส, ID, คีย์ |

### 키워드 Number, Num 및 Nbr

Number, Num 또는 Nbr로 끝나는 필드 이름은 측정값이 아니라 차원으로 간주됩니다. 예를 들어 "Record Number"는 차원으로 간주되지만 "Number of Records"는 차원이 아닌 것으로 간주됩니다. 또한 한국어 필드 이름은 4자 이하여야 합니다.

| 언어 | 키워드 |
| --- | --- |
| 영어(영국 및 미국) | Number, Num, Nbr |
| 중국어(간체) | 数字 |
| 중국어(번체) | 數字 |
| 네덜란드어 | Nummer, nr. |
| 프랑스어(캐나다 및 프랑스) | Nombre |
| 독일어 | Nr, Nummer |
| 이탈리아어 | Numero, N° |
| 일본어 | 数値 |
| 한국어 | 숫자 |
| 포르투갈어 | Número |
| 스페인어 | Número |
| 스웨덴어 | Nummer |
| 태국어 | ตัวเลข |

### 날짜 관련 키워드

날짜의 일부로 인식되는 키워드가 포함된 필드 이름은 차원으로 간주됩니다. 이러한 필드 이름은 날짜와 관련이 없는 추가 단어 하나만 한정적인 용도로 포함할 수 있습니다. 예를 들어 "Fiscal Year"는 차원으로 간주되지만 "Fiscal Year Information"은 차원으로 간주되지 않습니다. 또한 중국어 필드 이름은 4자 이하여야 하며 숫자를 포함할 수 없습니다. 일본어 및 한국어 필드 이름은 4자 이하여야 합니다.

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 50%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 50%;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">언어</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">키워드</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">영어(영국 및 미국)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Year, Yr, Day, Day of Week, Week, Wk, Month, Quarter, Qtr, FY</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">중국어(간체)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">年, 天, 周中某天, 周, 月, 季度, 会计年度</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">중국어(번체)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">年, 天, 週中某天, 週, 月, 季, 會計年度</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">네덜란드어</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Jaar, Jr, Dag, Dag Van De Week, Week, Wk, Maand, Kwartaal, Q,</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">프랑스어(캐나다 및 프랑스)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Année, Jour, Jour de la Semaine, Semaine, Mois, Trimestre, AF</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">독일어</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Jahr, Tag, Wochentag, Woche, Monat, Quartal, GJ</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">이탈리아어</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Anno, Giorno, Giorno della Settimana, Settimana, Sett, Mese, Trimestre, Trim, AF</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">일본어</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">年, 日, 曜日, 週, 月, 四半期, 年度</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">한국어</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">년, 일, 요일, 주, 월, 분기, 회계 연도</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">포르투갈어</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ano, Dia, Dia da Semana, Semana, Mês, Trimestre, AF</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">스페인어</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Año, Día, Día de la Semana, Semana, Mes, Trimestre, AF</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">스웨덴어</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">År, Dag, Veckodag, Vecka, Månad, Kvartal, Räkenskapsåret</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">태국어</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">ปี, วัน, วันของสัปดาห์, สัปดาห์, เดือน, ไตรมาส, FY</td></tr></tbody></table>

## 필드 이름 정리

특정 문자를 포함하거나 일정한 방식으로 대/소문자가 적용된 필드명은 이름이 바뀝니다. 대괄호를 포함하는 필드 값은 자동으로 괄호로 변환됩니다.

### 밑줄, 공백 또는 탭 문자가 포함된 필드명

필드 이름에서 맨 앞이나 맨 뒤에 있지 않은 밑줄(\_) 문자는 공백( ) 문자로 변환됩니다. 필드 이름의 캐리지 리턴 또는 라인 피드 문자는 제거됩니다. 하지만 맨 앞에 밑줄이 포함된 필드 이름은 그대로 유지됩니다. 또한 필드명의 맨 앞이나 맨 뒤에 있는 공백은 제거됩니다. 이 유형의 필드명 정리는 영어, 프랑스어, 독일어, 포르투갈어 및 스페인어에만 적용됩니다.

> **예제 1:** 필드 이름 "Country\_Name"은 "Country Name"으로 변환됩니다.  
> **예제 2:** 필드 이름 "\_Days\_On\_Market"는 "\_Days On Market"로 변환됩니다.

밑줄 문자 여러 개가 있는 연속으로 포함된 필드 이름은 그대로 유지됩니다. 예를 들어 "Country\_\_Name"은 "Country\_\_Name"으로 유지됩니다.

필드명에 여러 탭 문자가 포함된 경우 탭이 밑줄로 변환됩니다.

### 필드명 및 대/소문자

글자가 아닌 문자를 포함하며 모든 대문자를 사용하는 필드 이름은 글자가 아닌 문자 바로 다음에 있는 문자를 제외하고 모두 소문자로 변환됩니다.

또한 모두 소문자를 사용하는 필드 이름은 필드 이름의 첫 문자가 대문자가 되도록 변환됩니다.

이 유형의 필드명 정리는 영어, 프랑스어, 독일어, 포르투갈어 및 스페인어에만 적용됩니다.

> **예제 1:** 필드 이름 "PC1"은 "Pc1"로 변환되고, 필드 이름 "COUNTRY\_NAME"은 "Country Name"으로 변환됩니다. 하지만 "Budget COGS"는 "Budget COGS"로 유지됩니다.  
> **예제 2:** 필드 이름 "FDA"는 변경되지 않습니다. 하지만 필드 이름 "FDA\_Sales"는 "Fda Sales"로 변환됩니다.  
> **예제 3:** 필드 이름 "age"는 "Age"로 변환됩니다.

글자가 아닌 문자와 대/소문자가 혼합된 필드 이름의 대/소문자 경계에 공백 문자가 추가됩니다.

**예:** 필드 이름 "ThisCase"는 "This Case"로 변환됩니다.

## 2자 또는 3자인 필드 이름

여러 단어로 된 구인 필드 이름에 속하는 2자 또는 3자의 단어는 모음(a, e, i, o, or u)을 포함하지 않는 한 각 문자가 대문자가 됩니다.

> **예:** 필드 이름 "Unit Qty"는 "Unit QTY"로 변환되지만, 필드 이름 "Sales Amt"는 그대로 "Sales Amt"로 유지됩니다.

3자로 된 다양한 약어가 모두 대문자로 변환됩니다. 다음은 3자로 된 약어의 예입니다.

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 118px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">CIF</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">FDA</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">MPI</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">DMA</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">FOB</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">MSA</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">DOB</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">FTE</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">SKU</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">EIN</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">KPI</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">UPC</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ESP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">LOB</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">URL</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">USD</td></tr></tbody></table>

다음 필드명은 필드명의 처음에 오지 않는 한 모두 소문자로 변환됩니다.

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 118px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1st</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">as</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">down</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">of</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">th(숫자 다음에 오는 접미사)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2nd</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">at</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">for</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">on</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">than</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3rd</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">but</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">in</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">off</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">the</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">a</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">by</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">inclu.</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">or</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">to</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">an</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">de</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">into</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">over</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">vs</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">and</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">da</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">la</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">per</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">with</td></tr></tbody></table>

**참고:** 1자인 필드명의 대/소문자는 그대로 유지됩니다.

## Tableau가 수행한 변경 실행 취소

기초 데이터에 의해 지정된 필드 유형과 필드명을 유지하려는 경우 Tableau가 수행한 변경을 데이터 원본 레벨에서 수동으로 또는 응용 프로그램 레벨에서 자동으로 실행 취소할 수 있습니다.

**수동으로 변경을 실행 취소하려면**

1. 통합 문서를 열고 데이터 원본 페이지로 이동합니다.
2. 실행 취소할 변경 사항이 있는 필드의 드롭다운 화살표를 클릭하고 이름 재설정을 선택합니다.

**변경할 필드가 여러 개 있는 경우**

1. 통합 문서를 열고 데이터 원본 페이지로 이동합니다.
2. 선택적으로 메타데이터 그리드 단추를 클릭합니다.
3. **Ctrl** 키(Windows) 또는 **Command** 키(Mac)를 누른 채 클릭하여 실행 취소하려는 변경 사항이 있는 필드를 선택합니다.
4. 선택한 필드의 드롭다운 화살표를 클릭하고 **이름 재설정**을 선택합니다.

Tableau가 수행한 변경을 응용 프로그램 레벨에서 자동으로 실행 취소하려면 [Overriding Automatic Field Renaming](http://kb.tableau.com/articles/howto/overriding-automatic-field-renaming?lang=ko-kr)(자동 필드명 바꾸기 재정의) 문서의 절차를 따르십시오. 이 방법은 Tableau Desktop에서 액세스하는 모든 데이터 원본에 적용됩니다.