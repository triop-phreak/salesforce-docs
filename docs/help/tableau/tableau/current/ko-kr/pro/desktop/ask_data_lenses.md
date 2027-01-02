---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 60a434855aadc3b761a623436e99d4e2e6f465772a94455ac9e10285ce33436e
title: 데이터에 질문의 초점을 특정 대상에 맞추는 렌즈 만들기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/ask_data_lenses.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/ask_data_lenses.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 997eb9a122806e31b84c0f430a267b19c077a171f3acbd8a7e68f0022b393826
description: 데이터에 질문(Ask Data) 및 메트릭의 중요 변경 내용
products:
  - Tableau Server
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터에 질문의 초점을 특정 대상에 맞추는 렌즈 만들기

**데이터에 질문(Ask Data) 및 메트릭의 중요 변경 내용**

Tableau의 데이터에 질문(Ask Data) 및 메트릭 기능은 Tableau Cloud 2024년 2월 및 Tableau Server 버전 2024.2에서 사용 중지되었습니다. Tableau는 자연어 기술의 발전으로 더 쉽게 데이터에 대해 질문하고 최신 변경 내용을 파악할 수 있도록 향상된 인터페이스를 개발하고 있습니다. 자세한 내용은 [Tableau AI와 Tableau Pulse가 데이터 경험을 재구성하는 방법(영문)](https://www.tableau.com/ko-kr/blog/tableau-pulse-and-tableau-gpt)을 참조하십시오.

대부분의 사람들은 전체 데이터 원본의 정보를 필요로 하지 않고 영업, 마케팅 또는 지원과 같은 업무와 관련된 데이터 시각화를 원합니다. 이와 같은 다양한 대상 사용자에 대해 데이터에 질문(Ask Data)을 최적화하기 위해 Tableau 작성자는 선택한 필드의 하위 집합을 쿼리하는 별도의 데이터에 질문 _렌즈_를 만듭니다. 선택한 필드에 대해 작성자는 필드 이름 및 값의 동의어를 지정하여 렌즈 대상 사용자가 사용하는 용어를 일반 언어로 반영할 수 있습니다(예: "샌프란시스코"를 나타내는 "SF"). 렌즈 작성자는 데이터에 질문(Ask Data) 쿼리 상자에 나타나는 추천 비주얼리제이션(사용자는 클릭 한 번으로 답변을 확인할 수 있음)을 사용자 지정할 수 있습니다.

**참고:** Tableau 사이트에 별도로 게시된 데이터 원본에 대해서만 데이터에 질문 렌즈를 만들 수 있습니다. 통합 문서에 내장된 데이터 원본 또는 가상 연결이 있는 데이터 원본에 대해서는 렌즈를 만들 수 없습니다.

## Tableau 사이트에서 렌즈 페이지 생성 또는 구성

Tableau 사이트에서 각 렌즈에는 개별 페이지가 포함됩니다. 이 페이지에서 사용자는 데이터에 질문에 쿼리하고 작성자는 렌즈 필드, 동의어 및 제안된 질문을 구성할 수 있습니다.

![데이터에 질문 렌즈](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/ask_data_lens_page.png)

Tableau 사이트의 렌즈 페이지

1. Tableau 사이트에서 렌즈 페이지를 만들려면 데이터 원본 페이지로 이동하여 새로 만들기 > 데이터에 질문 렌즈를 선택합니다.
    
    기존 렌즈를 구성하려면 사이트의 렌즈 페이지로 이동합니다. (대시보드의 데이터에 질문 개체에서 맨 위의 팝업 메뉴를 클릭하고 렌즈로 이동 페이지를 선택합니다.)
2. 새 렌즈를 만드는 경우 이름, 설명 및 프로젝트 위치를 입력한 다음 렌즈 게시를 클릭합니다.
3. 왼쪽의 필드 패널 맨 위에서 연필 아이콘을 클릭합니다. 렌즈 사용자에게 적절한 필드를 선택하고 저장을 클릭합니다.
    
    ![필드의 수가 하이라이트된 데이터에 질문 렌즈입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/ask_data_lens_fields.png)
4. 왼쪽에서 개별 테이블 또는 필드 위에 마우스오버하고 연필 아이콘을 클릭합니다.
    
    ![하나의 값 옆에 편집 아이콘이 있는 필드 목록입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/ask_data_synonyms.png)
    
    그런 후 다음 중 하나를 수행합니다.
    
    - 오른쪽에 있는 연필 아이콘을 클릭하여 더 많은 대표하는 이름을 제공하십시오.
        
        ![편집 아이콘이 있는 필드 세부 정보입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/ask_data_rename.png)
    - 렌즈 사용자가 쿼리에 입력할 수 있는 필드 이름 및 값의 일반적인 동의어를 추가합니다. 자세한 지침은 [데이터에 질문(Ask Data)에 대한 동의어 추가](https://help.tableau.com/current/pro/desktop/ko-kr/ask_data_synonyms.htm)를 참조하십시오.
    - 사용자가 필드 위로 마우스오버할 때 나타나는 설명을 편집합니다.

## 추천 비주얼리제이션 목록 변경

렌즈 사용자의 일반적인 쿼리를 해결하기 위해 쿼리 상자 아래에 표시되는 추천 비주얼리제이션을 사용자 지정할 수 있습니다.

### 추천 비주얼리제이션 추가 또는 바꾸기

1. 텍스트 상자에 쿼리를 입력하고 Enter 또는 Return 키를 누릅니다.
2. 비주얼리제이션이 나타나면 툴바의 핀 아이콘에서 추천 비주얼리제이션에 고정 또는 추천 항목 바꾸기를 선택합니다.
    
    !['추천 비주얼리제이션에 고정' 및 '추천 항목 바꾸기'의 두 가지 옵션이 있는 드롭다운 메뉴입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/ask_data_pin_recommended.png)
3. 새 추천 항목을 보려면 이름을 입력하고 나타나는 섹션을 선택합니다. 바꿀 추천 사항의 경우 덮어쓸 기존 항목을 선택합니다.

### 섹션 제목과 추천 항목 이름 편집 또는 추천 항목 삭제

- 섹션 제목을 편집하려면 제목 오른쪽에 있는 연필 아이콘 ![연필 아이콘입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/ask_data_edit_pencil.png)을 클릭합니다.
- 추천 항목의 이름을 변경하려면 추천 항목을 마우스오버하고 연필 아이콘 ![연필 아이콘입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/ask_data_edit_pencil.png)을 클릭합니다. 추천 항목을 삭제하려면 X를 클릭합니다.
    
    ![추천 비주얼리제이션](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/ask_data_lens_questions.png)

## 대시보드에 데이터에 질문 렌즈 추가

대시보드에서 사용자가 Tableau 사이트의 렌즈를 통해 게시된 데이터 원본을 쿼리할 수 있는 데이터에 질문 개체를 추가할 수 있습니다.

1. Tableau Cloud 또는 Tableau Server에서 대시보드를 편집하는 동안 데이터에 질문 개체를 캔버스로 끌어옵니다.
    
    **참고:** Tableau Desktop에서 데이터에 질문 개체를 캔버스로 끌어서 배치할 수도 있습니다. 하지만 렌즈를 선택하려면 Tableau Cloud 또는 Tableau Server에 게시하고 해당 프로그램에서 개체를 편집해야 합니다.
2. ![데이터에 질문이 강조된 개체 영역입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/ask_data_extension_to_canvas.png)
3. 이전에 통합 문서에 연결한 게시된 데이터 원본을 선택합니다.
4. 기존 렌즈를 사용하려면 선택하고 Use Lens(렌즈 사용)를 클릭합니다.
    
    새 렌즈를 만들려면 다음 작업 중 하나를 수행합니다.
    
    - 데이터 원본에 대한 렌즈가 없는 경우 Go to Data Source Page(데이터 원본 페이지로 이동)를 클릭합니다.
    - 렌즈가 이미 있는 경우 대화 상자 맨 아래에서 데이터 원본 이름을 클릭합니다.
5. (새 렌즈만 해당) [Tableau 사이트에서 렌즈 페이지 생성 또는 구성](#Create)의 단계를 완료합니다.
6. 렌즈 사용자를 위한 툴바 옵션에서 사용자에게 제공할 단추를 선택합니다.
    - 핀에 비주얼리제이션 추가를 선택하면 사용자가 쿼리 상자 바로 아래에 표시되는 [추천 비주얼리제이션 목록에 추가](#Change)할 수 있습니다.
    - 통합 문서로 게시를 선택하면 사용자가 Tableau 사이트에 [비주얼리제이션을 통합 문서 시트로 저장](https://help.tableau.com/current/pro/desktop/ko-kr/ask_data_share.htm#Save)할 수 있습니다.
    - 비주얼리제이션 공유를 선택하면 사용자가 [이메일, Slack 또는 링크를 통해 공유](https://help.tableau.com/current/pro/desktop/ko-kr/ask_data.htm#Share)할 수 있습니다.
        
        렌즈에서 게시(저장 아이콘), 핀 및 공유 옵션은 오른쪽 위에 나타납니다.
        
        ![데이터에 질문 툴바에서 하이라이트된 저장, 고정 및 공유 옵션입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/ask_data_toolbar_options.png)
7. (새 렌즈만 해당) 렌즈 만들기를 마친 후 대시보드의 렌즈 개체로 돌아와서 새로 고침을 클릭합니다. 그런 다음 새 렌즈를 선택하고 Use Lens(렌즈 사용)를 클릭합니다.

## 데이터에 질문 대시보드 개체에 다른 렌즈 적용

1. 개체 상단의 팝업 메뉴에서 구성을 선택합니다.
    
    ![데이터에 질문 구성 옵션이 하이라이트된 비주얼리제이션의 일부입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/ask_data_dashboard_configure.png)
2. [대시보드에 데이터에 질문 렌즈 추가](#Add)로 이동하고 2단계를 반복합니다.

## 렌즈 이름, 설명 또는 프로젝트 위치 변경

1. Tableau Cloud 또는 Tableau Server의 렌즈 페이지로 이동합니다.
2. 페이지 상단의 렌즈 이름 오른쪽에서 점 3개(...)를 클릭하고 통합 문서 편집을 선택합니다.
3. Edit Lens Details(렌즈 세부 정보 편집)를 클릭합니다.

## 데이터에 질문에서 렌즈를 사용하는 방법

데이터 원본 소유자 및 렌즈 작성자인 경우 데이터에 질문(Ask Data)은 가장 많이 사용되는 쿼리 및 필드, 사용자가 클릭한 비주얼리제이션 결과 수 및 기타 유용한 정보를 표시하는 대시보드를 제공합니다. 필터를 사용하면 특정 사용자 및 시간 범위로 데이터의 범위를 좁힐 수 있습니다. 이러한 통계를 통해 렌즈를 추가로 최적화하여 사용자를 지원할 수 있습니다.

**참고:** Tableau Server를 사용하는 경우 Tableau Server 리포지토리에서 이 데이터에 액세스하여 사용자 지정 대시보드를 만들 수 있습니다.

1. Tableau Server 또는 Tableau Cloud에서 렌즈 페이지로 이동합니다.
2. 데이터에 질문 텍스트 상자 왼쪽에 있는 “데이터에 질문 팁” 아이콘을 클릭합니다.
    
    ![마우스오버한 정보 아이콘에 데이터에 질문 팁 도구 설명이 표시되어 있습니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/ask_data_tips_button.png)
3. 팁 대화 상자의 왼쪽 아래에 있는 사용량 분석을 클릭합니다.

## 렌즈에 대한 질문을 이메일로 받을 수 있도록 허용

렌즈 소유자는 사용자가 데이터 구조, 예상 결과 및 기타 질문을 이메일로 보내는 것을 허용할 수 있습니다. 이 옵션은 기본적으로 설정되지만 아래의 단계를 사용하여 해제할 수 있습니다.

1. Tableau Server 또는 Tableau Cloud에서 렌즈 페이지로 이동합니다.
2. 데이터에 질문 텍스트 상자 왼쪽에서 [데이터에 질문에서 렌즈를 사용하는 방법](#See) 위에 표시된 “i”를 클릭합니다.
3. 팁 대화 상자의 맨 아래에서 “렌즈 작성자에게 문의” 옆에 있는 눈 아이콘을 클릭하여 피드백을 사용하거나 사용하지 않도록 설정합니다.
    
    ![눈 모양 아이콘이 하이라이트된 '데이터에 질문에 대해 최적화' 대화 상자이며, 렌즈 작성자에게 연락하는 옵션을 표시하거나 숨기는 옵션이 나와 있습니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/ask_data_disable_feedback.png)

## 렌즈 게시 및 보기 권한

대시보드에 있는 데이터에 질문 개체의 경우 사용 권한 변경이 필요하지 않습니다. 기본적으로 기존 통합 문서 작성자는 렌즈를 만들 수 있고 기존 대시보드 대상 사용자는 렌즈를 볼 수 있습니다. 여기에는 참조를 위해 대시보드와 데이터 원본 페이지를 통한 직접 액세스에 필요한 렌즈 사용 권한이 자세히 설명되어 있습니다.

렌즈를 만들고 게시하려면 사용자에게 다음이 필요합니다.

- Creator 또는 Explorer 사용자 역할
- 데이터 원본에 대한 렌즈 생성 권한(기본적으로 연결 권한에서 상속됨)
- 렌즈가 게시되는 상위 프로젝트에 대한 쓰기 권한

게시된 렌즈에 액세스하고 상호 작용하려면 사용자에게 다음이 필요합니다.

- Viewer(뷰어) 역할 이상
- 데이터 원본에 대한 연결 권한
- 렌즈에 대한 보기 권한

**참고:** 기본적으로 보기와 같은 렌즈 사용 권한에는 통합 문서의 프로젝트 권한이 반영됩니다. 기본 렌즈 사용 권한을 변경하려는 Tableau 관리자는 각 프로젝트에 대해 개별적으로 변경하거나 사용 권한 API를 사용하여 대량으로 변경할 수 있습니다.