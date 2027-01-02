---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 776e992a1801699c331466f6888e69bae60031d99bc36f4a5a3726d1a044abde
title: 텍스트 파일
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_text.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_text.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4078f470373afecc5ee71b2c14030a2c53b970aaa03d50aa4237010123dd8149
description: Connect Tableau to delimited text file data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 텍스트 파일

이 문서에서는 Tableau를 텍스트 파일 데이터에 연결하고 데이터 원본을 설정하는 방법에 대해 설명합니다. Tableau는 구분 기호로 분리된 텍스트 파일(\*.txt, \*.csv, \*.tab, \*.tsv)에 연결합니다.

## 연결한 후 데이터 원본 설정

1. Tableau를 연 후 연결에서 텍스트 파일을 클릭합니다.
2. 연결하려는 파일을 선택하고 열기를 클릭합니다.
    
    **참고:** Tableau 2020.2부터 레거시 Excel 및 텍스트 연결은 더 이상 지원되지 않습니다. 레거시 연결 사용을 위한 대체 방법은 Tableau 커뮤니티에서 [레거시 연결 대안(영문)](https://community.tableau.com/s/question/0D54T00000CWdGaSAL/legacy-connection-alternatives) 문서를 참조하십시오.
3. 데이터 원본 페이지에서 다음을 수행합니다.
    
    1. (선택 사항) 페이지 상단에서 기본 데이터 원본 이름을 선택한 다음 Tableau에서 사용할 고유한 데이터 원본 이름을 입력합니다. 예를 들어 데이터 원본을 사용하는 다른 사용자가 어떤 데이터 원본에 연결해야 하는지를 쉽게 알 수 있는 데이터 원본 명명 규칙을 사용하십시오.기본 이름은 파일 이름을 기준으로 자동 생성됩니다.
    2. 시트 탭을 클릭하여 분석을 시작합니다.
        
        사용자 지정 SQL을 사용하여 전체 데이터 원본이 아니라 특정 쿼리에 연결할 수 있습니다. 자세한 내용은 [사용자 지정 SQL 쿼리에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/customsql.htm)을 참조하십시오.
        
        참고: 텍스트 파일의 경우 레거시 연결을 사용하거나 Tableau Desktop 8.2 이전 버전에서 만든 통합 문서에서만 사용자 지정 SQL을 사용할 수 있습니다.

### 텍스트 파일 데이터 원본 예

다음은 테스트 파일 데이터 원본의 예입니다.

![시트 1이 선택되어 있고 워크시트로 이동 옵션이 표시된 텍스트 테이블입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/example_text1.png)

## 선택적 설정

뷰를 작성하기 전에 다음 옵션을 설정할 수 있습니다.

### 추가 데이터 가져오기

더 많은 테이블을 추가하거나 다른 데이터베이스의 데이터에 연결하여 데이터 원본에 추가 데이터를 가져옵니다.

- **현재 파일에서 다른 데이터 추가:** 왼쪽 패널에서 추가 테이블을 캔버스로 끌어 놓아 조인 또는 유니온을 사용하여 데이터를 통합합니다. 자세한 내용은 [데이터 조인](https://help.tableau.com/current/pro/desktop/ko-kr/joining_tables.htm) 또는 [데이터 유니온](https://help.tableau.com/current/pro/desktop/ko-kr/union.htm)을 참조하십시오.
- **다른 데이터베이스에서 더 많은 데이터 추가:** 왼쪽 패널에서 연결 옆에 있는 추가를 클릭합니다. 자세한 내용은 [데이터 조인](https://help.tableau.com/current/pro/desktop/ko-kr/joining_tables.htm)을 참조하십시오.
    
    필요한 커넥터가 왼쪽 패널의 목록에 없는 경우 데이터 > 새 데이터 원본을 선택하여 새 데이터 원본을 추가합니다. 자세한 내용은 [데이터 혼합](https://help.tableau.com/current/pro/desktop/ko-kr/multiple_connections.htm)을 참조하십시오.

### 데이터 해석기로 데이터 지우기

분석할 데이터 원본을 최적화할 수 있는 경우 데이터 해석기를 사용하라는 메시지가 표시됩니다. 데이터 해석기는 하위 테이블을 검색하며, 이 하위 테이블을 사용하여 분석의 후속 단계에서 문제를 일으킬 수 있는 고유한 서식을 제거할 수 있습니다. 자세한 내용은 [데이터 해석기를 사용하여 Excel, CSV, PDF 및 Google 스프레드시트의 데이터 정리](https://help.tableau.com/current/pro/desktop/ko-kr/data_interpreter.htm)를 참조하십시오.

### 텍스트 파일 옵션 설정

캔버스에서 테이블 드롭다운 화살표를 클릭하고 첫 번째 행에 열 이름을 포함할지 여부를 선택합니다. 이 옵션은 기본적으로 선택되어 있습니다. 또는 연결 시 Tableau에서 이름을 생성하도록 할 수 있습니다. 이러한 이름은 나중에 변경할 수 있습니다. 또는 텍스트 파일 속성을 선택하여 다음을 지정합니다.

- 열을 구분하는 데 사용되는 문자를 선택합니다. 문자 목록에서 선택하거나 기타를 선택하여 사용자 지정 문자를 입력합니다.
- 텍스트 파일에서 값을 묶는 텍스트 한정자를 선택합니다.
- 텍스트 파일 인코딩을 설명하는 문자 집합을 선택합니다. 사용 가능한 인코딩은 사용 중인 운영 체제에 따라 다릅니다. 예를 들어 Windows에서 ANSI는 Windows-1252로 나열되고 OEM은 437로 나열됩니다.
    
    **참고:** Tableau Desktop 8.2 이전에 만들었거나 레거시 연결을 사용하는 통합 문서에서 ANSI, OEM, UTF-8, UTF-16 또는 기타를 선택할 수 있습니다. 기타를 선택하는 경우 제공된 텍스트 필드에 문자 집합을 지정해야 합니다. 이 값은 연결을 시도할 때 확인됩니다.
- 파일을 구문 분석하는 데 사용할 로캘을 선택합니다. 이 옵션은 Tableau에 소수 자릿수 구분 기호를 사용할지, 아니면 1,000단위 구분 기호를 사용할지를 알립니다.

### 데이터 검토, 계산 피벗, 분할 및 만들기

데이터 원본에 있는 데이터의 첫 1,000개 행이 자동으로 데이터 격자의 캔버스 아래에 표시됩니다. 테이블을 추가하거나, 테이블을 제거하거나, 조인 조건을 변경하는 경우 데이터 격자가 변경 내용으로 업데이트됩니다. 또한 데이터 격자에서 다음을 수행할 수 있습니다.

- 데이터 유형 아이콘을 클릭하여 열의 데이터 유형이나 지리적 역할을 변경합니다.
- 열 드롭다운 화살표를 클릭하고 숨기기를 선택하여 필드를 숨깁니다.
- 필드명을 두 번 클릭하여 필드 이름을 바꿉니다.
- 열 드롭다운 화살표를 클릭하고 이름 재설정을 선택하여 필드 이름을 재설정합니다.
- 필드 정렬 드롭다운 목록에서 정렬 옵션을 선택하여 데이터 격자 및 메타데이터 격자 모두의 필드를 정렬합니다.
- 열 이름 옆에 있는 정렬 단추를 클릭하여 데이터 격자의 행을 정렬합니다.
- 필드를 피벗하여 크로스탭 형식의 데이터를 열 형식으로 변환합니다. 피벗은 레거시가 아닌 연결 유형에만 사용할 수 있습니다. 자세한 내용은 [데이터 피벗(열을 행으로)](https://help.tableau.com/current/pro/desktop/ko-kr/pivot.htm)을 참조하십시오.
- 문자열 필드 하나를 여러 개의 필드로 분할합니다. 피벗은 레거시가 아닌 연결 유형에만 사용할 수 있습니다. 자세한 내용은 [필드를 여러 필드로 분할](https://help.tableau.com/current/pro/desktop/ko-kr/split.htm)을 참조하십시오.
- Tableau 데이터 원본의 기존 필드에 기반하여 새 계산을 만듭니다. 열 드롭다운 화살표를 클릭하고 계산된 필드 만들기를 선택합니다.
- 값을 선택한 다음 Ctrl+C(Mac의 경우 Command-C)를 눌러 격자의 값을 복사합니다. 또는 메타데이터 격자의 값을 복사하려면 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 복사를 선택합니다.

### 데이터 원본 구조 검토 및 관리 작업 수행

메타데이터 영역을 사용하여 Tableau 데이터 원본 및 해당 필드의 일반적인 구조를 빠르게 검토할 수 있습니다. 특히 큰 데이터 원본으로 작업하는 경우 메타데이터 영역을 사용하여 한 번에 여러 필드를 숨기거나 필드 이름을 빠르게 변경 또는 재설정하는 등의 일상적인 데이터 관리 작업을 수행합니다.

### 라이브 연결 또는 추출 사용

데이터 원본 페이지 맨 위에서 라이브 또는 추출 모드를 선택합니다. 추출을 만들도록 선택한 경우 편집 링크가 표시됩니다. 편집을 클릭하여 추출에 포함할 데이터의 하위 집합을 정의하는 필터를 설정합니다. 자세한 내용은 [데이터 추출](https://help.tableau.com/current/pro/desktop/ko-kr/extracting_data.htm)을 참조하십시오.

### 데이터 원본 필터 추가

데이터 원본 페이지 맨 위에서 추가를 클릭하여 데이터 원본에 포함되어 사용될 데이터 즉, 데이터 원본에서 필드 표시 유형 및 사용을 제한하는 데이터를 제어하는 데이터 원본 필터를 추가합니다.

## 최상의 방법

### 단일 디렉터리에서 파일 모으기

다중 테이블 연결을 위한 모든 관련 텍스트 파일을 단일 디렉터리에 모아 해당 디렉터리에 다른 용도의 파일이 없게 하십시오. 그러면 사용자가 연결에 적합하지 않은 파일을 선택하는 실수를 하지 않게 됩니다.

### 텍스트 파일 열 너비 및 크기 고려 사항

텍스트 파일에 254자 너비를 초과하는 열이 포함된 경우 Tableau에서 Tableau Desktop 8.2 이전에 만들었거나 레거시 연결을 사용하는 통합 문서에 대해 이러한 필드를 사용할 수 없습니다. Tableau에서 연결하기 전에 열을 제거하거나 254자 이내로 수정하거나 텍스트 파일 데이터 원본을 업그레이드합니다.

큰 텍스트 파일을 데이터 원본으로 사용하면 쿼리에 오랜 시간이 걸리기 때문에 성능이 저하되는 경우가 많습니다.

## .ttde 및 .hhyper 파일 정보

컴퓨터의 디렉터리를 탐색할 때 .ttde 또는 .hhyper 파일에 주의해야 합니다. 데이터에 연결하는 Tableau 데이터 원본을 만드는 경우 Tableau가 .ttde 또는 .hhyper 파일을 만듭니다. 섀도 추출이라고도 알려진 이 파일을 사용하여 Tableau Desktop에서 데이터 원본 로드 속도를 향상시킬 수 있습니다. 섀도 추출은 표준 Tableau 추출과 유사하게 기초 데이터 및 기타 정보를 포함하지만 다른 형식으로 저장되며 데이터 복구에 사용할 수 없습니다.

**참고**: 2024.2 이후의 Tableau 버전에서는 .tde 파일이 더 이상 지원되지 않습니다. 이제 모든 추출은 .hyper 형식입니다.

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.