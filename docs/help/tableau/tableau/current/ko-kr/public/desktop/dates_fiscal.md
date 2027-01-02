---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6ec95d8138f144dca95284717c81dbda1c0a3d03f6739438edf066289d712960
title: 회계 날짜
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/dates_fiscal.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/dates_fiscal.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 19c52eaf83a7b412650f0221198f53178fa6c1abc6d16101377856dbda04f1af
description: Display dates using fiscal-year equivalents by setting a fiscal year start month on the data source.
products:
  - Tableau Desktop
  - Tableau Public
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 회계 날짜

경우에 따라 날짜 필드를 조직의 회계 연도 항목으로 표현해야 할 때가 있습니다. 달력의 1년은 1월 1일부터 12월 31일까지지만 조직의 회계 연도는 다른 달에 시작할 수 있습니다. 예를 들어 회사의 회계 연도가 6월 1일부터 5월 31일까지일 수도 있습니다. 이러한 경우 뷰에서 일부 날짜 값을 달력 값이 아닌 회계 연도에 해당하는 값(회계 연도, 회계 분기 및 회계 주 번호)을 사용하여 적절하게 표시해야 합니다.

데이터 원본의 회계 연도 시작 월을 설정하려면 다음 단계를 수행합니다.

1. 데이터 패널에서 데이터 원본을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하여 날짜 속성 대화 상자를 엽니다.
2. 회계 연도 시작 필드를 적절한 월로 설정합니다.

각 날짜 차원에 대해 회계 연도 시작 월을 따로 설정합니다. 데이터 패널에서 날짜 차원을 마우스 오른쪽 단추로 클릭(Mac에서는 Ctrl-클릭)하고 기본 속성 > 회계 연도 시작을 선택합니다.

날짜 차원의 지정된 수준이 회계 달력 사용에 의해 영향을 받는지 여부는 사례마다 다릅니다.

<table class="table--plain"><thead><tr><th>날짜 수준</th><th>회계 기간으로 변환 시</th></tr></thead><tbody><tr><td>연도</td><td>회계 연도가 반영됩니다. 예를 들어 <span class="uicontrol">회계 연도 시작</span>이 4월로 설정되어 있으면 2004년 6월 1일 날짜의 연도는 FY 2005로 표시됩니다.</td></tr><tr><td>분기</td><td><p>분기에 회계 분기가 반영됩니다. 예를 들어 <span class="uicontrol">회계 연도 시작</span>이 4월로 설정되어 있으면 2004년 6월 1일 날짜의 분기는 Q1로 표시됩니다.</p></td></tr><tr><td>월</td><td>동작이 변경되지 않습니다. 월이 회계 월과 같습니다.</td></tr><tr><td>일</td><td>동작이 변경되지 않습니다. 일이 회계 일과 같습니다.</td></tr><tr><td>시간</td><td>동작이 변경되지 않습니다. 시간이 회계 시간과 같습니다.</td></tr><tr><td>분</td><td>동작이 변경되지 않습니다. 분이 회계 분과 같습니다.</td></tr><tr><td>초</td><td>동작이 변경되지 않습니다. 초가 회계 초와 같습니다.</td></tr><tr><td>주 번호</td><td><p>주 번호에 회계 주 번호가 반영됩니다. 예를 들어 <span class="uicontrol">회계 연도 시작</span>이 4월로 설정되어 있으면 2004년 4월 1일 날짜의 주 번호는 1로 표시됩니다.</p></td></tr><tr><td>요일</td><td>동작이 변경되지 않습니다. 요일이 회계 요일과 같습니다.</td></tr><tr><td>MM/YYYY</td><td>동작이 변경되지 않습니다. 이 날짜 형식은 회계 연도가 할당된 경우에도 항상 달력 날짜를 표시합니다.</td></tr><tr><td>M/D/Y</td><td>이 날짜 형식은 회계 연도가 할당된 경우에도 항상 달력 날짜를 표시합니다.</td></tr></tbody></table>

회계 달력이 사용 중임을 명시적으로 나타내는 유일한 날짜 수준은 연도 및 분기 수준입니다. 특히, 회계 연도 및 분기는 FY 접두사를 사용하여 표시됩니다. 그러나 회계 월이나 주 번호의 경우 특별한 회계 마크가 표시되지 않습니다.

지정된 임의 날짜 차원에 대한 회계 연도 지정은 Tableau 통합 문서의 해당 필드에 모두 적용됩니다. 회계 날짜는 관계형 데이터 원본의 차원에만 적용할 수 있습니다.

회계 연도 형식은 연도 또는 연도와 분기를 포함하는 모든 날짜 형식에 적용됩니다. 특히 사용자 지정 날짜 형식을 적용하고 'y' 및 'q' 자리 표시자만 사용하는 경우 `FY` 가 각 연도 앞에 추가됩니다.

## 날짜 수준

날짜 차원에 회계 달력을 사용하면 뷰에 표시되는 다음 날짜 부분 및 잘림만 회계 달력에 반영됩니다.

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td><b>날짜 부분 또는 잘림</b></td><td><b>회계 달력 사용 시</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>연도 날짜 부분</td><td><span class="uicontrol">회계 연도 시작</span>이 4월로 설정되어 있으면 2004년 6월 1일 날짜의 연도는 FY 2005로 표시됩니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>분기 날짜 부분</td><td><span class="uicontrol">회계 연도 시작</span>이 4월로 설정되어 있으면 2004년 6월 1일 날짜의 분기는 Q1로 표시됩니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>주 번호 날짜 부분</td><td><span class="uicontrol">회계 연도 시작</span>이 4월로 설정되어 있으면 2004년 4월 1일 날짜의 주 번호는 1로 표시됩니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>연도 날짜 잘림</td><td><span class="uicontrol">회계 연도 시작</span>이 5월로 설정되어 있으면 2004년 6월 1일 날짜는 2004년 5월 1일로 표시됩니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>분기 날짜 잘림</td><td><span class="uicontrol">회계 연도 시작</span>이 7월로 설정되어 있으면 2004년 6월 1일 날짜는 2004년 4월 1일로 표시됩니다.</td></tr></tbody></table>