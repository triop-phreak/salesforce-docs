---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 95f905d319ff19855d266d0a770a4069a6e0df74da70e580c68bc68a0d7ffca5
title: 배경 이미지 좌표 찾기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/bkimages_coordinates.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/bkimages_coordinates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cec00b36922220ce32f201cb7748964fddd203584804f9d8e0bd1e8caa5ae02f
description: Plot data points on a background image by creating an X/Y coordinate table and joining it to your data.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 배경 이미지 좌표 찾기

많은 시나리오에서 데이터를 Tableau 맵 대신 배경 이미지에 매핑해야 합니다. 이 문서에서는 데이터 요소를 배경 이미지에 차트로 표시하는 방법을 설명합니다.

이 프로세스는 다음과 같은 여러 단계로 구성됩니다.

1. 데이터 원본에서 X축과 Y축에 대한 테이블을 만듭니다.
2. Tableau Desktop에서 데이터 원본에 연결하고 좌표 테이블을 나머지 데이터와 조인합니다.
3. 배경 이미지를 가져와 뷰를 작성합니다.
4. 배경 이미지의 지점에 주석을 추가합니다.
5. 데이터 원본의 좌표 테이블에 좌표를 추가합니다.
6. Tableau에서 데이터 원본을 새로 고칩니다.

## 1단계: 좌표 테이블 만들기

데이터 원본에서 고유 마크를 식별하는 열이 포함된 테이블을 만듭니다. 이 예제에는 세 개의 열이 있습니다.

- 첫 번째 열은 각 마크의 고유 식별자를 유지합니다.
- 다른 두 열은 X축과 Y축에 대한 데이터입니다.

열을 만든 후 새 좌표 테이블을 원래 데이터 원본에 조인합니다. 조인은 원래 데이터 원본과 좌표 테이블 모두에서 사용되는 고유 식별자(단일 마크를 나타내는 식별자)에 기반합니다.

1. 배경 이미지에 적합한 눈금을 선택합니다. 이미지가 높이에 비해 옆으로 긴 경우 X: 0-100 및 Y: 0-50을 사용합니다.
2. 이 예제의 경우 Excel의 Tableau 리포지토리에서 Sample Superstore Excel 파일을 열고 새 시트 탭을 선택합니다.
3. 새 탭에서 테이블에 고유 식별자 중 하나와 두 눈금에 대해 선택한 X 및 Y 끝점을 포함하는 행 하나를 배치합니다.
    
    이 경우 **Product Sub-category**가 Sample Superstore의 열이며 해당 멤버 중 하나가 **Tables**입니다. 배경 이미지의 눈금 때문에 **X** 끝점은 **100**이고, **Y** 끝점은 **50**입니다.
    
    ![제품 하위 범주에 대한 정보가 표시된 테이블입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/BackgroundImage1_1.png)
4. 탭 이름을 **Coords**로 변경하고 파일을 저장합니다.

## 2단계: 좌표 테이블에 연결

1. 새 Tableau 통합 문서에서 **데이터에 연결**을 선택합니다.
2. **데이터에 연결** 대화 상자에서 **Microsoft Excel**을 선택한 후 **다음**을 클릭합니다.
3. 데이터 원본 페이지에서 다음을 수행합니다.

- Orders 시트를 조인 영역으로 끕니다.
- Coords 시트를 조인 영역으로 끕니다.
- 조인 아이콘을 클릭하여 기존 조인을 수정합니다.
- 나타나는 조인 대화 상자에서 **왼쪽**을 선택한 다음 **데이터 원본** 열에서 **Product Sub-Category**를 선택하고 **Coords** 열에서 **Product Name (Coords)**를 선택합니다.
    
    ![Product Sub-Category(제품 하위 범주)와 Product Name (Coords)(제품 이름(좌표))에 대해 왼쪽 조인을 사용하는 조인 테이블입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/BackgroundImage13_1.png)

5. 조인 대화 상자를 닫은 다음 시트 탭을 선택하여 워크시트로 이동합니다.

## 3단계: 배경 이미지 가져오기

1. 새 워크시트에서 **맵** > **배경 이미지** > **샘플 – 슈퍼스토어**를 선택합니다. 그러면 배경 이미지 대화 상자가 열립니다.
2. **배경 이미지** 대화 상자에서 **이미지 추가**를 클릭합니다.
3. **배경 이미지 추가** 대화 상자에서 파일을 찾아 선택합니다.
4. **X 필드**의 경우 목록에서 **X**를 선택합니다.
    
    **참고:** 목록에 X 필드가 나타나지 않는 경우 X 필드를 연속형 숫자가 되도록 변경해야 한다는 의미입니다.  
      
    필드를 숫자가 되도록 변경하려면 데이터 패널에서 **X** 필드를 마우스 오른쪽 단추로 클릭하고 **데이터 유형 변경** > **숫자(정수)**를 선택합니다. 필드를 연속형이 되도록 변경하려면 데이터 패널에서 **X** 필드를 마우스 오른쪽 단추로 클릭하고 **연속형으로 변환**을 선택합니다.  
      
    **Y** 필드에 대해 이러한 단계를 반복합니다.
