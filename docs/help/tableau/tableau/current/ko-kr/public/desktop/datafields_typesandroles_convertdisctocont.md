---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8f2f11a98a6e1026cfd4a73b87ea444f10da8e0b255f06b13726dcd9eb924bf7
title: 불연속형과 연속형 간에서 필드 변환
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/datafields_typesandroles_convertdisctocont.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/datafields_typesandroles_convertdisctocont.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0021b19bba1c58171ab2a8423b2597984e7be558ca66cda56f2f27a193b3c5d7
description: Convert measures and date fields between discrete and continuous in Tableau.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 불연속형과 연속형 간에서 필드 변환

측정값을 불연속형에서 연속형으 변환하거나 연속형에서 불연속형으로 변환할 수 있습니다. 날짜 차원 및 다른 숫자 차원을 연속형이나 불연속형으로 변환할 수 있습니다. 연속형 및 불연속형 필드에 대한 자세한 내용은 [차원 및 측정값, 파란색 및 녹색](https://help.tableau.com/current/public/desktop/ko-kr/datafields_typesandroles.htm)을 참조하십시오.

[측정값을 차원으로 변환](https://help.tableau.com/current/public/desktop/ko-kr/datafields_typesandroles_convertdimtomeas.htm)할 수도 있습니다.

## 측정값 변환

측정값을 불연속형에서 연속형으 변환하거나 연속형에서 불연속형으로 변환할 수 있습니다. 필드를 클릭하고 불연속형 또는 연속형을 선택합니다. 필드는 연속형인 경우 녹색으로, 불연속형인 경우 파란색으로 표시됩니다.

데이터 패널의 측정값인 경우 필드를 마우스 오른쪽 단추로 클릭하고 불연속형으로 변환 또는 연속형으로 변환을 선택합니다. 그에 따라 필드 색상이 변합니다.

## 날짜 필드 변환

날짜 필드를 연속형과 불연속형 간에서 변환할 수 있습니다. 불연속형 날짜는 레이블 역할을 하며 연속형 날짜에는 측정값과 유사한 축이 포함됩니다.

뷰에서 날짜 필드를 클릭하고 상황에 맞는 메뉴의 옵션 중 하나를 선택하여 필드를 불연속형에서 연속형으로 변환하거나 연속형에서 불연속형으로 변환합니다.

데이터 패널의 날짜 필드를 변환하려면, 즉 필드를 뷰에 끌어 놓을 때 기본 결과를 결정하려면 필드를 마우스 오른쪽 단추로 클릭하고 불연속형으로 변환 또는 연속형으로 변환을 선택합니다.

## 필드 놓기 대화 상자 사용

일부 사용 사례에서는 작업 속도를 높이기 위해 데이터 패널에서 뷰로 필드를 마우스 오른쪽 단추로 클릭하여 끌어올 수 있습니다(Mac의 경우 Option 키를 누른 채 끌어오기). 이렇게 하면 다양한 형태의 필드가 있는 필드 놓기 대화 상자가 열립니다. 사용할 수 있는 옵션은 끌어오는 필드의 데이터 유형에 따라 달라집니다. 이 대화 상자의 주 목적은 집계를 선택하는 것이지만, 차원에서 측정값으로 변경하거나 연속형과 불연속형 중에서 선택하는 옵션을 제공할 수도 있습니다.

![](/tableau/current/ko-kr/public/desktop/ko-kr/Img/dropfield_string.png "문자열 차원에 대한 필드 놓기 대화 상자")

사용할 옵션을 선택하고 확인을 클릭하여 끌기 동작을 완료합니다.