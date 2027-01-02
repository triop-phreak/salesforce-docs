---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f861b0093aad5291548082f609ddc29de992295d0cb74c01296fdb082c9c9bbd
title: 요약 카드
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/inspectdata_summary.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/inspectdata_summary.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 23c18c69bced24ca056272abe5e32c2710ba0962b87695284cec85bdd83d17bd
description: Use the Summary Card to see quick statistics about a selection or data source.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 요약 카드

카드 표시/숨기기 툴바 메뉴 ![카드 표시/숨기기 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/worksheet_windows.png)에 있는 요약 카드를 사용하면 선택 내용이나 전체 데이터 원본에 대한 정보를 빠르게 볼 수 있습니다.

뷰에서 데이터를 선택하면 선택 항목 내의 데이터에 대해서만 정보를 표시하도록 요약 카드가 업데이트됩니다.

![분산형 차트와 요약을 보여주고 있으며, 5개의 마크가 선택되어 있습니다. 이 분산형 차트의 두 번째 버전은 해당 5개 마크에 대한 요약만을 보여줍니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/viewmarks_11.png)

기본적으로 요약 카드에는 뷰에 있는 데이터에 대한 합계, 평균, 최소값, 최대값 및 중앙값이 표시됩니다. 데이터 요소의 현재 선택 내용에 대해 이 값을 표시하도록 요약 카드 값이 업데이트됩니다. 평균은 모든 관련 값의 합계를 구한 다음 총 값 수로 나눠 계산합니다. 가장 낮은 값에서 가장 높은 값으로 값을 정렬한 후 중간 값을 선택하여 중앙값이 계산됩니다. 카드 맨 위의 카운트 값은 뷰 또는 선택 내용의 마크 개수를 나타냅니다.

요약 카드의 드롭다운 메뉴를 사용하여 추가 통계를 표시할 수 있습니다.

- **표준 편차**
    
    데이터 자체와 동일한 단위로 측정되고 평균 주위로 확산된 데이터 측정값입니다. 샘플 표준 편차는 모집단 표준 편차의 편향된 추정값이며 약간 정정됩니다. 이 표준 편차는 정정을 포함합니다.
- **1사분위**
    
    다른 사분위수에서 확산에 대한 강력한 측정값을 제공하는 데 일반적으로 사용되는 위치에 대한 측정값입니다. 이 경우 강력은 이상값에 표준 편차만큼 민감하지 않음을 의미합니다. 1사분위는 25번째 백분위수이며 일반적으로 상자 그림에서 아래쪽 선입니다.
- **3사분위**
    
    다른 사분위수에서 확산에 대한 강력한 측정값을 제공하는 데 일반적으로 사용되는 위치에 대한 측정값입니다. 이 경우 강력은 이상값에 표준 편차만큼 민감하지 않음을 의미합니다. 3사분위는 75번째 백분위수이며 일반적으로 상자 그림에서 위쪽 선입니다.
- **왜도**
    
    한쪽으로 극한인 값을 가지는 데이터 경향의 측정값입니다. 왜도가 양수이면 값이 오른쪽으로 극한임을 의미하고 왜도가 음수이면 값이 왼쪽으로 극한임을 의미합니다.
- **초과 첨도**
    
    정규 분포보다 더 많은 극한 또는 외부 값을 가지는 데이터 경향의 측정값입니다. 정규 분포의 첨도가 3이므로 이 값은 첨도에서 3을 뺀 값입니다.