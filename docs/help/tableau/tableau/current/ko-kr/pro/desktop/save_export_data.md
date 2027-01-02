---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 69b17c10d86e8299d00cac45a84319af98cb5a9658292db93d8a3b551afabeeb
title: Tableau Desktop에서 데이터 내보내기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/save_export_data.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/save_export_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0511dbaa1b7820611dc988e0e11553314af64d1457526f7328e0a81de285556c
description: Export data from a Tableau Desktop data source or view to CSV, Access, or Excel.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Desktop에서 데이터 내보내기

Tableau 데이터 원본의 데이터를 내보낼 수 있습니다. 여기에는 원래 데이터의 일부 또는 전체 레코드가 포함됩니다.또는 뷰를 생성할 때 사용한 데이터 부분만 내보낼 수도 있습니다.

**참고:** Tableau Cloud 또는 Tableau Server를 사용하는 경우 [뷰 및 통합 문서 다운로드](https://help.tableau.com/current/pro/desktop/ko-kr/export.htm)와 [뷰의 PNG, PDF 또는 CSV에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/link_view.htm)이 대신 표시됩니다.

## 데이터 원본의 데이터 내보내기

하나 이상의 연결에 포함된 테이블을 조인하고 Tableau 데이터 원본에 일반적인 사용자 지정(예: 계산된 필드 생성, 피벗 필드, 그룹 만들기, 데이터 원본 또는 추출 필터 적용 등)을 수행한 후 새 형식으로 데이터를 공유하거나 재사용할 수 있습니다.아래에 나열된 방법 중 하나를 사용하여 이 작업을 수행할 수 있습니다.

- [.csv 파일로 데이터 내보내기](#data_csv)
- [데이터 추출](#data_extract)
- [데이터 원본 내보내기](#data_datasource)

**참고:** 내보내기에서 일부 테이블 계산 및 세부 수준 식이 제외될 수 있습니다.

### .csv 파일로 데이터 내보내기

.csv 형식은 가장 간단한 구조의 데이터 형식 중 하나이므로 광범위한 도구, 데이터베이스 및 프로그래밍 언어에서 지원됩니다.Tableau 데이터 원본의 데이터를 이 형식으로 내보내면 독립적인 데이터 집합이 만들어지고 편리하고 유연하게 다른 사용자와 공유할 수 있습니다.

Tableau에서는 데이터 원본 페이지와 뷰를 사용하는 기본적인 두 가지 방법으로 데이터 원본의 데이터를 .csv 파일로 내보낼 수 있습니다.

- **데이터 원본 페이지에서:** 데이터 원본 페이지에서 데이터 > CSV로 데이터 내보내기를 선택하여 데이터 원본의 모든 데이터를 .csv 파일로 내보냅니다.
- **뷰에서:** 시트 탭에서 필드를 열 또는 행 선반으로 끌고 데이터 패널에서 데이터 보기 아이콘을 클릭한 다음 모두 내보내기 단추를 클릭합니다.
    
    ![Tableau의 데이터 내보내기 기능입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/save_export_viewdata_exportall.png)

### 데이터 추출

데이터 원본의 모든 데이터 또는 일부 데이터를 내보내는 또 다른 방법은 추출(.hyper) 파일을 만드는 것입니다.추출은 독립적인 데이터 집합으로 작동하므로 Tableau에서 직접 연결할 수 있습니다.자세한 내용은 [데이터 추출](https://help.tableau.com/current/pro/desktop/ko-kr/extracting_data.htm)을 참조하십시오.

### 데이터 원본 내보내기

데이터에 연결한 후 데이터 원본을 Tableau 데이터 원본(.tds) 파일로 내보내고 저장합니다.데이터 원본을 저장하면 원격 데이터의 바로 가기가 만들어지므로 매번 특정 데이터 집합에 대한 새 연결을 만들지 않아도 됩니다.자세한 내용은 [데이터 원본 저장](https://help.tableau.com/current/pro/desktop/ko-kr/export_connection.htm)를 참조하십시오.

## 뷰에 사용된 데이터 내보내기

뷰를 만든 후 뷰를 생성하는 데 사용된 데이터만 내보낼 수 있습니다.

내보내는 필드는 시트 선반에 있는 필드입니다.그러나 외부 필터 기능을 하는 필드, 즉 필터 선반에만 표시되는 필드는 내보내기에 포함되지 않습니다.기본 뷰를 변경하지 않고 다른 필드를 내보내는 데이터에 포함하려면 해당 필드를 세부 수준 선반에 배치합니다.

뷰를 생성할 때 사용된 데이터를 내보내는 다양한 방법이 아래에 나열되어 있습니다.

- [뷰의 데이터를 Microsoft Access 또는 .csv로 내보내기](#view_access_csv)
- [뷰의 데이터 크로스탭을 Excel로 내보내기](#view_crosstab)
- [뷰의 데이터를 클립보드로 복사](#view_copy_clipboard)
- [뷰의 데이터 크로스탭을 클립보드로 복사](#view_copy_crosstab)

### 뷰의 데이터를 Microsoft Access 또는 .csv로 내보내기

뷰를 생성할 때 사용한 데이터를 Access 데이터베이스(Windows만 해당) 또는 .csv 파일(Mac만 해당)로 내보냅니다.

1. Tableau Desktop에서 워크시트 \> 내보내기 > 데이터를 선택합니다.
2. Access 데이터베이스 또는 .csv 파일의 위치를 선택하고 이름을 입력합니다.
3. 저장을 클릭합니다.
    
    Windows를 사용하는 경우 Access로 데이터 내보내기 대화 상자가 나타나고 새 Access 데이터베이스를 즉시 사용하고 작업 흐름 중단 없이 Access에서 작업을 계속할 수 있는 옵션이 표시됩니다.
    
    ![Access로 데이터를 내보내기 위한 필드가 있는 대화 상자입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/save_export7.png)

### 뷰의 데이터 크로스탭을 Excel로 내보내기

크로스탭 서식의 뷰를 생성할 때 사용한 데이터를 Excel로 직접 내보낼 수 있습니다.뷰를 크로스탭으로 내보내면 Excel 응용 프로그램이 자동으로 열리고 현재 뷰의 크로스탭 버전이 새 Excel 통합 문서에 붙여 넣어집니다.

이 옵션을 사용하면 데이터를 다른 응용 프로그램으로 직접 내보낼 수 있지만 데이터를 복사하는 동시에 서식을 지정하므로 내보내기 성능이 저하될 수 있습니다.내보내는 뷰에 많은 데이터가 포함되어 있으면 서식을 내보낼지 여부를 묻는 대화 상자가 표시됩니다.이 경우 내보내기에서 서식을 제외하도록 선택하면 내보내기 성능이 개선될 수 있습니다.

- Tableau Desktop에서 워크시트 > 내보내기 > 크로스탭을 Excel로를 선택합니다.  
    Mac을 사용하는 경우 이 옵션을 선택하면 파일을 저장할 수 있는 대화 상자가 열립니다.그런 다음 Excel에서 수동으로 파일을 열어야 합니다.
- Tableau Server 또는 Tableau Cloud에서 뷰 또는 대시보드를 열고 다운로드 > 크로스탭을 선택합니다.  
    통합 문서에서 데이터를 내보낼 시트를 선택합니다.

### 뷰의 데이터를 클립보드로 복사

뷰를 생성할 때 사용한 데이터를 복사하고 다른 응용 프로그램에 붙여 넣습니다.

1. 뷰를 만듭니다.
    
    ![고객 이름과 판매량을 나타낸 가로 막대 차트입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/save_export2.png)
2. 워크시트 > 복사 > 데이터를 선택합니다.
3. 다른 응용 프로그램(예: Word)을 열고 문서에 데이터를 붙여 넣습니다.
    
    이 예에서는 행, 열 및 색상 선반에 배치된 필드가 문서에 복사됩니다.그러나 Customer Segment 필드는 외부 필터이고 필터 선반에만 표시되기 때문에 복사되지 않습니다.
    
    ![고객 이름과 범주별 매출을 표시하는 테이블입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/save_export_copyclipboard.png)

### 뷰의 데이터 크로스탭을 클립보드로 복사

뷰의 크로스탭 버전을 복사하여 다른 응용 프로그램에 데이터를 붙여 넣거나 전송할 수 있습니다.Tableau의 초기 데이터 뷰가 크로스탭 형식이 아닌 경우에도 붙여 넣은 데이터는 항상 크로스탭으로 표시됩니다.

크로스탭 복사에는 다음과 같은 일부 제한 조건이 적용됩니다.

- 뷰의 모든 레코드를 복사해야 합니다.레코드 하위 집합을 복사할 수 없습니다.
- 이 옵션은 집계된 뷰에만 유효합니다.크로스탭은 집계된 데이터 뷰로 정의되기 때문에 집계 해제된 데이터 뷰에서는 사용할 수 없습니다.즉, 크로스탭 복사가 제대로 작동하려면 분석 메뉴의 측정값 집계 옵션이 선택되어 있어야 합니다.
- 뷰에 연속된 날짜 및 시간과 같은 연속형 차원이 포함되어 있으면 크로스탭을 복사할 수 없습니다.
- 뷰에 포함된 데이터에 따라 다른 제한 사항이 적용될 수도 있습니다.

일반 조건이 충족되면 크로스탭을 복사합니다.

1. 뷰를 만듭니다.
    
    ![고객 이름과 판매량을 나타낸 가로 막대 차트입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/save_export2.png)
2. 워크시트 > 복사 > 크로스탭을 선택합니다.
3. 다른 응용 프로그램(예: Excel)을 열고 크로스탭을 붙여 넣습니다.
    
    ![고객 이름과 구매 금액을 범주별로 표시하는 스프레드시트입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/save_copy_cross2.png)