---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dc4d04b5e57901f4a0f07511973939e1c3dad84b11a5c39685a2b53fdd23b619
title: 연속형 날짜
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/dates_continuous.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/dates_continuous.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f701fa53fd1e05db24351f0f3e970736a7695778a3e212c113b1da0eddfd1c61
description: Understand continuous dates that create an axis, versus discrete date parts that create labels.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 연속형 날짜

기본적으로 날짜는 불연속형 필드로 뷰에 표시됩니다. 날짜 부분(예: 연도 또는 월)은 다른 불연속형 필드처럼 사용할 수 있으며 뷰에서 레이블을 만들 수 있습니다.

그러나 선택한 경우 날짜를 연속형으로 변경할 수 있습니다. 날짜 부분 대신 날짜 잘림(예: 2020년 3월 또는 25/03/2022)을 사용하려면 필드의 컨텍스트 메뉴에서 연속형 날짜 옵션 중 하나를 선택합니다. 연속형 날짜는 뷰에서 축을 만듭니다.

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td>불연속형 날짜 부분</td><td>연속형 날짜 잘림</td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/date_level_date_part.png" alt="연도, 분기, 월, 일 등의 날짜 옵션이 하이라이트된 드롭다운 메뉴입니다."></td><td><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/date_level_date_value.png" alt="연도, 분기, 월, 주 번호, 일 등의 날짜 값이 하이라이트된 드롭다운 메뉴입니다."></td></tr></tbody></table>

## 기본값 변경

기본적으로 지정된 날짜 필드를 연속형으로 설정하려면 데이터 패널에서 필드를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 연속형으로 변환을 선택합니다. 필드가 녹색으로 바뀌고 뷰에서 사용될 때 연속형 날짜로 기본 설정됩니다. 다시 불연속형으로 되돌리려면 데이터 패널에서 필드를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 불연속형으로 변환을 선택합니다.

## 참고 항목

연속형 또는 불연속형 필드를 사용하는 경우의 영향에 대한 자세한 내용은 [차원 및 측정값, 파란색 및 녹색](https://help.tableau.com/current/public/desktop/ko-kr/datafields_typesandroles.htm)을 참조하십시오.