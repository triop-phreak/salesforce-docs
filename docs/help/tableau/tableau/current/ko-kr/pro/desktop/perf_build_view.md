---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7802bf449d73f347adf5bb1d43e557fc0da80af864345bc4c4f8435b70454ad4
title: 성능을 고려한 뷰 작성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/perf_build_view.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/perf_build_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1f6efa98140c6a942acae5f20a856ef538f16110666847ff82c1dd4b03152375
description: Design for performance while building a view in Tableau.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 성능을 고려한 뷰 작성

데이터에 연결하고 데이터 원본을 설정했습니다. 다음 단계는 Tableau에서 뷰를 작성하는 것입니다. 통합 문서를 작성할 때 몇 가지 사항에 주의하면 작성하는 동안뿐 아니라 만들어진 후에도 통합 문서 성능이 향상됩니다.

## Describe 필드를 사용하여 데이터 파악

차원을 행 선반에 끌어 놓아 데이터를 시각적으로 확인하려면 Tableau가 데이터를 가장 느린 비주얼리제이션 중 하나인 크로스탭으로 렌더링해야 합니다. 이렇게 하는 대신 Describe 필드 옵션을 사용하십시오. 데이터 패널에서 필드를 마우스 오른쪽 단추로 클릭하여 데이터 원본이 제공하는 데이터 유형 설명과 차원 멤버 샘플을 확인하십시오.

## 통합 문서를 적당한 크기로 유지

통합 문서에 포함된 워크시트와 데이터 원본의 수가 적을수록 통합 문서 실행 속도가 빨라집니다. 복잡한 주제를 탐구할 때 모든 데이터를 단순한 형태의 단일 통합 문서에 배치하려 한다면 다시 생각하십시오. 새 뷰를 추가하고 쿼리를 추가하게 되면 통합 문서가 눈에 띄게 느려집니다. 통합 문서의 범위가 확장될수록 성능이 느려진다면 통합 문서를 여러 개의 파일로 나누는 것이 좋습니다.

## 자동 업데이트 해제

선반에 필드를 배치하면 Tableau에서 자동으로 데이터를 쿼리하여 뷰를 생성합니다. 조밀한 데이터 뷰를 만드는 경우 쿼리에 오랜 시간이 걸리고 시스템 성능이 급격히 저하될 수 있습니다. 이 경우 뷰를 작성하는 동안 Tableau에서 쿼리를 해제할 수 있습니다. 결과를 확인할 준비가 되면 다시 쿼리를 설정할 수 있습니다. 자세한 내용은 [자동 업데이트를 해제하여 성능 개선](https://help.tableau.com/current/pro/desktop/ko-kr/queries_autoupdates.htm)를 참조하십시오.

## 경고 확인

많은 멤버가 포함된 큰 차원을 선반에 배치하려고 하면 성능 경고 대화 상자가 표시됩니다. 이 대화 상자는 아래 그림에 표시된 대로 네 가지 선택 사항을 제공합니다. 모든 멤버를 추가하도록 선택하면 성능이 훨씬 저하될 수 있습니다.

![선반에 추가된 멤버 수가 권장 최대값을 초과할 경우의 경고 메시지이며, 필터링한 다음 추가할 수 있는 옵션이 하이라이트되어 있습니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/wwd_warning.png)

테이블에 너무 많은 패널을 만들려고 하면 경고가 표시될 수 있습니다. 이 경우 요청된 테이블에 "권장 최대 패널 수보다 많은 패널이 포함되어 있다"는 경고가 나타납니다. 이러한 뷰는 그리 유용하지 않기 때문에 표시되는 패널 수가 권장 패널 수를 넘지 않도록 하는 것이 좋습니다.