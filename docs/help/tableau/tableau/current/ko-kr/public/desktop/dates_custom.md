---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 91c9298b0361e439c00bd33900e60a27e609e14d7c012d8a57f3186e756661f9
title: 사용자 지정 날짜
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/dates_custom.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/dates_custom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a69c64dddf486827f3e7f70293e2e6843a68ce6f277a5c3f8fd879d53cc0daf9
description: Create custom dates using DATEPART or DATETRUNC to work at a specific date level.
products:
  - Tableau Desktop
  - Tableau Public
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사용자 지정 날짜

항상 특정 수준의 날짜를 사용하거나 구간차원 또는 잘린 날짜를 기준으로 하는 계산을 만들려는 경우 사용자 지정 날짜가 유용할 수 있습니다.

데이터 패널에서 사용자 지정 날짜를 만들거나 `DATEPART` 또는 `DATETRUNC` 함수를 사용하여 계산을 작성합니다.

1. 데이터 패널에서 날짜 필드를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 만들기 > 사용자 지정 날짜 만들기를 선택합니다.
2. 세부 정보 목록에서 원하는 수준을 선택합니다.
3. 사용자 지정 날짜를 불연속형(날짜 부분)으로 할지, 아니면 연속형(날짜 값)으로 할지를 지정합니다.
    
    ![분기별 세부 정보 옵션이 있고 사용자 지정 날짜 필터를 만들기 위한 인터페이스입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/customdate1.png)
4. 선택 사항: 필드에 고유한 이름을 입력합니다.
5. 작업을 마쳤으면 확인을 클릭합니다.

이 방법으로 만든 사용자 지정 날짜는 데이터 패널에 새 필드로 나타납니다.

## 예 - 열 머리글을 월, 일, 연도로 형식 지정

이 예에서는 샘플 – 슈퍼스토어 데이터 원본을 사용합니다.

1. \[Order Date\]를 열로 끌어 옵니다.
2. Sales를 행으로 끌어옵니다.
3. 열 선반에서 \[Order Date\]를 마우스 오른쪽 단추로 클릭하고 기타 > 사용자 지정을 선택합니다.
4. 사용자 지정 날짜 대화 상자의 세부 정보 드롭다운 목록에서 월/일/연도를 선택합니다.

이제 뷰에 올바른 형식의 열 머리글이 생성됩니다.

![2011년 1월 4일부터 2011년 2월 2일까지의 매출 추세를 나타낸 라인 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/month_day_year.png)