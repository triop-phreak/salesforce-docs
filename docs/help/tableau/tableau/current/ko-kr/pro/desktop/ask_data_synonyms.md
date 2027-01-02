---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ce97a09cf0e751166067ee09f4d26d1857353a188bea04bd8f9dc6b0575a368c
title: 데이터에 질문(Ask Data)에 대한 동의어 추가
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/ask_data_synonyms.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/ask_data_synonyms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3fb0173baeb9ad10d605070fa6666b8a8c9c83ae93444b5ba6214165fbbba50a
description: 데이터에 질문(Ask Data) 및 메트릭의 중요 변경 내용
products:
  - Tableau Server
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터에 질문(Ask Data)에 대한 동의어 추가

**데이터에 질문(Ask Data) 및 메트릭의 중요 변경 내용**

Tableau의 데이터에 질문(Ask Data) 및 메트릭 기능은 Tableau Cloud 2024년 2월 및 Tableau Server 버전 2024.2에서 사용 중지되었습니다. Tableau는 자연어 기술의 발전으로 더 쉽게 데이터에 대해 질문하고 최신 변경 내용을 파악할 수 있도록 향상된 인터페이스를 개발하고 있습니다. 자세한 내용은 [Tableau AI와 Tableau Pulse가 데이터 경험을 재구성하는 방법(영문)](https://www.tableau.com/ko-kr/blog/tableau-pulse-and-tableau-gpt)을 참조하십시오.

데이터 원본에서 찾을 수 있는 동일한 용어를 사용할 수 없는 경우를 위해 데이터 원본 소유자와 Tableau 관리자가 특정 데이터 필드 이름 및 값에 대한 동의어를 추가할 수 있습니다. 입력한 동의어를 조직 전체에서 사용할 수 있으므로 모든 사용자가 빠르고 쉽게 데이터를 분석할 수 있습니다.

**참고:** "by" 또는 "max" 같은 표준 분석 용어를 나타내는 동의어는 사용할 수 없습니다. 마찬가지로, 집합, 구간차원, 클러스터, 계층, 결합된 필드, 테이블 계산 또는 위도 및 경도 같은 특수 유형의 데이터에 대한 동의어는 만들 수 없습니다.

## 특정 데이터 원본 또는 렌즈에 대한 필드 및 값 동의어 추가

1. [데이터 원본 또는 개별 렌즈에 대한 데이터에 질문 탭](https://help.tableau.com/current/pro/desktop/ko-kr/ask_data_optimize.htm#Changing)으로 이동합니다.
2. 왼쪽의 데이터 원본 필드를 마우스오버하고 필드 세부 정보 편집 아이콘(연필 모양 아이콘)을 클릭합니다.
    
    ![하나의 값 옆에 편집 아이콘이 있는 필드 목록입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/ask_data_synonyms.png)
3. 필드명에 대한 동의어를 입력하려면 동의어 텍스트 상자를 사용합니다.
4. 필드 값에 대한 동의어를 입력하려면 왼쪽 아래에 있는 화살표를 클릭합니다.
    
    ![85개의 고유 값이 축소 및 하이라이트된 Industry(산업) 필드 세부 정보 창입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/ask_data_value_synonyms_collapsed.png)
    
    그런 다음 검색 상자를 사용하여 특정 값을 찾고 오른쪽에 해당 값에 대한 동의어를 입력합니다.
    
    ![Industry(산업) 필드 세부 정보 창에 85개의 고유 값이 확장되어 산업 값과 그 동의어의 예가 나와 있습니다. 예를 들어, Lenders(대출 기관)와 Credit Unions(신용 조합)가 Banking(은행) 산업의 동의어로 표시되어 있습니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/ask_data_value_synonyms_expanded.png)
    
    **팁:** 데이터에 질문(Ask Data)이 사용자의 질문을 보다 정확하게 해석할 수 있도록 필드 값의 동의어를 짧고 고유한 값으로 만드십시오.

## 여러 데이터 원본에 대한 동의어 추가

필드 또는 값이 조직 전체에서 유사한 용도로 사용되는 경우 데이터 역할을 사용하여 여러 데이터 원본 간에서 동일한 동의어를 적용합니다. 예를 들어 모든 자회사가 동일한 사업부 이름을 사용하거나 제품군마다 동일한 하위 제품 집합이 있는 경우 데이터 역할을 사용하는 것이 좋습니다.

동의어에 대한 데이터 역할을 사용하면 Tableau Cloud 또는 Tableau Server에서 중앙 집중식으로 관리할 수 있으므로 많은 시간을 절약할 수 있습니다. 데이터에 질문(Ask Data)에서 새 데이터 역할을 게시하고 데이터에 질문(Ask Data) 또는 [Tableau Prep](https://help.tableau.com/current/prep/ko-kr/prep_validate_data.htm)에서 만든 기존 데이터 역할을 적용할 수 있습니다.

### 새 데이터 역할에 대한 동의어 게시

1. 특정 데이터 원본의 [필드명 및 값 동의어 추가](#Add)에 대한 단계를 따릅니다.
2. 데이터 역할 메뉴에서 데이터 역할 게시를 선택합니다.
3. 역할의 이름을 입력한 다음 게시를 클릭합니다.

### 기존 데이터 역할의 동의어 적용

**참고:** 기존 데이터 역할을 적용할 때 액세스할 수 있는 사용 권한이 있는 역할만 선택할 수 있습니다.

1. [데이터 원본 또는 개별 렌즈에 대한 데이터에 질문 탭](https://help.tableau.com/current/pro/desktop/ko-kr/ask_data_optimize.htm#Changing)으로 이동합니다.
2. 왼쪽의 데이터 필드를 마우스오버하고 필드 세부 정보 편집 아이콘(연필 모양 아이콘)을 클릭합니다.
    
    ![하나의 값 옆에 편집 아이콘이 있는 필드 목록입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/ask_data_synonyms.png)
3. 데이터 역할 메뉴에서 데이터 역할 적용을 선택합니다.
4. 검색어를 입력하여 역할 목록 범위를 좁힙니다. 그런 다음 목록에서 역할을 선택하고 적용을 클릭합니다.  
    
    역할의 동의어가 회색으로 나타나지만 [데이터 역할에 대한 중앙 페이지에서 동의어를 편집](#Edit)할 수 있습니다.
    
    !['Industry(산업)'에 대해 동의어를 표시하는 필드 세부 정보 창입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/ask_data_role_synonyms.png)
    
    회색으로 표시된 동의어는 데이터 역할 페이지에서 편집해야 합니다. 이 예에서 "Area"는 데이터 역할에서 제공되지만 "Vertical"은 현재 데이터 원본과 관련이 있습니다.

### 적용된 데이터 역할 변경 또는 제거

**참고:** 국가, 시/도, 주/도, 구/군/시 등과 같은 지리적 필드에 대한 기본 제공 데이터 역할은 변경할 수 없습니다.

1. [데이터 원본 또는 개별 렌즈에 대한 데이터에 질문 탭](https://help.tableau.com/current/pro/desktop/ko-kr/ask_data_optimize.htm#Changing)으로 이동합니다.
2. 왼쪽의 데이터 원본 필드를 마우스오버하고 필드 세부 정보 편집 ![연필 아이콘입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/ask_data_edit_pencil.png) 아이콘을 클릭합니다.
3. 현재 적용된 데이터 역할의 이름을 클릭하고 다른 데이터 역할 적용 또는 데이터 역할 제거를 선택합니다.
    
    ![Industry(산업) 필드에 대한 데이터 역할 세부 정보를 표시하는 창입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/ask_data_role_menu.png)

### 데이터 역할에 대한 필드명 또는 값 동의어 편집

1. [데이터 원본 또는 개별 렌즈에 대한 데이터에 질문 탭](https://help.tableau.com/current/pro/desktop/ko-kr/ask_data_optimize.htm#Changing)으로 이동합니다.
2. 왼쪽의 데이터 원본 필드를 마우스오버하고 필드 세부 정보 편집 ![연필 아이콘입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/ask_data_edit_pencil.png) 아이콘을 클릭합니다.
3. 현재 적용된 데이터 역할의 이름을 클릭하고 데이터 역할 보기를 선택합니다.
4. 데이터 역할에 대한 중앙 페이지에서 다음을 수행합니다.
    - 필드명에 대한 동의어를 편집하려면 상단의 동의어 섹션을 클릭합니다. 그런 다음 텍스트 상자에서 동의어를 추가하거나 제거하고 저장을 클릭합니다.
        
        ![편집 아이콘이 있는 동의어 UI입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/ask_data_role_browser.png)
    - 필드 값에 대한 동의어를 편집하려면 값 옆에 있는 연필 아이콘을 클릭합니다.
        
        ![데이터 역할 값에 대한 편집 아이콘입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/ask_data_role_value_pencil.png)
        
        그런 다음 동의어 열에서 값을 편집하고 저장을 클릭합니다. 값의 긴 목록이 있는 필드의 경우 오른쪽에 있는 검색 상자를 사용하여 범위를 좁힙니다.
        
        ![값과 그 동의어가 나열된 테이블입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/ask_data_role_value_edit.png)