---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6f7e84f0b84836c2de58524e0a157544c7fd7698d25f29abb8aa6b61962077fd
title: 테이블 구조 정의
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/formatting_tableoptions.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/formatting_tableoptions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 426453fa42babad1d0d8b743acfc039a45e234296a8e6eaeb0cb7d2c873a5410
description: Define table structure including aspect ratio, number format, and row/column attributes.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 테이블 구조 정의

표준 서식 지정 외에도 테이블 구조를 정의하는 다른 몇 가지 설정이 있습니다. 분석 > 테이블 레이아웃 > 고급을 선택하여 테이블 옵션 대화 상자를 열고 이러한 설정을 수정할 수 있습니다. 여기서 가로 세로 비율, 기본 숫자 형식, 행 및 열 특성, 뷰 맨 아래에 있는 레이블의 기본 레이블 방향을 지정할 수 있습니다. 이러한 설정은 전체 뷰에 적용되지만 서식 패널을 사용하여 일부 설정을 재정의할 수 있습니다.

## 가로 세로 비율 설정  

가로 세로 비율이란 패널 너비와 패널 높이의 비율을 나타냅니다. 가로 세로 비율을 특정 값으로 제한하거나 제한하지 않을 수 있습니다. 제한되지 않는 축 범위는 축의 길이가 동일하지 않아도 되므로 유용할 수 있습니다.

행 또는 열의 크기를 수동으로 조정할 때마다 가로 세로 비율의 제한이 없습니다. 가로 세로 비율 설정은 행 및 열 선반에 모두 연속형 축이 포함된 뷰에만 적용됩니다. 주격 축은 가로 세로 비율 설정의 영향을 받지 않습니다.

## 기본 숫자 형식 설정  

뷰의 숫자에 대해 기본적으로 표시할 소수 자릿수를 정의할 수 있습니다. 자동을 선택하면 필드의 데이터를 기준으로 소수 자릿수가 자동 결정됩니다. 수동을 선택한 경우 소수점 이하 최대 16자리까지 표시할 수 있습니다.

## 행 특성 설정  

다음과 같은 행 특성 중에서 선택합니다.

- 최대 행 레이블 수준: 동일한 수준의 머리글이 결합되기 전에 행 선반에 추가할 수 있는 필드 수를 결정합니다.
    
    ![테이블 속성을 설정하기 위한 옵션이 있는 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/definetables_table-dialog3.png)
    
    예를 들어, 최대 행 레이블 수준을 3으로 설정하고 행 선반에 5개의 불연속형 필드를 배치하는 경우 첫 번째, 두 번째 및 세 번째 행 머리글이 동일한 머리글에 쉼표로 구분되어 나타납니다(같은 머리글 수준에서 결합됨).
    
    ![고객 이름, 시/도, 시(도시), 우편 번호를 표시하는 테이블입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/definetables_combined-row-labels.png)
    
    이 예의 경우 Customer Name(고객 이름), Region(지역), State(시/도), City(시(도시)) 및 Postal Code(우편 번호)가 행 선반에 있는 5개의 불연속형 필드입니다. 최대 행 레이블 수준이 3으로 설정되어 있습니다. 결과 뷰에서 Customer Name(고객 이름)이 첫 번째 열에서 Region(지역) 및 State(시/도)와 결합됩니다.
- 최대 가로 행 레이블 수준: 테이블이 뷰에 맞지 않는 경우 머리글이 자동으로 가로 방향이 아니라 세로 방향으로 지정되기 전에 행 선반에 배치할 수 있는 필드 수를 결정합니다.

## 열 특성 설정  

다음과 같은 열 특성 중에서 선택합니다.

- 최대 열 레이블 수준: 레이블이 결합되기 전에 열 선반에 배치할 수 있는 필드 수를 결정합니다. 예를 들어, 최대 열 레이블 수준을 8로 설정하고 열 선반에 9개의 불연속형 필드를 배치하는 경우 첫 번째와 두 번째 열 머리글이 동일한 머리글에 쉼표로 구분되어 나타납니다(같은 머리글 수준에서 결합됨).
- 세로 축이 있을 때 뷰 하단에 가장 안쪽 수준 표시: 뷰에 세로 축이 추가되면 뷰 맨 아래(맨 위 아님)에 열 머리글의 가장 안쪽 수준이 표시됩니다.
- 뷰 하단의 기본 레이블 방향: 뷰 맨 아래의 레이블이 기본적으로 가로 또는 세로 방향으로 지정할지를 결정합니다. 키보드에서 Ctrl+L(Mac의 경우 Command- L)을 눌러 가로 옵션과 세로 옵션을 전환할 수 있습니다.