5. **오른쪽** 텍스트 상자에 **100**을 입력합니다(100은 좌표 테이블에서 사용한 숫자).
6. **Y 필드**의 경우 목록에서 **Y**를 선택합니다.
7. **위쪽** 텍스트 상자에 **50**을 입력합니다(50은 좌표 테이블에서 사용한 숫자). 올바른 텍스트 상자에 입력하는지 확인합니다.
    
    ![배경 이미지 추가 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/BackgroundImage3_1.png)
8. **확인**을 클릭한 다음 **배경 이미지** 대화 상자에서 **확인**을 클릭합니다. (**배경 이미지** 대화 상자에서 **유효** 설정의 **아니요**는 무시합니다.)

## 4단계: 좌표 구하기

1. 데이터 패널에서 **X**를 **열** 선반으로 끌고 **Y**를 **행** 선반으로 끕니다.
2. **열** 선반에서 **X**를 마우스 오른쪽 단추로 클릭하고 **차원**을 선택합니다.
3. **행** 선반에서 **Y**를 마우스 오른쪽 단추로 클릭하고 **차원**을 선택합니다.
    
    **참고:** 이 단계는 X 및 Y 필드를 Tableau에 측정값으로 가져온 경우에만 필요합니다.
    
    뷰에 배경 이미지가 나타납니다.
    
    ![배경 이미지가 있는 대시보드입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/BackgroundImage4_1.png)
4. X축을 마우스 오른쪽 단추로 클릭하고 **축 편집**을 선택합니다.
    
    ![드롭다운 메뉴의 축 편집 옵션입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/BackgroundImage5_0_0.png)
5. **축 편집** 대화 상자에서 **고정**을 선택한 다음 **시작** 텍스트 상자에 **0**을 입력하고, **끝** 텍스트 상자에 **100**을 입력합니다.
6. **확인**을 클릭합니다.
7. Y축을 마우스 오른쪽 단추로 클릭하고 **축 편집**을 선택합니다.
8. **축 편집** 대화 상자에서 **고정**을 선택한 다음 **시작** 텍스트 상자에 **0**을 입력하고, **끝** 텍스트 상자에 **50**을 입력합니다.
9. **확인**을 클릭합니다.
    
    이제 축이 0부터 시작합니다.
    
    ![평면도의 배경 이미지입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/BackgroundImage7_1.png)
10. 이미지에서 좌표를 구하려는 위치를 마우스 오른쪽 단추로 클릭하고 **주석 추가** > **지점**을 선택합니다.
    
    뷰의 마크 또는 지점에 주석을 추가하는 것에 대한 자세한 내용은 Tableau 도움말에서 [주석 추가](https://help.tableau.com/current/public/desktop/ko-kr/annotations_annotations_add.htm) 항목을 참조하십시오.
    
    ![지점이나 영역에 주석을 추가하는 옵션이 있는 드롭다운 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/BackgroundImage8_1.png)
11. **주석 편집** 대화 상자에서 **확인**을 클릭합니다.
12. 주석을 추가하려는 각 지점에서 10단계와 11단계를 반복합니다.
    
    좌표가 배경 이미지에 설명선으로 나타납니다. 설명선을 더 나은 표시 위치로 이동할 수 있습니다. 설명선을 클릭하고 끄십시오. 크기 핸들 중 하나를 끌어 설명선 크기를 조정할 수도 있습니다. 좌표점을 클릭하고 화살표 머리를 끌어 새 위치로 이동할 수 있으며, 설명선의 좌표가 새 위치를 반영하여 변경됩니다.
    
    ![평면도의 좌표를 하이라이트하는 빨간색 사각형입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/BackgroundImage10_1.png)
13. 다음과 같은 좌표를 샘플 – 슈퍼스토어 Excel 파일의 Coords 시트에 추가하고 변경 내용을 저장합니다.
    
    ![제품 하위 범주와 해당 X, Y 값이 표시된 테이블입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/BackgroundImage11_1.png)
14. Tableau에서 **데이터** > **샘플 – 슈퍼스토어** > **새로 고침**을 선택합니다.
    
    새로 고친 뷰는 좌표 위치에 마크를 표시합니다.
    
    설명선을 계속 표시하지 않으려면 설명선을 선택하여 배경 이미지에서 제거할 수 있습니다.
    
    ![네 개의 파란색 점에 좌표가 표시된 평면도입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/BackgroundImage12_1.png)

## 기타 사항

크기 선반에 다른 측정값을 배치하고 마크 카드의 색상에 차원이나 측정값을 배치해 보십시오. 고유한 사용자 지정 모양을 추가합니다. 이 뷰와 다른 분석 사이에 동작을 만들어 강력하고 고유한 분석을 개발합니다.

X 및 Y 눈금을 숨기려면 열 또는 행 선반에서 관련 필드를 마우스 오른쪽 단추로 클릭하고 **머리글 표시**를 선택 취소합니다.

## 참고 항목

- [뷰에서 배경 이미지 사용](https://help.tableau.com/current/public/desktop/ko-kr/bkimages.htm)
- [Tableau의 맵 및 지리적 데이터 분석](https://help.tableau.com/current/public/desktop/ko-kr/maps.htm)