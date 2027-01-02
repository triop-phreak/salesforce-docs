---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ff86f69b2123b590d6080a504a6abf7960f10917233a1f444d3e25443272362d
title: 데이터 유형
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/datafields_typesandroles_datatypes.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/datafields_typesandroles_datatypes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: af6274ded705f387e712d7e93eb02840488616a8f4a1c1bbbd9ede100aa2d869
description: Understand and change field data types like integer, date, and string in Tableau.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터 유형

데이터 원본의 모든 필드에는 데이터 유형이 있습니다. 데이터 유형은 해당 필드에 저장된 정보의 종류를 반영합니다. 예를 들어 정수(410), 날짜(1/23/2025), 문자열("Belgium") 등이 있습니다. 필드의 데이터 유형은 **데이터** 패널에서 아래 표시된 아이콘 중 하나로 식별됩니다.

## Tableau의 데이터 유형 아이콘

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');border-left-style: solid;border-left-width: 1px;border-left-color: #000000;border-right-style: solid;border-right-width: 1px;border-right-color: #000000;border-top-style: solid;border-top-width: 1px;border-top-color: #000000;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: auto;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: auto;"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">아이콘</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">데이터 유형</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/symbol_text.png" style="text-align: center;" alt="텍스트 또는 문자열 값입니다."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">텍스트(문자열) 값</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/symbol_date.png" style="text-align: center;" alt="날짜 값 아이콘입니다."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">날짜 값</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/symbol_datetime.png" alt="날짜 및 시간 값입니다."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">날짜 및 시간 값</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/symbol_number.png" style="text-align: center;" alt="숫자 값입니다."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">숫자 값(정수 또는 실수)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/symbol_bool.png" style="text-align: center;" alt="true인 부울 아이콘입니다."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">부울 값(관계형에만 해당)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/geoicon.png" style="text-align: center;" alt="필드에 지리적 역할이 적용되었음을 나타내는 지구본 아이콘입니다."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">지리적 값(맵에 사용)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/symbol_imagerole.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">이미지 역할(이미지 링크 URL과 함께 사용됨)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/Schema_Viewer_Group_Cluster_Discrete_25x20.png" style="width: 25;height: 20;" alt="스키마 뷰어 그룹 클러스터 아이콘입니다."></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">클러스터 그룹(<a href="https://help.tableau.com/current/public/desktop/ko-kr/clustering.htm" target="_blank" class="xref">데이터에서 클러스터 찾기</a>에 사용)</td></tr></tbody></table>

**데이터 원본** 페이지 또는 **데이터** 패널에서 필드의 데이터 유형을 변경할 수 있습니다.

## 데이터 원본 페이지에서 필드의 데이터 유형 변경

Tableau가 필드의 데이터 유형을 잘못 해석하는 경우가 있습니다. 예를 들어 날짜를 포함하는 필드가 날짜 데이터 유형이 아니라 정수 데이터 유형으로 해석될 수도 있습니다.

**데이터 원본** 페이지에서 원래 데이터 원본에 속하는 필드(Tableau에서 생성된 계산된 필드 아님)의 데이터 유형을 변경할 수 있습니다.

1. 위 테이블에 표시된 것처럼 필드의 데이터 유형 아이콘을 클릭합니다.
2. 드롭다운 목록에서 새 데이터 유형을 선택합니다.
    
    ![문자열과 기본 옵션이 선택된 데이터 유형 드롭다운입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/datatype0.png)

**팁**: 추출을 만들기 전에 데이터 유형을 변경하십시오. 그렇지 않으면 데이터가 정확하지 않을 수 있습니다. 예를 들어 원래 데이터 원본의 부동 소수점 필드가 Tableau에서 정수로 해석되는 경우 해당 필드의 데이터 유형을 변경하기 전에 추출 항목을 만들면 Tableau의 결과 부동 소수점 필드에서 소수점 이하 숫자가 잘리게 됩니다.

