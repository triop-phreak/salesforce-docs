---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8b4ba182fd58ad132b6ae17bea4b866ff51c5f281cce0e1893c82b61cb0c1b16
title: 데이터 그룹화
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/sortgroup_groups_creating.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/sortgroup_groups_creating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d18ca4a1cc53ac245c1cbb799b88ea7fed3fcd76ad2caab8b7a3fee5c74f8398
description: Create groups to combine related members in a field.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터 그룹화

그룹을 만들어 한 필드에 관련 멤버를 결합할 수 있습니다.예를 들어 전공별 평균 테스트 점수를 표시하는 뷰로 작업하는 경우 특정 전공을 그룹화하여 전공 범주를 만들 수 있습니다.영문학과 역사를 교양 전공 그룹으로 결합하고 생물학과 물리학을 과학 전공으로 그룹화할 수 있습니다.

그룹은 데이터 오류를 해결(예: CA, Calif. 및 California를 한 데이터 요소로 결합)하고 "가정" 유형의 질문(예: "East 지역과 West 지역을 결합하면 어떻게 될까?)에 답하는 데 유용합니다.

## 그룹 만들기

그룹을 만드는 여러 방법이 있습니다.**데이터** 패널의 필드를 사용하거나 뷰에서 데이터를 선택한 다음 그룹 아이콘을 클릭하여 그룹을 만들 수 있습니다.

### 뷰에서 데이터를 선택하여 그룹 만들기

1. 뷰에서 하나 이상의 데이터 요소를 선택한 다음 나타나는 도구 설명에서 그룹 아이콘 ![클립 모양의 첨부 아이콘과 상황에 맞는 메뉴 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/ad-hoc1.png)을 클릭합니다.
    
    **참고**: 작업 영역 상단에 있는 툴바에서 그룹 아이콘을 선택할 수도 있습니다.
    
    뷰에 여러 세부 정보 수준이 있는 경우 멤버를 그룹화할 수준을 선택해야 합니다.모든 차원을 그룹화하거나 한 차원만 그룹화하도록 선택할 수 있습니다.

### 데이터 패널의 필드에서 그룹 만들기

1. **데이터** 패널에서 필드를 마우스 오른쪽 단추로 클릭하고 **만들기** > **그룹**을 선택합니다.
    
    ![데이터 패널의 필드와 상황에 맞는 메뉴로, 여기서 필드를 그룹화하거나 계산된 필드를 만들 수 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/ad-hoc4.png)
2. 그룹 만들기 대화 상자에서 그룹화할 멤버를 여러 개 선택한 다음 그룹을 클릭합니다.
    
    ![저장소, 사무용품, 테이블이라는 세 개의 그룹이 있는 그룹 편집 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/ad-hoc6.png)

선택한 멤버가 단일 그룹으로 결합됩니다.기본 이름은 결합된 멤버 이름을 사용하여 생성됩니다.

그룹 이름을 바꾸려면 목록에서 그룹을 선택하고 이름 바꾸기를 클릭합니다.

**팁**: 대화 상자 오른쪽 아래에 있는 **찾기** 옵션을 사용하여 멤버를 검색할 수 있습니다.(Tableau Desktop만 해당)

![그룹 편집 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/ad-hoc7.png)

## 기타 그룹 포함

Tableau에서 그룹을 만들 때 나머지 모든 멤버나 그룹화되지 않은 멤버를 기타 그룹으로 그룹화하는 옵션이 있습니다.

기타 포함 옵션은 특정 그룹을 강조하거나 특정 그룹을 다른 모든 그룹과 비교할 때 유용합니다.예를 들어 매출과 수익 제품 범주를 비교하여 보여 주는 뷰가 있는 경우 뷰에서 성과가 높은 범주와 성과가 낮은 범주를 하이라이트하고 다른 모든 범주를 "기타" 그룹으로 그룹화할 수 있습니다.

<table><colgroup><col><col></colgroup><tbody><tr><th>기타 포함</th><th>기타 포함 안 함</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/ad-hoc24.png" alt="분산형 차트 그래프는 높음, 낮음, 기타의 세 가지 성과 범주가 있는 수익과 매출 간의 상관 관계를 설명하는 데 사용됩니다."></td><td><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/ad-hoc25.png" alt="8개 제품 범주에서 수익과 매출 간의 상관 관계를 보여주는 분산형 차트입니다."></td></tr></tbody></table>

**기타 그룹을 포함하려면**

1. **데이터** 패널에서 그룹 필드를 마우스 오른쪽 단추로 클릭하고 그룹 편집을 선택합니다.
2. 그룹 편집 대화 상자에서 '기타' 포함을 선택합니다.
    
    ![기타, 높은 성과, 낮은 성과라는 세 개의 그룹 목록이 있는 그룹 편집 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/ad-hoc23.png)

## 그룹 편집

그룹화된 필드를 만든 후에는 그룹에서 멤버를 추가 및 제거하고, 새 그룹을 만들고, 기본 그룹 이름을 변경하고, 그룹화된 필드의 이름을 변경할 수 있습니다.이러한 변경 내용 중 일부는 뷰에서 직접 변경할 수 있지만 일부는 그룹 편집 대화 상자를 사용해야 합니다.

**기존 그룹에 멤버를 추가하려면**

- **데이터** 패널에서 그룹 필드를 마우스 오른쪽 단추로 클릭하고 그룹 편집을 클릭합니다.
    
    ![그룹 편집을 선택할 위치를 보여주는 상황에 맞는 메뉴가 있는 데이터 패널의 필드입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/ad-hoc8.png)
- 그룹 편집 대화 상자에서 하나 이상의 멤버를 선택하고 원하는 그룹으로 끌어옵니다.
- 확인을 클릭합니다.

**기존 그룹에서 멤버를 제거하려면**

- **데이터** 패널에서 그룹 필드를 마우스 오른쪽 단추로 클릭하고 그룹 편집을 클릭합니다.
- 그룹 편집 대화 상자에서 하나 이상의 멤버를 선택한 다음 그룹 해제를 클릭합니다.
    
    멤버가 현재 그룹에서 제거됩니다.기타 그룹이 있는 경우 멤버가 추가됩니다.
- **확인**을 클릭합니다.

그룹 필드에서 새 그룹을 만들려면

- **데이터** 패널에서 그룹 필드를 마우스 오른쪽 단추로 클릭하고 그룹 편집을 클릭합니다.
- 그룹 편집 대화 상자에서 하나 이상의 멤버를 선택한 다음 그룹을 클릭합니다.
- 확인을 클릭합니다.

**참고:** 그룹의 이름을 바꾸려면 그룹 편집 대화 상자에서 그룹을 선택하고 **이름 바꾸기**를 클릭합니다.

## 참고 항목

[그룹을 사용하여 뷰 색상 지정](https://help.tableau.com/current/public/desktop/ko-kr/sortgroup_groups_editing.htm)

[데이터를 그룹화하여 데이터 오류 해결 또는 차원 멤버 결합](https://help.tableau.com/current/public/desktop/ko-kr/sortgroup_groups.htm)

## 이 섹션의 다른 문서