---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 834722d52975fe45c3af1d91d548c1f4cb6b94ed34e20e49af2fb4be2653eae0
title: Tableau Semantics
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_tableau_semantics.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_tableau_semantics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1c5ad8aff6079c5e4be674db638c0769bddea3d20f608081eab3c74dd7f5274b
description: Connect Tableau to Tableau Semantics models in Data 360 and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Semantics

> [!WARNING]
> 
> 2025년 10월 14일 기준으로 Data Cloud의 브랜드가 Data 360으로 변경되었습니다. 전환하는 과정에서 응용 프로그램 및 설명서에서 Data Cloud를 언급한 내용이 나타날 수도 있습니다. 이름만 새롭게 변경될 뿐, 기능과 내용은 변경되지 않습니다.

Data Cloud 및 Tableau Next는 [Tableau Semantics](https://www.tableau.com/ko-kr/blog/what-is-tableau-semantics) 플랫폼을 사용하여 시맨틱 모델을 만들 수 있도록 지원합니다.자세한 내용은 [Tableau 시맨틱에서 시맨틱 모델 만들기](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_new.htm&type=5) 및 [시맨틱 모델 정보](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_new.htm&type=5)를 참조하십시오.

이러한 시맨틱 모델은 Data Cloud 및 Tableau Next 내에서 직접 사용하거나 Tableau에서 데이터 원본 형식으로 사용할 수도 있습니다.

Tableau 시맨틱 커넥터는 Tableau Desktop 2025.2와 함께 출시되었습니다.이 커넥터는 Tableau를 Data Cloud 또는 Tableau Next에서 만든 Tableau 시맨틱의 모델에 원활하게 연결하며, Tableau Desktop 및 Tableau Cloud에서 사용할 수 있습니다.

## Tableau Cloud 또는 Tableau Desktop의 연결

Tableau Cloud 또는 Tableau Desktop(버전 2025.2 이상)에서 Tableau 시맨틱 모델에 연결하려면 다음 단계를 완료하십시오.첫 번째 단계는 Data Cloud 커넥터와 동일합니다.

1. **데이터** 메뉴와 **새 데이터 원본**을 차례로 엽니다.(Tableau Desktop을 방금 시작한 경우에는 이 단계를 무시하십시오.)
2. **연결** 패널의 **서버에 연결** 섹션에서 **Tableau Semantics**를 선택합니다.
3. 로그인하고 메시지가 표시되면 액세스를 허용합니다.
    
    > [!TIP]
    > 
    > 인스턴스 URL은 `https://mycompany.my.salesforce.com`과 같은 명명된 URL이어야 하며, `login.salesforce.com`이나 'lightning'이 포함된 URL이어서는 안 됩니다.인스턴스 URL은 Salesforce 설정의 My Domain(내 도메인) 페이지에서 확인할 수 있습니다.Salesforce 조직 내에서: **기어 아이콘**(설정)을 클릭합니다.Quick Find(빠른 찾기) 상자에서 **My Domain(내 도메인)**을 검색하여 선택합니다.**Current My Domain URL(현재 내 도메인 URL)** 필드를 찾습니다.
4. 데이터 공간을 선택합니다.

## Tableau Server의 연결

[Tableau Server를 Salesforce Data Cloud에 연결](https://help.tableau.com/current/server/ko-kr/config_oauth_sfdc_cdp.htm)하려면 관련 단계를 따르십시오.

## Tableau Semantics 커넥터 사용

시맨틱 모델은 당연히 데이터만 포함하는 것은 아닙니다.모델에 포함된 시맨틱 정보도 시맨틱 메타데이터 쿼리를 사용하여 커넥터를 통해 검색됩니다.시맨틱 쿼리는 데이터를 가져오는 방법(조인, 집계 방법 등)을 지정하지 않고 대신 필요한 데이터만 요청하고 나머지는 원본 시맨틱 모델에 맡기는 쿼리 구문을 사용합니다.

많은 기능이 원본 데이터 모델을 사용하기 때문에 Tableau Semantics에서는 추출을 사용할 수 없습니다.

시맨틱 커넥터는 표준 커넥터와 다소 다르게 작동합니다.시맨틱 데이터 원본을 사용할 때 일부 Tableau 기능이 영향을 받습니다.이는 [큐브 데이터 원본을 사용](https://help.tableau.com/current/pro/desktop/ko-kr/cubes.htm#tableau-features-that-are-affected-when-you-use-a-cube-data-source)할 때 기능의 제한이나 차이와 유사하며, 원천 기술에 의해 유지 관리되는 제어 때문입니다.

대부분의 기능은 예상대로 작동하지만 동작이 서로 다른 경우도 있습니다.시맨틱 모델 위에 Tableau 기능을 계층화할 수 있지만 Tableau 기능이 완전히 차단되는 경우도 있습니다.

다음을 포함하되 이에 국한되지 않는 많은 시맨틱 기능이 정상적으로 작동합니다.

- 구간차원
- 계산된 필드 - 일부 제한 사항: ATTR 및 사용자 함수를 사용할 수 없음
- 사용자 지정 날짜
- 필드 복제 - 일부 제한 사항: 시맨틱 모델의 계산에는 복사본 편집을 사용할 수 없음
- 필드 속성 - 측정값과 차원 간의 변환 또는 연속형과 불연속형 간의 변환
- 지리적 필드
- 그룹
- 필드 숨기기
- 계층
- URL 필드의 이미지 역할
- 테이블 또는 폴더별로 데이터 패널 구성
- 필드 멤버 별칭 바꾸기
- 필드명 바꾸기
- 정렬
- 기본 색상 및 도형 설정
- 필드 분할

Tableau 시맨틱 커넥터를 사용하는 데이터 원본은 Tableau Cloud 또는 Tableau Server에 게시할 수 있습니다.

### 계층형 기능

경우에 따라 Tableau 기능은 시맨틱 모델 원본 위에 계층화될 수 있습니다.일반적으로 시맨틱 모델에서 생성된 기능에 적용되지만 Tableau에서 수정될 수 있습니다.

원래는 시맨틱 모델로 생성되었지만 Tableau에서 확장(생성, 편집 또는 수정)할 수 있는 기능에는 다음이 포함됩니다.

- **필드 설명**은 로컬에서 편집하거나 만들 수 있습니다.
- **기본 집계**는 시맨틱 모델에서 가져오지만 Tableau에서 변경할 수 있습니다.이는 필드가 Tableau 비주얼리제이션에서 사용되는 경우 기본 집계에만 영향을 미칩니다.
- 비주얼리제이션의 모든 정렬과 마찬가지로, **기본 정렬**은 원본으로 다시 전송되지 않고 Tableau에서 수행됩니다.
- **숫자 형식**은 시맨틱 모델에서 가져오지만 Tableau에서 변경할 수 있습니다.
- 필드의 출처에 따라 **데이터 유형 변경**이 허용될 수도 있습니다.
    - 시맨틱 모델의 필드인 경우 사용자는 Tableau가 아닌 원본에서 데이터 유형을 변경해야 합니다.
    - Tableau에서 만든 필드의 경우 Tableau에서 데이터 유형을 변경할 수 있습니다.
- 시맨틱 모델 원본의 **매개 변수**는 계속 사용할 수 있으며 새 매개 변수를 Tableau에서 로컬로 추가할 수 있습니다.

기초 모델에서 이러한 시맨틱 정의가 변경되는 경우 Tableau가 로컬 제어권을 주장하기 때문에 업데이트가 Tableau로 전달되지 않습니다.원본 모델의 정의로 다시 재설정하려면 정의를 지우거나 되돌립니다(예: 정렬 지우기 또는 필드명 되돌리기).필드 설명 또는 매개 변수를 검색하는 등의 일부 경우 필드 설명을 지우거나 매개 변수를 삭제한 다음 데이터 원본을 새로 고치거나 다시 로드해야 합니다.

### 시맨틱 모델로 제어되는 기능

시맨틱 모델 정의가 우선적으로 적용되어 Tableau 사용자 지정을 차단하는 경우가 있습니다.이는 일반적으로 데이터 유형 변경과 같은 시맨틱 관련 기능에 적용됩니다.Tableau는 시맨틱 모델의 정의를 준수하며 로컬에서의 수정을 허용하지 않습니다.

시맨틱 커넥터를 사용할 때 사용할 수 없는 기능:

- Tableau에서 **집합**을 만들 수 없으며, 시맨틱 모델에서 만든 집합은 Tableau에서 사용할 수 없습니다.
- Tableau에서 **결합된 필드**를 만들 수 없으며 시맨틱 모델에서 만든 결합된 필드는 Tableau에서 사용할 수 없습니다.
- 필드의 출처에 따라 **데이터 유형 변경**이 허용될 수도 있습니다.
    - 시맨틱 모델의 필드인 경우 사용자는 Tableau가 아닌 원본에서 데이터 유형을 변경해야 합니다.
    - Tableau에서 만든 필드의 경우 Tableau에서 데이터 유형을 변경할 수 있습니다.
- **사용자 지정 달력**을 사용할 수 없습니다.
- 시맨틱 커넥터는 집계된 데이터를 Tableau로 전달하기 때문에 **집계 해제된 측정값**을 사용할 수 없습니다.
- 시맨틱 커넥터는 집계된 데이터를 Tableau로 전달하기 때문에 **기초 데이터 보기**를 사용할 수 없습니다.
- 피벗 또는 유니온 이후의 불일치 필드 병합과 같은 **데이터 변환** 기능을 사용할 수 없습니다.
- **컨텍스트 필터**를 만들 수 없습니다. 단, 다른 필터 유형은 만들 수 있습니다.
- **ATTR()** 함수와 **사용자 함수**를 비롯한 특정 계산을 사용할 수 없습니다.

다음을 비롯한 데이터 원본의 일부 기능도 전체적으로 사용할 수 없습니다.

- 데이터 혼합
- 데이터 원본 추출
- 데이터 원본 바꾸기

시맨틱과 관련될 수 있는 기능 또는 집합 자체와 명백히 연관된 기능을 넘어서 집합을 사용할 수 없음으로 인해 파급되는 몇 가지 영향이 있습니다.일부 기본 Tableau 기능은 백그라운드에서 집합을 사용합니다.시맨틱 커넥터에서 집합을 사용할 수 없기 때문에 Tableau에서 몇 가지 추가 기능을 사용할 수 없습니다.여기에는 다음이 포함됩니다.

- 필터 동작
    - 필터 동작은 기초 집합을 만들 수 있지만 이는 무효화됩니다.
- 이 항목만 포함/제외 필터 옵션
- 대시보드에서 비주얼리제이션을 필터로 사용
- 도구 설명 필터의 비주얼리제이션