데이터 원본 페이지에서 데이터 유형을 변경하는 것에 대한 자세한 내용은 [데이터 원본 페이지](https://help.tableau.com/current/public/desktop/ko-kr/environment_datasource_page.htm)를 참조하십시오.

## 데이터 패널에서 필드의 데이터 유형 변경

데이터 패널에서 필드의 데이터 유형을 변경하려면 필드명의 왼쪽에 있는 아이콘을 클릭한 후 드롭다운 목록에서 새 데이터 유형을 선택합니다.

![필드의 데이터 유형이 표시되고 문자열이 선택된 드롭다운 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/datatype2.png)

## 뷰에서 필드의 데이터 유형 변경

뷰에서 필드의 데이터 유형을 변경하려면 데이터 패널에서 필드를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 데이터 유형 변경을 선택한 다음 드롭다운 목록에서 적절한 데이터 유형을 선택합니다.

![데이터 유형 변경이 선택되고 문자열 및 기본 하위 옵션이 선택된 드롭다운 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/datatype1.png)

**참고:** 때로는 데이터베이스의 데이터가 Tableau에서 모델링할 수 있는 것보다 더 정확합니다. 이러한 값을 뷰에 추가하면 상태 표시줄 오른쪽에 정밀도 경고가 표시됩니다. 자세한 내용은 [상태 표시줄 정보](https://help.tableau.com/current/public/desktop/ko-kr/environment_workspace.htm#StatusBar)를 참조하십시오.

## 파일의 혼합된 데이터 유형

Microsoft Excel, Microsoft Access 또는 CSV(쉼표로 구분된 값) 파일의 열에는 대부분 동일한 데이터 유형(부울, 날짜, 숫자 또는 텍스트)의 값이 포함됩니다. 파일에 연결하면 Tableau에서 데이터 패널의 해당 영역에 각 열의 필드를 만듭니다. 날짜와 텍스트 값은 차원이고 숫자는 측정값입니다.

그러나 연결하는 파일에 숫자와 텍스트, 숫자와 날짜 등 여러 데이터 유형이 혼합되어 있을 수 있습니다. 파일에 연결하면 혼합 열이 Tableau의 단일 데이터 유형 필드에 매핑됩니다. 따라서 숫자와 날짜가 포함된 열이 숫자 데이터 유형으로 매핑되어 측정값으로 처리되거나, 날짜 데이터 유형으로 매핑되어 차원으로 처리될 수도 있습니다.

Excel 데이터 원본의 처음 10,000개 행 및 CSV 데이터 원본의 처음 1,024개 행의 데이터 유형에 의해 혼합 값 열을 데이터 유형에 매핑하는 방법이 결정됩니다. 예를 들어 처음 10,000개 행이 대부분 텍스트 값이면 전체 열이 텍스트 데이터 유형을 사용하도록 매핑됩니다.

**참고:** 빈 셀도 혼합 열을 만드는데, 형식이 텍스트, 날짜 또는 숫자와 다르기 때문입니다.

각 필드에 대한 데이터 유형을 결정할 때 필드의 값이 해당 데이터 유형과 일치하지 않을 경우 데이터 유형에 따라 일부 다른 방식 중 하나로 필드가 처리됩니다. 예를 들어 다음 표에 표시된 것처럼 해당 필드가 Null 값으로 채워집니다.

| 매핑된 데이터 유형 | 필드의 다른 데이터 유형 처리 |
| --- | --- |
| 텍스트 | 날짜 및 숫자가 텍스트로 처리됩니다. Null이 생성되지 않습니다. |
| 날짜 | 텍스트는 Null로 처리됩니다. 숫자는 1/1/1900부터 숫자 순서에 따른 날짜로 처리됩니다. |
| 숫자 | 텍스트는 Null로 처리됩니다. 날짜는 1/1/1900 이후의 일 수로 처리됩니다. |
| 부울 | 텍스트, 날짜 및 숫자가 Null로 처리됩니다. |

혼합 값 열을 기반으로 하는 필드를 사용할 경우 데이터를 분석하기 어려우면 다음 작업 중 하나를 수행할 수 있습니다.

- 기초 데이터 원본에 있는 빈 셀의 형식을 열의 데이터 유형과 일치하도록 지정합니다.
- 혼합 값이 포함되지 않은 새 열을 만듭니다.