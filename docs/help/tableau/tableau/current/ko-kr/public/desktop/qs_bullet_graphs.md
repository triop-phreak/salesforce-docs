---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7849d12bb4cec38922854ed267d46f99cca71467ad535b0bb80b9bf1b0ab0a35
title: "빠른 시작: 불릿 그래프"
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/qs_bullet_graphs.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/qs_bullet_graphs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 83caeb3ba4d9a55a1641172d4cca5e7b6f61165df23db9bd80fafdcaa34ba8a8
description: "Quick start: build a bullet graph to compare a measure against reference lines."
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 불릿 그래프 작성

불릿 그래프는 대시보드 계기와 측정기를 교체하기 위해 개발된 막대 그래프의 변형입니다. 불릿 그래프는 주 측정값의 성과를 하나 이상의 다른 측정값과 비교할 때 유용합니다. 이는 막대를 형성하는 하나의 측정값과, 분포 대역이 있는 참조선으로 표현되는 두 번째 측정값으로 구성됩니다. 불릿 그래프를 구성하거나 읽는 방법에 대한 자세한 내용은 Tableau 웹 사이트에서 [불릿 그래프](https://www.tableau.com/ko-kr/chart/what-is-bullet-graph)를 참조하십시오. 아래는 국내 관광과 해외 관광을 비교하여 보여 주는 단일 불릿 그래프입니다.

불릿 그래프의 기본 구성 요소는 다음과 같습니다.

- **마크 유형**: 막대(또는 자동)
- **열 선반**: 첫 번째 측정값
- **행 선반**: 차원
- **세부 정보** 및 **분포 대역이 있는 참조선**: 두 번째 측정값

불릿 그래프를 만들려면 다음 단계를 따르십시오.

1. 세계 지표 데이터 원본에 연결합니다.
2. 새 워크시트로 이동합니다.
3. **데이터** 패널의 **Development(개발)** 폴더에서 Tourism Inbound(국내 관광) 및 Tourism Outbound(해외 관광) 필드를 다중 선택합니다(여러 필드를 선택하려면 Shift 키를 누른 채로 선택).
4. 툴바 오른쪽 상단에서 표현 방식을 선택합니다.
5. 표현 방식에서 **불릿 그래프**를 선택합니다.
6. 표현 방식을 다시 클릭하여 닫습니다.
7. **데이터** 패널에서 Region(지역)을 행 선반으로 끌어옵니다.
    
    그래프가 다음과 같이 업데이트됩니다.
    
    ![지역별 국내 여행을 나타내는 불릿 그래프가 있는 비주얼리제이션입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/bullet_graph2.png)

### 작업 확인! 아래 3~7단계 보기:

![Tableau에서 불릿 그래프를 만듭니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/bullet_graph1.gif)

참고: Tableau 2020.2 이상부터 데이터 패널에 더 이상 차원 및 측정값 레이블이 표시되지 않습니다. 필드는 테이블 또는 폴더별로 나열됩니다.

### 참조선 필드 바꾸기

참조선 필드를 서로 바꿔야 할 경우가 있습니다. 예를 들어 국내 관광을 막대 차트 대신 참조 분포로 표시할 수 있습니다.

두 측정값을 바꾸려면 축을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 참조선 필드 바꾸기를 선택합니다.

![참조선 필드 바꾸기 옵션이 하이라이트된 불릿 그래프의 상황에 맞는 메뉴](/tableau/current/ko-kr/public/desktop/ko-kr/Img/bulletgraph3_qs.png)

### 분포 편집

뷰에서 축을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 참조선 편집을 선택한 다음 참조선 중 하나를 선택하여 수정합니다.

![평균 예산 매출의 60%와 80% 비율이 설정되었음을 보여주기 위해 계산 값 옵션이 선택된 참조선, 구간 또는 박스 편집 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/bulletgraph4_qs.png)