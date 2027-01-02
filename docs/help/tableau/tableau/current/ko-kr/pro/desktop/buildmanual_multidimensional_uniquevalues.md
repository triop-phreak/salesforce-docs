---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6a1c61327730c768a8c547cd14aa4fb59dc825442e0aad6bea3018576f281281
title: 고유 값 정의
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/buildmanual_multidimensional_uniquevalues.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/buildmanual_multidimensional_uniquevalues.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7ca241588e0733b2b2094698f029b438973ab3270f30170c59824a20cb493b28
description: Understand how Tableau distinguishes duplicate member names in cube data sources by qualification.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 고유 값 정의

**참고**: 다음은 특정 다차원(큐브) 데이터 원본에만 적용됩니다.

Tableau에서 뷰를 작성할 때 동일한 이름의 다중 멤버가 필드에 포함되는 경우가 있습니다. 예를 들어 수년 동안의 월별 평균 수익을 표시하는 뷰가 있을 수 있습니다. 각 연도마다 한 번씩 2월이 여러 번 표시됩니다.

![각 연도마다 한 번씩 2월이 라인 차트에서 두 번 나타납니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/wwd_uniquevalues1.png)

2월이란 이름이 반복되지만 각 2월 인스턴스를 유사하거나 고유한 인스턴스로 간주할 수 있습니다. 유사 인스턴스로 간주하는 경우 연도 필드를 색상으로 이동하면 해당 인스턴스가 동일한 열에 표시됩니다. 그러나 고유 인스턴스로 간주하는 경우 두 개의 다른 값으로 처리됩니다.

![하나는 라인이 겹치고 고유하지 않은 월 값을 포함하고, 다른 하나는 개별 라인이 있고 고유한 월 값을 포함하는 두 개의 라인 차트입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/unique_values3.png)

일반적으로 앞서 설명한 예제와 같이 날짜 및 시간 필드 내의 반복 이름은 유사 인스턴스로 간주해도 되지만 Customer Name 필드에 반복 이름이 있는 경우 두 고객을 동일한 사람으로 간주하면 안 됩니다.

Tableau에서 반복 값이 고유한지 확인하는 방법을 정의하려면 데이터 패널에서 차원을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 고유 값의 상황에 맞는 메뉴에서 다음 중 하나를 선택합니다.

- 키 기준: 각 멤버는 데이터베이스가 설정될 때 시스템 관리자가 부여한 키에 따라 고유한 것으로 간주됩니다. 이름이 같아도 키가 다른 멤버는 고유 값으로 처리됩니다.
- 이름 기준: 멤버 이름을 기준으로 각 멤버가 고유 인스턴스로 간주됩니다. 키에 관계없이 이름이 같은 멤버는 동일한 것처럼 처리됩니다.

기본적으로 고유한 날짜 및 시간 값은 이름 기준으로 확인되고 다른 모든 값은 키 기준으로 확인됩니다.