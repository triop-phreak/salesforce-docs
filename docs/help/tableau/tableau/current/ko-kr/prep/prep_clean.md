---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: db7f83ae7698e36a27da867394db0142a3dbc564e84a59a3682b1b7137321605
title: Tableau Prep에서 데이터 정리 및 변형
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/prep/prep_clean.md
canonical_url: https://help.tableau.com/current/prep/ko-kr/prep_clean.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dd85b138bf7593e114b0c55ac8ca163eebef20851f358ca7929c8adf1c0416b4
description: Clean and shape data in Tableau Prep using cleaning operations including grouping, splitting, and field management.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터 정리 및 변형

Tableau Prep에서는 데이터를 정리하고 변형하는 데 사용할 수 있는 다양한 정리 작업을 제공합니다.불필요한 데이터를 정리하면 데이터를 쉽게 결합하고 분석하거나 데이터 집합을 공유할 때 다른 사람들이 데이터를 쉽게 이해할 수 있습니다.

피벗 단계 또는 스크립트 단계를 사용하여 R 또는 Python 스크립트를 흐름에 적용하여 데이터를 정리할 수도 있습니다.스크립트 단계는 Tableau Cloud에서 지원되지 않습니다.자세한 내용은 [데이터 피벗](https://help.tableau.com/current/prep/ko-kr/prep_pivot.htm) 또는 [R 및 Python 스크립트를 흐름에 사용](https://help.tableau.com/current/prep/ko-kr/prep_scripts.htm)을 참조하십시오.

## 정리 작업 정보

필드의 필터링, 추가, 이름 바꾸기, 분할, 그룹화 또는 제거와 같은 정리 작업을 적용하여 데이터를 정리할 수 있습니다.흐름에 있는 대부분의 단계 유형에서 정리 작업을 수행할 수 있습니다.데이터 그리드에서 정리 단계의 정리 작업을 수행할 수도 있습니다.

입력 단계에서 제한된 정리 작업을 적용할 수 있지만 출력 단계에서 정리 작업을 적용할 수 없습니다.입력 단계에서 정리 작업을 적용하는 것에 대한 자세한 내용은 [입력 단계에 정리 작업 적용](https://help.tableau.com/current/prep/ko-kr/prep_configure_dastaset.htm#clean_input)을 참조하십시오.

**참고**: 버전 2026.3부터 툴바의 새로운 검색 옵션을 사용하여 키워드 검색을 수행하고 흐름의 특정 단계, 필드, 계산 등을 빠르게 찾아서 해당 위치로 이동하여 정리 작업을 수행할 수 있습니다.자세한 내용은 [흐름 검색](https://help.tableau.com/current/prep/ko-kr/prep_explore.htm#search-your-flow)을 참조하십시오.

### 사용 가능한 정리 작업

다음 표에서는 각 단계 유형에서 사용할 수 있는 정리 작업을 보여 줍니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>입력</b></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>정리</b></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>집계</b></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>피벗</b></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>조인</b></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>유니온</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">새 행</span></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>출력</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">필터</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">값 그룹화</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">정리</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">날짜 변환</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">값 분할</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">필드명 바꾸기</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">필드명 바꾸기(대량)</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">필드 복제</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">필드만 유지</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">필드 제거</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">계산된 필드 만들기</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">값 편집</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">데이터 유형 변경</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyA-Column1-Body1">&nbsp;</td></tr></tbody></table>

데이터를 변경하면 흐름 패널에서 해당하는 단계에 주석이 추가되고 작업을 추적할 수 있도록 변경 패널에 항목이 추가됩니다.입력 단계를 변경하면 주석이 흐름 패널의 단계 왼쪽에 표시되고 필드 목록의 입력 프로필에 표시됩니다.

변경 내용을 적용하는 순서가 중요합니다.집계, 피벗, 조인 및 유니온 단계 유형을 변경한 내용은 변경 시점의 필드 위치에 따라 해당 유형의 정리 동작 전이나 후에 수행됩니다.변경이 수행되는 위치는 단계의 변경 패널에 표시됩니다.

다음 예는 조인 단계에서 여러 필드에 수행된 변경을 보여줍니다.수정된 결과를 제공하기 위해 조인 동작 전에 변경이 수행됩니다.

![조인 단계에서 여러 필드에 수행된 변경을 보여주는 Tableau Prep 예시입니다.수정된 결과를 제공하기 위해 조인 동작 전에 변경이 수행됩니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_orderops.png)

### 작업 순서

다음 표에는 단계에서 필드의 위치에 따라 집계, 피벗, 조인 및 유니온 단계 유형에서 정리 동작이 수행되는 위치가 나와 있습니다.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col><col><col><col><col><col><col><col></colgroup><tbody><tr><th><b>동작</b>/단계 유형:</th><th>집계</th><th>집계</th><th>피벗</th><th>피벗</th><th>조인</th><th>조인</th><th>유니온</th><th>유니온</th><th>새 행</th></tr><tr><td><i>필드 위치:</i></td><td style="font-style: italic;">그룹화된 필드</td><td style="font-style: italic;">집계된 필드</td><td style="font-style: italic;">피벗에 없음</td><td style="font-style: italic;">피벗에서 만들어짐</td><td style="font-style: italic;">한 테이블에 포함됨*</td><td style="font-style: italic;">두 테이블 모두에 포함됨*</td><td style="font-style: italic;">불일치 필드</td><td style="font-style: italic;">결합된 필드</td><td style="font-style: italic;">행을 생성하는 데 사용되는 필드</td></tr><tr><td><span class="uicontrol">필터</span></td><td>집계 전</td><td>집계 후</td><td>피벗 전</td><td>피벗 후</td><td>조인 전</td><td>조인 후</td><td>유니온 전</td><td>유니온 후</td><td>새 행 뒤</td></tr><tr><td><span class="uicontrol">값 그룹화</span></td><td>해당 없음</td><td>해당 없음</td><td>피벗 전</td><td>피벗 후</td><td>조인 전</td><td>조인 후</td><td>유니온 전</td><td>유니온 후</td><td>새 행 뒤</td></tr><tr><td><span class="uicontrol">정리</span></td><td>해당 없음</td><td>해당 없음</td><td>피벗 전</td><td>피벗 후</td><td>조인 전</td><td>조인 후</td><td>유니온 전</td><td>유니온 후</td><td>새 행 뒤</td></tr><tr><td><span class="uicontrol">날짜 변환</span></td><td>집계 전</td><td>집계 후</td><td>피벗 전</td><td>피벗 후</td><td>조인 전</td><td>조인 후</td><td>유니온 전</td><td>유니온 후</td><td>새 행 뒤</td></tr><tr><td><span class="uicontrol">값 분할</span></td><td>해당 없음</td><td>해당 없음</td><td>피벗 전</td><td>피벗 후</td><td>조인 전</td><td>조인 후</td><td>유니온 전</td><td>유니온 후</td><td>새 행 뒤</td></tr><tr><td><span class="uicontrol">필드명 바꾸기</span></td><td>해당 없음</td><td>해당 없음</td><td>피벗 전</td><td>피벗 후</td><td>조인 전</td><td>조인 후</td><td>유니온 전</td><td>유니온 후</td><td>새 행 앞</td></tr><tr><td><span class="uicontrol">필드 복제</span></td><td>해당 없음</td><td>해당 없음</td><td>피벗 전</td><td>피벗 후</td><td>조인 전</td><td>조인 후</td><td>유니온 전</td><td>유니온 후</td><td>새 행 뒤</td></tr><tr><td><span class="uicontrol">필드만 유지</span></td><td>집계 후</td><td>집계 후</td><td>피벗 전</td><td>피벗 후</td><td>조인 전</td><td>조인 후</td><td>유니온 전</td><td>유니온 후</td><td>새 행 뒤</td></tr><tr><td><span class="uicontrol">필드 제거</span></td><td>집계에서 제거</td><td>집계에서 제거</td><td>피벗 전</td><td>피벗 후</td><td>조인 전</td><td>조인 후</td><td>유니온 전</td><td>유니온 후</td><td>새 행 뒤</td></tr><tr><td><span class="uicontrol">계산된 필드 만들기</span></td><td>해당 없음</td><td>해당 없음</td><td>피벗 전</td><td>피벗 후</td><td>조인 후</td><td>조인 후</td><td>유니온 전</td><td>유니온 후</td><td>새 행 뒤</td></tr><tr><td><span class="uicontrol">값 편집</span></td><td>해당 없음</td><td>해당 없음</td><td>피벗 전</td><td>피벗 후</td><td>조인 전</td><td>조인 후</td><td>유니온 전</td><td>유니온 후</td><td>새 행 뒤</td></tr><tr><td><span class="uicontrol">데이터 유형 변경</span></td><td>집계 전</td><td>집계 후</td><td>피벗 전</td><td>피벗 후</td><td>조인 전</td><td>조인 전</td><td>유니온 전</td><td>유니온 후</td><td>새 행 앞</td></tr></tbody></table>

**참고**: 조인의 경우 필드가 한 테이블의 필드를 사용하여 만들어진 계산된 필드라면 변경은 조인 전에 적용됩니다.이러한 필드가 두 테이블 모두에서 필드를 사용하여 만들어진 경우 변경은 조인 후에 적용됩니다.

## 정리 작업 적용

필드에 정리 작업을 적용하려면 툴바 옵션을 사용하거나 필드 프로필 카드, 데이터 그리드 또는 결과 패널에서 기타 옵션![3개의 점으로 표현된 기타 옵션 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_moreoptions_icon.png)을 클릭하여 메뉴를 엽니다.

집계, 피벗, 조인 및 유니온 단계 유형에서 기타 옵션![3개의 점으로 표현된 기타 옵션 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_moreoptions_icon.png) 메뉴는 결과 패널의 프로필 카드와 해당하는 데이터 그리드에서 사용할 수 있습니다.흐름 전반에 걸쳐 동일한 정리 작업 또는 동작을 반복해서 수행하는 경우 단계, 동작 또는 심지어 필드를 복사하여 붙여 넣을 수 있습니다.자세한 내용은 [단계, 작업 및 필드 복사](https://help.tableau.com/current/prep/ko-kr/prep_copy_reuse_steps.htm)를 참조하십시오.

<table><colgroup><col style="width: 474px;"><col></colgroup><tbody><tr><th>프로필 패널 툴바</th><th>드롭다운 메뉴</th></tr><tr><td><p><img src="https://help.tableau.com/current/prep/ko-kr/Img/prep_toolbar.png" alt="Tableau Prep 도구 모음입니다."></p></td><td><p><img src="https://help.tableau.com/current/prep/ko-kr/Img/prep_title_case.png" alt=""></p></td></tr></tbody></table>

### 뷰 선택

데이터 그리드 또는 목록 뷰의 프로필 또는 결과 패널 외부에서 정리 작업을 수행할 수 있습니다.뷰 툴바 ![스프레드시트와 검색 아이콘이 있는 검색 표시줄입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_view_toolbar.png)를 사용하여 뷰를 변경한 다음 필드에서 기타 옵션![3개의 점으로 표현된 기타 옵션 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_moreoptions_icon.png)을 클릭하여 정리 메뉴를 엽니다.

- 프로필 패널 표시: ![프로필 패널 표시 아이콘입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_show_profile_pane.png) 기본 뷰입니다.프로필 패널 또는 결과 패널 뷰로 돌아가려면 이 단추를 선택합니다.
    
    ![주문 ID, 주문 날짜, 배송 지역 등 각 주문의 세부 정보를 보여주는 일련의 막대 차트입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_profile_pane_view.png)
- 데이터 그리드 표시: ![데이터 그리드 아이콘입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_show_datagrid.png) 프로필 또는 결과 패널을 축소하여 데이터 그리드만 확장하고 표시합니다.이 뷰는 데이터를 자세히 보여주므로 특정 필드 값을 작업해야 하는 경우 유용할 수 있습니다.이 옵션을 선택한 후 이 뷰 상태는 흐름의 모든 단계에서 유지되지만 언제든지 변경할 수 있습니다.
    
    **참고**: 모든 정리 작업을 데이터 그리드에서 사용할 수 있는 것은 아닙니다.예를 들어, 값을 인라인으로 편집하려면 프로필 패널을 사용해야 합니다.
    
    ![Tableau Prep 흐름의 데이터 그리드 전용 뷰입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_datagrid_view.png)
- 목록 뷰 표시![필드 목록 아이콘입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_show_list.png)(웹의 Tableau Prep Builder): 프로필 패널 또는 결과 패널을 목록으로 변환합니다.이 옵션을 선택한 후 이 뷰 상태는 흐름의 모든 단계에서 유지되지만 언제든지 변경할 수 있습니다.
    
    이 뷰에서 다음을 수행할 수 있습니다.
    
    - X 옵션을 사용하여 여러 행을 선택하고 제거합니다.
    - ![대각선이 그어진 눈 모양의 아이콘입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_hide_fields_icon.png) 옵션을 사용하여 여러 행을 선택한 후 숨기거나 숨기기 취소합니다.
    - 일괄로 필드명을 바꿉니다.
    - 기타 옵션![3개의 점으로 표현된 기타 옵션 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_moreoptions_icon.png) 메뉴를 사용하여 선택한 필드에 연산을 적용합니다.
        
        필드에 데이터 역할을 할당하거나 필터, 값 그룹화, 정리 또는 값 분할을 선택하는 경우 프로필 또는 결과 뷰로 돌아가서 이러한 동작을 완료하게 됩니다.다른 모든 옵션은 목록 뷰에서 수행할 수 있습니다.
        
        ![목록 뷰에서 필드를 정리하는 메뉴 옵션입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_list_view2.png)

### 성능 향상을 위해 데이터 업데이트 일시 중지

데이터 정리 작업을 수행할 때 작업을 진행하면 Tableau Prep에서 즉시 변경 사항을 적용하여 결과를 보여 줍니다.필요한 변경이 무엇인지 알고 있고 각 변경을 수행할 때 즉각적인 피드백이 필요하지 않은 경우 귀중한 처리 시간을 절약하려면 데이터 업데이트를 일시 중지하여 성능을 개선할 수 있습니다.

데이터 업데이트를 일시 중지한 경우 한 번에 모든 변경을 수행한 후 업데이트를 다시 시작하여 결과를 확인할 수 있습니다.언제라도 데이터 업데이트를 다시 시작하고 모든 사용 가능한 연산을 실행할 수 있습니다.

속도가 저하된 흐름을 디버깅하는 데 도움이 필요하십니까?도움말\>설정 및 성능 메뉴에서 쿼리 로깅 사용을 설정해 보십시오.자세한 내용은 [쿼리 로깅 사용](https://help.tableau.com/current/prep/ko-kr/prep_troubleshoot.htm#enable-query-logging)을 참조하십시오.

**참고**: 데이터 업데이트를 일시 중지한 경우 값을 확인하는 데 필요한 모든 연산이 실행되지 않습니다.예를 들어 선택한 값에 필터를 적용하려는 경우 제외할 값을 확인해야 합니다.

1. 상단 메뉴에서 데이터 업데이트 일시 중지를 클릭하여 업데이트를 일시 중지합니다.
    
    ![Tableau Prep Builder 화면의 일시 중지 단추입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_pause_updates.png)
2. Tableau Prep에서 프로필 패널이 목록 뷰로 바뀝니다.목록 뷰에서 기타 옵션![3개의 점으로 표현된 기타 옵션 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_moreoptions_icon.png) 메뉴를 사용하여 선택한 필드에 연산을 적용합니다.값을 확인하는 데 연산이 필요한 경우 연산이 실행되지 않습니다.연산을 실행하려면 데이터 업데이트를 다시 시작해야 합니다.
    
    목록 뷰 모드 사용에 대한 자세한 내용은 [뷰 선택](#select_view)을 참조하십시오.
    
    ![기타 옵션(세 개의 점) 메뉴가 열리고, 플라이아웃 메뉴에 다시 시작 단추가 나타납니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_pause_updates2.png)
3. 변경 사항의 결과를 확인하거나 해제된 기능을 실행하려면 데이터 업데이트를 다시 시작하십시오.데이터 업데이트 다시 시작 단추를 클릭하고 메뉴 대화 상자나 흐름 패널 상단에 있는 메시지 배너에서 다시 시작을 클릭합니다.
    
    **참고**: Tableau Prep Builder는 메뉴에서 직접 업데이트를 다시 시작하는 옵션을 제공합니다.웹에서 흐름을 편집하는 경우 상단 메뉴에서 업데이트를 다시 시작해야 합니다.
    
    ![흐름 화면이 일시 정지되어 있습니다.페이지 상단에 하이라이트되어 있는 다시 시작 단추입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_pause_resume_updates.png)

### 정리 작업 적용

필드에 정리 작업을 적용하려면 다음을 수행하십시오.

1. 프로필 패널, 데이터 그리드, 결과 패널 또는 목록 뷰에서 변경하려는 필드를 선택합니다.
2. 툴바 또는 필드의 기타 옵션![3개의 점으로 표현된 기타 옵션 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_moreoptions_icon.png) 메뉴에서 다음 옵션을 선택합니다.
    - 필터 또는 값 필터링: 필터 옵션 중 하나를 선택하고 필드 값을 마우스 오른쪽 단추를 클릭하거나 Ctrl-클릭(MacOS)하여 값을 유지하거나 제외할 수 있습니다.선택한 값 필터를 사용하여 흐름 샘플에 없는 값을 포함하여 필터링할 값을 선택할 수도 있습니다.필터 옵션에 대한 자세한 내용은 [데이터 필터링](https://help.tableau.com/current/prep/ko-kr/prep_filter.htm)을 참조하십시오.
    - 값 그룹화(이전 버전의 그룹화 및 바꾸기): 수동으로 값을 선택하거나 자동 그룹화를 사용합니다.프로필 카드에서 값을 여러 개 선택하고 마우스 오른쪽 단추를 클릭하거나 Ctrl-클릭(MacOS)하여 값을 그룹화 또는 그룹 해제하거나 그룹 값을 편집할 수 있습니다.값 그룹화를 사용하는 것에 대한 자세한 내용은 [유사 항목 일치를 사용하여 표준 값에 값 자동 매핑](#fuzzy_match)을 참조하십시오.
    - 정리: 빠른 정리 작업 목록에서 선택하여 필드의 모든 값에 적용합니다.
    - 날짜 변환: 날짜 또는 날짜 및 시간 데이터 유형에 할당된 필드인 경우 DATEPART 빠른 정리 작업 목록에서 선택하여 날짜 필드 값을 연도, 분기, 월, 주, 일 또는 날짜 및 시간 값을 나타내는 정수 값으로 변환할 수 있습니다.DATENAME의 두 가지 빠른 정리 작업인 요일 또는 월 이름을 선택하여 날짜 필드 값을 변환할 수도 있습니다.
        - 사용자 지정 회계 연도: 회계 연도가 1월에 시작되지 않는 경우 기본 월인 1월 대신 해당 월을 사용하여 날짜를 변환하도록 사용자 지정 회계 월을 설정할 수 있습니다.
        - 이 설정은 개별 필드 기반이므로 다른 필드에 사용자 지정 회계 연도를 적용하려면 동일한 단계를 반복하십시오.
        - 대화 상자를 열려면 기타 옵션![3개의 점으로 표현된 기타 옵션 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_moreoptions_icon.png) 메뉴에서 날짜 변환 \> 사용자 지정 회계 연도를 선택합니다.
            
            ![필드에 사용자 지정 회계 연도를 설정하기 위한 메뉴로, 날짜 변환, 날짜 선택, 시작 날짜에 대한 옵션이 포함되어 있습니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_custom_fiscal_year.png)
    - 값 분할: 공통 구분 기호를 기준으로 값을 자동으로 분할하거나 사용자 지정 분할을 사용하여 필드 값을 분할할 방법을 지정하십시오.자동 분할 및 사용자 지정 분할은 Tableau Desktop과 동일한 방식으로 작동합니다.자세한 내용은 Tableau Desktop 및 웹 작성 도움말에서 [필드를 여러 필드로 분할](https://help.tableau.com/current/pro/desktop/ko-kr/split.htm)을 참조하십시오.
    - 필드명 바꾸기: 필드명을 편집합니다.
    - 필드 복제: 필드와 값의 복사본을 만듭니다.
    - 필드만 유지: 단계에서 선택한 필드만 유지하고 다른 모든 필드를 제외합니다.
    - 계산된 필드 만들기: 계산 에디터에서 사용자 지정 계산을 작성하거나 시각적 계산 편집기를 사용하여 세부 수준, 순위 또는 행 번호 계산을 만듭니다.자세한 내용은 [세부 수준(LOD), 순위 및 분위 계산 만들기](https://help.tableau.com/current/prep/ko-kr/prep_calculations.htm)를 참조하십시오.
    - 데이터 역할로 게시: 사용자 지정 데이터 역할을 만들고 이를 필드에 적용해 데이터를 정리할 때 필드 값을 검증할 수 있습니다.이 옵션에 대한 자세한 내용은 [사용자 지정 데이터 역할 만들기](https://help.tableau.com/current/prep/ko-kr/prep_validate_data.htm#custom_data_roles)를 참조하십시오.
    - 필드 숨기기: 필드를 흐름에 유지하고 정리하지 않으려는 경우 필드를 제거하는 대신 숨길 수 있습니다.자세한 내용은 [필드 숨기기](https://help.tableau.com/current/prep/ko-kr/prep_filter.htm#hide_fields)를 참조하십시오.
    - 제거: 흐름에서 필드를 제거합니다.
3. 값을 편집하려면 하나 이상의 값을 마우스 오른쪽 단추로 클릭하거나 Ctrl-클릭(MacOS)하고 값 편집을 선택한 다음 새 값을 입력합니다.Null로 바꾸기를 선택하여 값을 Null 값으로 바꾸거나 단일 필드를 두 번 클릭하여 직접 편집할 수도 있습니다.필드 값 편집에 대한 자세한 내용은 [필드 값 편집](#editvalues)을 참조하십시오.
4. 프로필 패널, 요약 패널 또는 데이터 그리드에서 이러한 작업의 결과를 검토합니다.

### 대량으로 필드명 바꾸기

_Tableau Prep Builder 버전 2021.2.1 이상에서 지원됩니다.Tableau Server 및 Tableau Cloud 버전 2021.2 이상의 웹 기반 Tableau Prep에서 지원됩니다._

필드명 바꾸기 옵션을 사용하여 여러 필드의 이름을 대량으로 바꿀 수 있습니다.필드명의 일부를 검색하여 필드 이름을 바꾸거나 제거하거나 접두사 또는 접미사를 데이터 집합의 전체 또는 선택한 필드에 추가합니다.

변경을 수행할 때 새 필드명 자동 바꾸기 확인란을 선택하여 향후에 추가된 필드 중 기준과 일치하는 필드에 동일한 변경을 자동으로 적용할 수도 있습니다.

**참고**: 이 옵션은 정리 단계 유형에서만 사용할 수 있습니다.

1. 정리 단계의 툴바에서 필드명 바꾸기를 선택합니다.
    
    ![툴바에 있는 필드명 바꾸기 단추입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_rename_fields_toolbar.png)
    
    흐름의 모든 필드를 보여주는 목록 뷰로 뷰가 자동으로 전환됩니다.툴바의 검색 옵션을 사용하여 결과 범위를 좁힐 수 있습니다.
    
    ![필드명을 바꿀 때 각 필드의 텍스트를 바꾸는 옵션입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_rename_fields.png)
    
    기본적으로 모든 필드가 선택됩니다.모든 필드에 대한 선택을 취소하고 변경하려는 필드만 수동으로 선택하려면 확인란을 선택 취소합니다.
2. 필드명 바꾸기 패널에서 다음 옵션을 선택합니다.
    - 텍스트 바꾸기: 텍스트 찾기 필드에서 검색 옵션을 사용하여 일치하는 텍스트를 찾은 다음 바꿀 내용 필드에 대체 텍스트를 입력합니다.공백을 찾으려면 텍스트 찾기 필드에서 스페이스바를 누릅니다.
        
        **참고**: 필드 이름을 바꿔도 빈 필드 이름 또는 중복된 필드 이름이 발생하지 않습니다.
        
        ![포함, 시작 문자, 끝 문자의 텍스트를 검색할 수 있는 검색 옵션입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_rename_fields_search_options.png)
    - 접두사 추가: 선택한 모든 필드 이름의 시작에 텍스트를 추가합니다.
    - 접미사 추가: 선택한 모든 필드 이름의 끝에 텍스트를 추가합니다.
        
        입력할 때 목록 뷰 패널에 결과가 표시됩니다.
        
        ![각 필드에 접미사를 추가하여 필드명을 바꾸는 옵션입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_rename_fields_suffix.png)
3. (선택 사항) 새 필드명 자동 바꾸기를 선택하여 데이터를 새로 고칠 때 바꾸기 기준과 일치하는 새 필드에 동일한 변경을 자동으로 적용합니다.
4. 이름 바꾸기를 클릭하여 변경 내용을 적용하고 패널을 닫습니다.이름 바꾸기 단추에 변경 내용의 영향을 받는 필드 수가 표시됩니다.
    
    ![필드명 바꾸기 단추입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_rename_fields_button.png)

## 변경 내용 보기

정리 작업의 여러 유형은 흐름에서 단계 위에 있는 아이콘으로 표시됩니다.한 단계에 4개가 넘는 작업 유형이 적용된 경우 단계 위에 줄임표가 표시됩니다.이러한 아이콘을 마우스오버하면 적용된 작업과 작업이 수행되는 순서를 보여 주는 주석이 표시됩니다.

Tableau Prep Builder 버전 2019.1.3 이상 및 웹에서는 흐름 패널의 단계에서 변경 아이콘의 주석을 클릭하거나 프로필 또는 결과 창의 프로필 카드에서 주석을 클릭하면 영향을 받는 변경 사항 및 필드가 변경사항 패널 및 프로필 또는 결과 패널에서 하이라이트됩니다.

<table style="width: 100%;"><colgroup><col style="width: 509px;"><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/prep/ko-kr/Img/prep_focus_annotations.png" alt="계산을 사용하여 데이터 원본에서 날짜를 정리하는 프로세스를 보여주는 데이터 흐름 다이어그램입니다."></td><td><img src="https://help.tableau.com/current/prep/ko-kr/Img/prep_focus_annotations1.png" alt="반품 품목의 배송 일 수와 판매 연도 사이의 상관 관계를 보여주는 데이터 테이블입니다."></td></tr></tbody></table>

단계를 선택한 다음 변경사항 패널을 확장하여 각 변경 사항의 세부 정보를 보거나, 변경 사항을 편집 또는 제거하거나, 변경 사항을 위나 아래로 끌어 놓아 변경 사항이 적용되는 순서를 변경하거나, 설명을 추가하여 다른 사용자에게 컨텍스트를 제공할 수 있습니다.변경 내용에 설명을 추가하는 방법에 대한 자세한 내용은 [흐름 단계 및 정리 동작에 설명 추가](https://help.tableau.com/current/prep/ko-kr/prep_build_flow.htm#descriptions)를 참조하십시오.

<table><colgroup><col style="width: 365px;"><col></colgroup><tbody><tr><th>정리 주석</th><th>변경사항 패널</th></tr><tr><td><p><img src="https://help.tableau.com/current/prep/ko-kr/Img/prep_cleantooltip.png" alt="Tableau Prep 흐름에서 정리 단계가 표시되어 해당 단계에 적용된 정리 동작 목록과 함께 주석 도구 설명이 표시되어 있습니다."></p></td><td><img src="https://help.tableau.com/current/prep/ko-kr/Img/prep_changespane2.png" alt="Tableau Prep 흐름 단계에서 변경된 모든 내용의 목록을 보여주는 변경사항 패널입니다."></td></tr></tbody></table>

집계, 피벗, 조인 또는 유니온 단계의 변경 내용을 볼 때 변경이 적용된 순서는 재구성 작업 전이나 후에 표시됩니다.이러한 변경의 순서는 시스템에 의해 적용되며 바꿀 수 없습니다.변경 자체는 편집하고 제거할 수 있습니다.

![Tableau Prep에서 적용된 변경 사항 목록입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_orderops2.png)

## 필드 병합

동일한 값을 포함하지만 이름이 다른 필드가 있는 경우 한 필드를 다른 필드 위로 끌어 놓는 방법으로 두 필드를 결합하여 단일 필드로 쉽게 병합할 수 있습니다.필드를 병합하면 대상 필드가 주 필드가 되고 대상 필드의 필드명이 지속됩니다.대상 필드에 병합하는 필드는 제거됩니다.

**예:**

<table><tbody><tr><td>입력 유니온을 사용하여 동일한 값을 갖는 3개의 필드 생성</td><td>3개 필드를 1개로 병합</td></tr><tr><td><img src="https://help.tableau.com/current/prep/ko-kr/Img/prep_merge_before2.png" alt="'불확실/데이터 없음'을 포함한 3개의 가로 막대 차트입니다."></td><td><img src="https://help.tableau.com/current/prep/ko-kr/Img/prep_merge_after.png" alt="'불확실 또는 데이터 없음'의 가로 막대 차트입니다."></td></tr></tbody></table>

Tableau Prep에서 필드를 병합하면 대상 필드의 모든 필드가 유지되고 해당 필드의 모든 null 값이 대상 필드와 병합하는 원본 필드의 값으로 바뀝니다.원본 필드는 제거됩니다.

**예**

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Name</td><td style="font-weight: bold;">Contact_Phone</td><td style="font-weight: bold;">Business_Phone</td><td style="font-weight: bold;">Cell_Phone</td><td style="font-weight: bold;">Home_Phone</td></tr><tr><td style="font-weight: bold;">Bob</td><td>123-4567</td><td>123-4567</td><td>null</td><td>null</td></tr><tr><td style="font-weight: bold;">Sally</td><td>null</td><td>null</td><td>456-7890</td><td>789-0123</td></tr><tr><td style="font-weight: bold;">Fred</td><td>null</td><td>null</td><td>null</td><td>567-8901</td></tr><tr><td style="font-weight: bold;">Emma</td><td>null</td><td>234-5678</td><td>345-6789</td><td>null</td></tr></tbody></table>

**Business \_Phone**, **Cell\_Phone** 및 **Home\_Phone** 필드를 **Contact\_phone** 필드와 병합하면 다른 필드가 제거되고 다음과 같은 결과가 생성됩니다.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Name</td><td style="font-weight: bold;">Contact_Phone</td></tr><tr><td style="font-weight: bold;">Bob</td><td>123-4567</td></tr><tr><td style="font-weight: bold;">Sally</td><td>456-7890</td></tr><tr><td style="font-weight: bold;">Fred</td><td>567-8901</td></tr><tr><td style="font-weight: bold;">Emma</td><td>234-5678</td></tr></tbody></table>

필드를 병합하려면 다음 작업 중 하나를 수행합니다.

- 한 필드를 다른 필드 위로 끌어 놓습니다.병합할 필드 놓기 표시기가 나타납니다.
- 여러 필드를 선택하고 선택된 항목 중 하나를 마우스 오른쪽 단추로 클릭하여 상황에 맞는 메뉴를 연 다음 필드 병합을 클릭합니다.
- 여러 필드를 선택한 다음 툴바에서 필드 병합을 클릭합니다.

유니온의 결과로 일치하지 않는 필드를 수정하는 방법에 대한 자세한 내용은 [일치하지 않는 필드 수정](https://help.tableau.com/current/prep/ko-kr/prep_combine.htm#Fix_union)을 참조하십시오.

## 권장 사항을 사용하여 정리 작업 적용

가끔은 데이터의 문제를 해결할 때 사용해야 하는 정리 작업을 식별하기가 어려울 수 있습니다.Tableau Prep에는 데이터를 분석한 후 자동으로 적용할 수 있는 정리 작업을 권장하는 기능이 있습니다. 이 기능을 사용하면 신속하게 데이터 필드의 문제를 해결하거나 문제를 식별하여 수정할 수 있습니다.이 기능은 입력, 출력 및 조인 단계 유형을 제외한 모든 단계 유형에서 사용할 수 있습니다.

**참고**: Tableau Prep Builder에서 이 기능을 사용하지 않으려면 기능을 해제할 수 있습니다.상단 메뉴에서 도움말 > 설정 및 성능으로 이동합니다.권장 사항 사용을 클릭하여 설정 옆에 있는 확인 표시를 지웁니다.

권장 유형은 다음과 같습니다.

- 데이터 역할
- 필터
- 값 그룹화
- 열을 행으로 피벗
- 값을 Null 값으로 바꾸기
- 필드 제거
- 분할(이 옵션은 고정 너비 유형 텍스트 파일의 데이터에 특히 효과적입니다.이 파일 유형에 분할 권장 사항을 사용하려면 데이터 원본에 연결한 후 입력 단계의 텍스트 설정 탭에서 데이터에 사용되지 않은 필드 구분 기호 문자를 선택하여 데이터를 단일 필드로 로드합니다.)
- 공백 잘라내기

### 권장 사항 적용

1. 다음 작업 중 하나를 수행합니다.
    
    - 프로필 카드의 오른쪽 맨 위에 있는 전구 ![Tableau Prep 제안 아이콘입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_suggestions_icon.png) 아이콘을 클릭합니다.
    - 툴바에서 권장 사항 드롭다운 화살표를 클릭하여 데이터 집합의 모든 권장 사항을 보고 목록에서 권장 사항을 선택합니다.
    
    이 옵션은 Tableau Prep에서 권장되는 변경 사항이 식별될 때만 나타납니다.
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/prep/ko-kr/Img/prep_suggestions1.png" alt="Tableau Prep의 권장 사항입니다."></td><td><img src="https://help.tableau.com/current/prep/ko-kr/Img/prep_recommendations_toolbar.png" alt="지역, 국가, 시(도시), 시/도 및 우편 번호에 대한 데이터 역할을 변경하기 위한 권장 사항 목록입니다."></td></tr></tbody></table>
2. 권장 사항을 적용하려면 권장 사항 카드를 마우스오버하고 적용을 클릭합니다.
    
    ![권장 사항을 적용하는 옵션이 있는 Tableau Prep 권장 사항 대화 상자입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_suggestions3.png)
    
    - 변경이 자동으로 적용되고 변경 패널에 항목이 추가됩니다.변경을 제거하려면 상단 메뉴에서 실행 취소를 클릭하거나 변경 패널에서 변경을 마우스오버하고 X를 클릭하여 제거합니다.
    - 권장 사항을 적용하여 필드를 피벗하는 경우 피벗 단계가 자동으로 만들어지며, 이 단계에서 피벗된 필드의 이름을 바꾸거나 추가 필드에 대한 피벗을 수행하는 등, 원하는 피벗 동작을 추가적으로 수행할 수 있습니다.
3. Tableau Prep이 변경 후에 추가 권장 사항을 식별하는 경우 추가 권장 사항이 발견되지 않을 때까지 전구 아이콘이 프로필 카드에 유지됩니다.
    
    ![Tableau Prep에서 값을 그룹화하고 필터링하는 것을 권장합니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_suggestions4.png)

위의 단계를 반복하여 추가 변경을 적용하거나 제안되는 변경을 무시하고 다른 정리 도구를 사용하여 데이터 문제를 해결합니다.</p>

## 필드 값 편집

동일한 값의 여러 변형이 있으면 데이터를 정확하게 요약할 수 없게 됩니다.다음과 같은 옵션을 사용하면 이러한 변형을 쉽고 빠르게 수정할 수 있습니다.

**참고**: 값에 대한 모든 편집은 필드 데이터 유형과 호환되어야 합니다.

### 단일 값 편집

1. 프로필 카드에서 편집하려는 값을 클릭하고 새 값을 입력합니다.값 옆에 그룹 아이콘 ![클립 아이콘입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_groupicon.png)이 표시됩니다.
    
    또는 값을 마우스 오른쪽 단추로 클릭하고 값 편집을 클릭합니다.변경 사항이 화면 왼쪽에 있는 변경사항 패널에 기록됩니다.
    
    ![Tableau Prep 인라인 편집입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_inlineedit.png)
2. 프로필 패널 및 데이터 그리드에서 결과를 확인합니다.

### 다중 값 편집

한 번에 다중 값을 편집할 수 있는 몇 가지 옵션이 있습니다.예를 들어 빠른 정리 작업을 사용하여 한 필드의 모든 값에서 문장 부호를 제거하거나, 다중 선택을 사용하여 값을 수동으로 그룹화하거나, 유사한 값을 찾는 유사 항목 일치 알고리즘을 사용하여 자동으로 값을 그룹화하거나, 여러 값을 선택하고 Null 값으로 바꿀 수 있습니다.

**참고**: 다중 값을 단일 값으로 매핑하면 원래 필드의 값 옆에 그룹 아이콘 ![클립 아이콘입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_groupicon.png)이 표시되어 함께 그룹화된 값을 보여 줍니다.

#### 빠른 정리 작업을 사용하여 다중 값 편집

이 옵션은 텍스트 필드에만 적용됩니다.

1. 프로필 패널, 결과 패널 또는 데이터 그리드에서 편집하려는 필드를 선택합니다.
2. 기타 옵션![3개의 점으로 표현된 기타 옵션 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_moreoptions_icon.png)을 클릭하고 정리를 선택한 후 다음 옵션 중 하나를 선택합니다.
    
    - 대문자 만들기: 모든 값을 대문자 텍스트로 변경합니다.
    - 소문자 만들기: 모든 값을 소문자 텍스트로 변경합니다.
    - 앞글자 대문자 만들기: 모든 값을 앞글자 대문자 텍스트로 변경합니다.
    - 문자 제거: 모든 알파벳 문자를 제거하고 기타 문자만 남깁니다.
    - 숫자 제거: 모든 숫자를 제거하고 알파벳 문자와 기타 문자만 남깁니다.
    - 문장 부호 제거: 모든 문장 부호를 제거합니다.
    - 공백 잘라내기: 선행 및 후행 공백을 제거합니다.
    - 추가 공백 제거: 선행 및 후행 공백을 제거하고 문자 사이의 추가 공백을 단일 공백으로 바꿉니다.
    - 모든 공백 제거: 선행 및 후행 공백과 문자 사이의 공백을 포함하여 모든 공백을 제거합니다.
    
    ![](/tableau/current/ko-kr/prep/ko-kr/Img/prep_title_case.png)
    
    작업을 중첩시켜 여러 정리 작업을 필드에 적용할 수 있습니다.예를 들어 먼저 정리 > 숫자 제거를 선택한 다음 정리 > 문장 부호 제거를 선택하여 필드 값에서 모든 숫자와 문장 부호를 제거할 수 있습니다.
3. 변경을 실행 취소하려면 흐름 패널 상단에 있는 실행 취소 화살표를 클릭하거나 변경 목록에서 변경 사항을 제거하십시오.

#### 다중 값 인라인 그룹화 및 편집

이 옵션을 사용하면 수동으로 여러 값을 선택한 다음 프로필 카드의 표준 값에 따라 그룹화할 수 있습니다.다른 방법을 사용하여 값을 그룹화하려면 [여러 값을 표준 값에 수동으로 매핑](#group_replace_manual) 및 [유사 항목 일치를 사용하여 표준 값에 값 자동 매핑](#fuzzy_match)을 참조하십시오.

1. 프로필 카드에서 편집하려는 필드를 선택합니다.
2. Ctrl 또는 Shift 키를 누른 채로 클릭하거나 Command 또는 Shift 키를 누른 채로 클릭(MacOS)하고 그룹화하려는 값을 선택합니다.
3. 마우스 오른쪽 단추를 클릭하고 상황에 맞는 메뉴에서 그룹을 선택합니다.마우스 오른쪽 단추로 클릭한 선택 항목의 값이 새 그룹의 기본 이름이 되지만 이 값은 인라인으로 편집할 수 있습니다.
    
    !['그룹' 동작으로 선택된 'C Arnold' 이름의 변형 열](/tableau/current/ko-kr/prep/ko-kr/Img/prep_groupmulti_select.png)
4. 그룹 이름을 편집하려면 그룹화된 필드를 선택하고 값을 편집하거나, 그룹화된 필드를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control+클릭)하고 상황에 맞는 메뉴에서 값 편집을 선택합니다.
5. 그룹화된 필드 값을 그룹 해제하려면 그룹화된 필드를 마우스 오른쪽 단추로 클릭하고 상황에 맞는 메뉴에서 그룹 해제를 선택합니다.

#### 하나 이상의 값을 Null로 바꾸기

분석에 포함하려는 데이터 행이 있지만 특정 필드 값을 제외하려는 경우 해당 값을 Null 값으로 변경할 수 있습니다.

1. 프로필 카드에서 Ctrl 또는 Shift 키를 누른 채로 클릭하거나 Command 또는 Shift 키를 누른 채로 클릭(Mac의 경우)하고 변경하려는 값을 선택합니다.
2. 마우스 오른쪽 단추를 클릭(Mac의 경우 Control+클릭)하고 메뉴에서 Null로 바꾸기를 선택합니다.값이 Null로 변경되고 값 옆에 그룹 아이콘 ![클립 아이콘입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_groupicon.png)이 표시됩니다.
    
    ![Null 값으로 값을 바꾸려면 Null로 바꾸기를 선택합니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_replacenull2.png)

## 여러 값을 표준 값에 수동으로 매핑

값 그룹화(이전 버전의 그룹화 및 바꾸기)를 사용하여 필드의 값을 한 값에서 다른 값으로 매핑하거나 수동으로 여러 값을 선택하여 그룹화합니다.새 값을 추가하여 데이터를 구성하는 매핑 관계를 설정할 수도 있습니다.

예를 들어 한 필드에 My Company, My Company Incorporated 및 My Company Inc.의 세 값이 있다고 가정합니다. 세 값 모두 동일한 회사인 My Company를 나타냅니다.값 그룹화를 사용하면 My Company Incorporated 및 My Company Inc 값을 My Company로 매핑하여 세 개 값 모두가 필드에 My Company로 나타나게 만들 수 있습니다.

### 다중 값을 선택한 단일 필드로 매핑

1. 프로필 패널 또는 결과 패널에서 편집하려는 필드를 선택합니다.
2. 기타 옵션![3개의 점으로 표현된 기타 옵션 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_moreoptions_icon.png)을 선택하고 메뉴에서 값 그룹화(이전 버전의 그룹화 및 바꾸기) > 수동 선택을 선택합니다.
3. 값 그룹화 에디터의 왼쪽 패널에서 그룹화 값으로 사용하려는 필드 값을 선택합니다.이제 이 값이 오른쪽 패널 맨 위에 표시됩니다.
4. 값 그룹화 에디터의 오른쪽 패널 하단에서 그룹에 추가하려는 값을 선택합니다.
    
    !['제품 이름'에서 세 가지 항목이 선택된 '철자로 값 그룹화' 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_groupreplace4.png)
    
    그룹에서 값을 제거하려면 값 그룹화 에디터의 오른쪽 패널 상단에서 값 옆에 있는 확인란을 선택 취소합니다.

### 다중 값을 선택하여 그룹 만들기

1. 프로필 패널 또는 결과 패널에서 편집하려는 필드를 선택합니다.
2. 기타 옵션![3개의 점으로 표현된 기타 옵션 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_moreoptions_icon.png)을 선택하고 메뉴에서 값 그룹화(이전 버전의 그룹화 및 바꾸기) > 수동 선택을 선택합니다.
3. 값 그룹화 에디터의 왼쪽 패널에서 그룹화하려는 다중 값을 선택합니다.
4. 값 그룹화 에디터의 오른쪽 패널에서 값 그룹화를 클릭합니다.
    
    ![여러 개의 선택된 값이 있는 '수동 선택으로 값 그룹화' 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_groupreplace8.png)
    
    마지막으로 선택한 값을 그룹 이름으로 사용하여 새 그룹이 만들어집니다.그룹 이름을 편집하려면 그룹화된 필드를 선택하고 값을 편집하거나, 그룹화된 필드를 마우스 오른쪽 단추로 클릭(MacOS의 경우 Control+클릭)하고 메뉴에서 값 편집을 선택합니다.
    
    ![선택한 봉투의 값을 편집하기 위한 '그룹 및 바꾸기' 메뉴와 옵션입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_groupreplace9.png)
    
    ### 데이터 집합에 없는 값 추가 및 식별
    
    데이터 집합에서 값을 존재하지 않는 새 값에 매핑하려는 경우 값 그룹화(이전 버전의 그룹화 및 바꾸기)를 사용하여 값을 추가할 수 있습니다.데이터 집합에 존재하지 않는 값을 쉽게 식별할 수 있도록 이러한 값은 값 그룹화 에디터에서 값 이름 옆에 빨간색 점이 표시됩니다.
    
    예를 들어 아래 이미지에서 Wyoming(와이오밍)과 Nevada(네바다)는 데이터 집합에 없습니다.
    
    ![목록에서 값을 선택하여 그룹에 추가할 수 있는 옵션이 있는 Tableau Prep의 값 그룹화 편집기입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_outofsample1.png)
    
    값이 데이터 집합에 없는 이유 중 몇 가지는 다음과 같습니다.
    
    - 새 값을 수동으로 추가했습니다.
    - 값이 더 이상 데이터에 없습니다.
    - 값이 데이터에 있지만 샘플링된 데이터 집합에 없습니다.
    
    새 값을 추가하려면
    
    1. 프로필 패널 또는 결과 패널에서 편집하려는 필드를 선택합니다.
    2. 기타 옵션![3개의 점으로 표현된 기타 옵션 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_moreoptions_icon.png)을 클릭하고 상황에 맞는 메뉴에서 값 그룹화(이전 버전의 그룹화 및 바꾸기) > 수동 선택을 선택합니다.
    3. 값 그룹화 에디터의 왼쪽 패널에서 더하기 ![더하기 기호가 있는 단추입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_addicon.png)를 클릭하여 새 값을 추가합니다.
    4. 필드에 새 값을 입력하고 Enter 키를 눌러 추가합니다.
        
        ![값 필드에 입력된 새 값을 보여주는 Tableau Prep의 값 그룹화 편집기입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_OOSAdd.png)
    5. 오른쪽 패널에서 새 값에 매핑하려는 값을 선택합니다.
        
        ![데이터 집합에 없는 값을 값 이름 옆에 빨간색 점으로 표시한 Tableau Prep의 값 그룹화 편집기입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_OOSMap.png)
    6. (선택 사항) 매핑된 값에 다른 새로운 값을 추가하려면 값 그룹화 에디터의 오른쪽 패널에서 더하기 ![더하기 기호가 있는 단추입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_addicon.png) 단추를 클릭합니다.

## 유사 항목 일치를 사용하여 표준 값에 값 자동 매핑

유사한 값을 검색하고 자동으로 그룹화하려면 유사 항목 일치 알고리즘 중 하나를 사용합니다.필드 값은 발생 빈도가 가장 높은 값을 기준으로 그룹화됩니다.그룹화된 값을 검토하여 필요에 따라 그룹의 값을 추가하거나 제거합니다.

데이터 역할을 사용하여 필드 값의 유효성을 검사하는 경우 값 그룹화(이전 버전의 그룹화 및 바꾸기) 옵션을 사용하여 유효하지 않은 값을 유효한 값과 일치시킬 수 있습니다.자세한 내용은 [데이터 역할별로 유사한 값 그룹화](https://help.tableau.com/current/prep/ko-kr/prep_validate_data.htm#Group_datarole)를 참조하십시오.[데이터 역할별로 유사한 값 그룹화](https://help.tableau.com/current/prep/ko-kr/prep_validate_data.htm#Group_datarole)

다음 옵션 중 하나를 선택하여 값을 그룹화합니다.

- 발음: 소리가 같은 값을 찾아 그룹화합니다.이 옵션은 단어를 발음별로 인덱싱하는 Metaphone 3 알고리즘을 사용하며 영어 단어에 가장 적합합니다.이 유형의 알고리즘은 많은 유명한 맞춤법 검사기에서 사용됩니다.이 옵션은 데이터 역할에 사용할 수 없습니다.
- 공통 문자: 공통적인 알파벳 문자 또는 숫자가 있는 값을 찾아 그룹화합니다.이 옵션에서는 문장 부호, 중복 및 공백 문자를 제거한 후 고유한 문자로 단어를 인덱싱하는 ngram 지문 알고리즘을 사용합니다.이 알고리즘은 지원되는 모든 언어에서 작동합니다.이 옵션은 데이터 역할에 사용할 수 없습니다.
    
    예를 들어 이 알고리즘에서는 "John Smith"와 "Smith, John"으로 표현된 이름이 모두 "hijmnost"를 생성하므로 두 이름이 일치합니다.이 알고리즘에서는 발음을 고려하지 않으므로 "Tom Jhinois" 값이 동일한 키 "hijmnost"를 갖게 되고 그룹에 포함됩니다.
- 맞춤법: 철자가 유사한 텍스트 값을 찾아 그룹화합니다.이 옵션은 레벤시테인(Levenshtein) 거리 알고리즘에 기반하며 고정된 기본 임계값을 사용하여 두 텍스트 값 사이의 편집 거리를 계산합니다.그런 다음 편집 거리가 임계값보다 작으면 두 텍스트 값을 함께 그룹화합니다.이 알고리즘은 지원되는 모든 언어에서 작동합니다.데이터 역할이 적용된 후에 사용할 수 있습니다.이 경우 잘못된 값을 편집 거리를 사용하여 가장 가까운 올바른 값에 일치시킵니다.표준 값이 데이터 집합 샘플에 없으면 Tableau Prep에 자동으로 추가되고 값이 원래 데이터 집합에 없는 것으로 표시됩니다.
- 발음 + 철자: 필드에 데이터 역할을 할당하면 해당 데이터 역할을 사용하여 데이터 역할에 정의된 표준 값과 일치하는 값을 지정하고 그룹화할 수 있습니다.이 옵션은 잘못된 값을 맞춤법 및 발음에 따라 가장 유사한 올바른 값과 일치시킵니다.표준 값이 데이터 집합 샘플에 없으면 Tableau Prep에 자동으로 추가되고 값이 원래 데이터 집합에 없는 것으로 표시됩니다.이 옵션은 영어 단어에 가장 적합합니다.
    
    자세한 내용은 [데이터 정리 및 변형](#Group_datarole)를 참조하십시오.유사 일치 알고리즘에 대해 자세히 알고 싶으십니까?Tableau.com에서 [Tableau Prep Builder의 자동화된 그룹화(영문)](https://www.tableau.com/ko-kr/blog/automated-grouping-tableau-prep-builder)를 참조하십시오.

### 유사 항목 일치를 사용하여 유사한 값 그룹화

1. 프로필 패널 또는 결과 패널에서 편집하려는 필드를 선택합니다.
2. 기타 옵션![3개의 점으로 표현된 기타 옵션 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_moreoptions_icon.png)을 클릭하고 값 그룹화를 선택한 후 다음 옵션 중 하나를 선택합니다.
    
    - 발음
    - 공통 문자
    - 맞춤법
    
    ![값 그룹화 기준 옵션이 표시된 드롭다운 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_groupreplace7.png)
    
    Tableau Prep Builder가 일치하는 값을 찾아 그룹화하고 해당 그룹에서 발생 빈도가 가장 높은 값으로 그룹을 매핑합니다.
3. 그룹화를 검토하고 필요에 따라 값을 수동으로 추가 또는 제거하거나 편집합니다.그런 다음 완료를 클릭합니다.

!['제품 이름'에서 세 가지 항목이 선택된 '철자로 값 그룹화' 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_groupreplace6.png)

### 필드 값을 그룹화할 때 결과 조정

유사한 값을 맞춤법 또는 발음으로 그룹화하는 경우 필드의 슬라이더를 사용하여 그룹화 매개 변수의 양을 조정하여 결과를 변경할 수 있습니다.

슬라이더를 설정하는 방법에 따라 그룹에 포함된 값의 수와 만들어진 그룹 수를 제어할 수 있습니다.기본적으로 Tableau Prep에서는 최적의 그룹화 설정을 검색하고 해당 위치에 슬라이더를 표시합니다.

임계값을 변경하면 Tableau Prep에서 값의 샘플을 분석하여 새 그룹화를 결정합니다.설정에서 생성된 그룹은 변경사항 패널에 저장되고 기록되지만 임계값 설정은 저장되지 않습니다.다음번에 값 그룹화 에디터를 열면 기존 변경 내용을 편집하거나 새 변경을 수행할 때 임계값 슬라이더가 기본 위치에 표시되므로 현재 데이터 집합에 따라 조정할 수 있습니다.

1. 프로필 패널 또는 결과 패널에서 편집하려는 필드를 선택합니다.
2. 기타 옵션![3개의 점으로 표현된 기타 옵션 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_moreoptions_icon.png)을 클릭하고 값 그룹화(이전 버전의 그룹화 및 바꾸기)를 선택한 후 다음 옵션 중 하나를 선택합니다.
    
    - 발음
    - 맞춤법
    
    ![이름을 발음별로 그룹화하는 유사 일치 도구입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_fuzzy_slider1.png)
    
    Tableau Prep이 일치하는 값을 찾아 그룹화하고 해당 그룹에서 발생 빈도가 가장 높은 값으로 그룹을 매핑합니다.
3. 값 그룹화 에디터의 왼쪽 패널에서 슬라이더를 5개의 임계값 수준 중 하나로 끌어 결과를 변경합니다.
    
    ![도시 이름 목록을 그룹화한 발음별 그룹화 대화 상자입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_fuzzy_slider2.png)
    
    보다 엄격한 임계값을 설정하려면 슬라이더를 왼쪽으로 이동합니다.그러면 일치하는 항목이 줄어들고 더 적은 그룹이 만들어집니다.보다 느슨한 임계값을 설정하려면 슬라이더를 오른쪽으로 이동합니다.그러면 일치하는 항목이 늘고 더 많은 그룹이 만들어집니다.
4. 완료를 클릭하여 변경 내용을 저장합니다.

## 이 섹션의 다른 문서