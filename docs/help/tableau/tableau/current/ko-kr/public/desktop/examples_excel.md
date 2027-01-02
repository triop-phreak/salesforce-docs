---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1b367b58a412d84a2f8df71c5e571712888857a2230213e490902517affb059a
title: Excel
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/examples_excel.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/examples_excel.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8a6d37e1109937ee28eb0729d7308f221cc381f2eee3c237492c6a003acc5d02
description: Connect Tableau to Microsoft Excel file data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Excel

이 문서에서는 Tableau를 Microsoft Excel 파일 데이터에 연결하고 데이터 원본을 설정하는 방법에 대해 설명합니다. Excel 커넥터는 .xls 및 .xlsx 파일용입니다.

.csv 파일에 연결하려면 텍스트 파일 커넥터를 사용합니다.

## 연결한 후 데이터 원본 설정

1. Tableau를 연 후 연결에서 Microsoft Excel을 클릭합니다.
2. 연결하려는 Excel 통합 문서를 선택하고 열기를 클릭합니다.
3. 데이터 원본 페이지에서 다음을 수행합니다.
    
    1. (선택 사항) 페이지 상단에서 기본 데이터 원본 이름을 선택한 다음 Tableau에서 사용할 고유한 데이터 원본 이름을 입력합니다. 예를 들어 데이터 원본을 사용하는 다른 사용자가 어떤 데이터 원본에 연결해야 하는지를 쉽게 알 수 있는 데이터 원본 명명 규칙을 사용하십시오.
    2. Excel 파일에 테이블 하나가 포함되어 있는 경우 시트 탭을 클릭하여 분석을 시작합니다.
        
        사용자 지정 SQL을 사용하여 전체 데이터 원본이 아니라 특정 쿼리에 연결할 수 있습니다. 자세한 내용은 [사용자 지정 SQL 쿼리에 연결](https://help.tableau.com/current/public/desktop/ko-kr/customsql.htm)을 참조하십시오.
        
        또한 워크시트에 연결하는 것과 동일한 방식으로 명명된 범위 또는 Excel 표(Excel 목록이라고도 함)에 연결할 수 있습니다. 명명된 범위와 Excel 표는 모두 Tableau에서 테이블로 작동합니다. Tableau에서 명명된 범위 또는 Excel 테이블에 연결하면 데이터 원본 페이지의 시트 옆에 아이콘이 나타납니다.
        
        ![Orders(주문), Returns(반품), Users(사용자) 및 Highlights(하이라이트) 스프레드시트 목록입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/named_range.png)
    
    데이터 원본의 각 연결에 고유한 이름이 있으면 동시에 여러 Excel 통합 문서에 연결할 수 있습니다.
    
    **참고:** Tableau는 Excel에서 피벗 테이블을 지원하지 않습니다.

### Microsoft Excel 데이터 원본 예

다음은 Microsoft Excel 데이터 원본의 예입니다.

![Microsoft Excel 데이터 원본의 예입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/example_excel1_public.png)

## 추가 데이터 가져오기

더 많은 테이블을 추가하거나 다른 데이터베이스의 데이터에 연결하여 데이터 원본에 추가 데이터를 가져옵니다.

- **현재 파일에서 다른 데이터 추가:** 왼쪽 패널에서 추가 테이블을 캔버스로 끌어 놓습니다.
- **다른 데이터베이스에서 더 많은 데이터 추가:** 왼쪽 패널에서 연결 옆에 있는 추가를 클릭합니다. 이렇게 하면 다른 데이터베이스나 파일에 대한 연결을 설정할 수 있습니다.

Tableau에서 다중 테이블을 결합하는 기본 방법은 관계를 사용하는 것입니다. 자세한 내용은 [다중 테이블 데이터 분석을 위한 관계 사용](https://help.tableau.com/current/public/desktop/ko-kr/datasource_multitable_normalized.htm)을 참조하십시오. 테이블을 조인하거나 유니온할 수도 있습니다. 자세한 내용은 [데이터 원본 계획](https://help.tableau.com/current/public/desktop/ko-kr/datasource_plan.htm#Methods)을 참조하십시오.

## Excel 테이블 옵션 설정

Excel 테이블 옵션은 연결로 한정됩니다. 테이블 옵션을 변경하려면 캔버스에서 테이블의 드롭다운 화살표를 클릭한 다음 첫 번째 행의 필드 이름을 데이터에 포함할지 여부를 지정합니다. 이 경우 해당하는 이름이 Tableau에서 필드명이 됩니다. 필드명이 포함되어 있지 않으면 Tableau가 자동으로 필드명을 생성합니다. 나중에 필드명을 바꿀 수 있습니다.

## 데이터 해석기를 사용하여 데이터 지우기

분석할 데이터 원본을 최적화할 수 있는 경우 데이터 해석기를 사용하라는 메시지가 표시됩니다. 데이터 해석기는 하위 테이블을 검색하며, 이 하위 테이블을 사용하여 분석의 후속 단계에서 문제를 일으킬 수 있는 고유한 서식을 제거할 수 있습니다. 자세한 내용은 [데이터 해석기를 사용하여 Excel, CSV, PDF 및 Google 스프레드시트의 데이터 정리](https://help.tableau.com/current/public/desktop/ko-kr/data_interpreter.htm)를 참조하십시오.

## .ttde 및 .hhyper 파일 정보

컴퓨터의 디렉터리를 탐색할 때 .ttde 또는 .hhyper 파일에 주의해야 합니다. 데이터에 연결하는 Tableau 데이터 원본을 만드는 경우 Tableau가 .ttde 또는 .hhyper 파일을 만듭니다. 섀도 추출이라고도 알려진 이 파일을 사용하여 Tableau Desktop에서 데이터 원본 로드 속도를 향상시킬 수 있습니다. 섀도 추출은 표준 Tableau 추출과 유사하게 기초 데이터 및 기타 정보를 포함하지만 다른 형식으로 저장되며 데이터 복구에 사용할 수 없습니다.

**참고**: 2024.2 이후의 Tableau 버전에서는 .tde 파일이 더 이상 지원되지 않습니다. 이제 모든 추출은 .hyper 형식입니다.

## 값이 계산되는 방식의 변경 사항

뷰에서 데이터와 마크 사이에 대/소문자 구분 등의 차이가 나타날 수도 있습니다. 정렬 및 비교 목적으로 값의 대/소문자는 구분하지 않습니다. 그러나 값을 저장할 때는 대/소문자를 구분합니다. 데이터 원본 페이지에 표시되는 값을 보면 그 차이를 분명히 알 수 있습니다.

예를 들어 데이터에 'House', 'HOUSE' 및 'houSe' 값을 포함하는 열이 있다고 가정합니다.

조인을 수행할 때 데이터의 대/소문자 구분을 유지해야 한다면 데이터 원본 탭의 데이터 메뉴에서 대/소문자 유지(Excel) 옵션을 사용하도록 설정할 수 있습니다.

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/public/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/public/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.

## 이 섹션의 다른 문서