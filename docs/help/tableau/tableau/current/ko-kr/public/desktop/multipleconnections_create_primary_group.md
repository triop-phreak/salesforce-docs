---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3cb5609704c237ae02050b3495f86fdcd51c6c353e6a5345e07c06b76ffbd752
title: 주 데이터 원본으로 필드 가져오기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/multipleconnections_create_primary_group.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/multipleconnections_create_primary_group.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 649536d6d45fd61f096d8cd41bfed8c037610e710c3a22b0cdd47ec8709ca2f1
description: Use a primary group to bring only needed fields from a secondary data source.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 주 데이터 원본으로 필드 가져오기

데이터 혼합은 데이터를 결합하는 한 가지 방법입니다. 데이터 혼합은 주 데이터 원본의 데이터를 보조 데이터 원본의 데이터로 보완하는 방식으로 작동합니다.

보조 데이터 원본의 _일부_ 데이터만 필요한 경우 주 그룹을 만들고 필요한 필드만 주 데이터 원본으로 가져올 수 있습니다. 이렇게 하면 보조 데이터 원본이 필요하지 않게 되므로 통합 문서의 크기가 줄어들고 통합 문서의 성능이 개선될 수 있습니다.

예를 들어 두 개의 데이터 원본Superstore와 Population이 있다고 가정합니다. Superstore 데이터 원본에는 많은 데이터가 포함되어 있지만 각 주에 대한 데이터와 각 주가 연결된 지역에 대한 데이터가 포함되어 있다는 것이 가장 중요합니다. Population 데이터 원본에는 주 및 인구 데이터가 포함되지만 지역에 대한 데이터는 포함되지 않습니다. 이 경우 Population 데이터와 Superstore 데이터를 혼합하여 주 그룹을 만들 수 있습니다. 그런 다음 Superstore 데이터 원본의 Region 필드를 Population 데이터로 끌어와 Superstore 데이터 원본이 전혀 필요하지 않도록 만들 수 있습니다.

### 두 데이터 원본을 혼합하고 주 그룹을 만들려면

1. Tableau Public에서 다음 통합 문서를 다운로드하고 엽니다.
    
    1. [https://public.tableau.com/profile/tableau.docs.team#!/vizhome/BringaFieldintothePrimaryDataSource/Sheet1](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/BringaFieldintothePrimaryDataSource/Sheet1)로 이동합니다.
    2. 오른쪽 위에서 통합 문서 다운로드를 클릭하고 통합 문서를 엽니다.
    
    통합 문서에서 State 차원이 이미 행 선반에 위치하므로 해당 필드가 뷰의 첫 번째 필드가 되고 Population 데이터 원본이 워크시트의 주 데이터 원본으로 설정됩니다. 보조 데이터 원본의 통합 문서와 함수도 Superstore 데이터 원본에 포함됩니다.
2. 데이터 패널에서 Superstore를 선택한 다음 Region 차원을 행 선반으로 끌어 State 앞에 배치합니다.
    
    Superstore 데이터 원본(보조)의 지역과 이러한 지역에 연결된 Population 데이터 원본(주)의 주가 뷰에 표시됩니다. Population 데이터 원본(주)에는 특정 지역과 연관되지 않은 두 개 주, 즉 알래스카와 하와이가 있습니다. 이 두 시/도는 "Null" 지역에 할당됩니다.
    
    ![테이블에는 알래스카와 하와이가 Null 지역에 할당되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/create-primary-group-null.png)
3. Superstore 데이터 원본(보조)의 행 선반에서 Region 필드를 마우스 오른쪽 단추로 클릭하고 주 그룹 만들기를 선택합니다.
4. 그룹 편집 대화 상자에서 알래스카와 하와이("null" 지역에서)를 **West** 지역으로 끌어 놓습니다. 그러면 Population 데이터 원본(주)의 주가 "Null" 지역에 할당됩니다.
    
    ![알래스카를 남부 그룹에서 서부 그룹으로 이동하기 위한 그룹 편집 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/create-primary-group-edit-group.png)
5. 확인을 클릭하여 그룹 편집 대화 상자를 닫습니다.
6. 데이터 패널에서 State 데이터 원본(보조)을 선택합니다. 이제 Population 데이터 원본(주)에 State(그룹)라는 새 그룹 필드가 나열됩니다.
7. **State(그룹)** 차원을 행 선반의 Region으로 끌어 해당 차원을 바꿉니다.
8. 2016 Population 측정값을 열 선반으로 끌어 Superstore 데이터 원본(보조)의 지역에 기반한 Population을 표시합니다.
9. (선택 사항) Superstore 데이터 원본(보조)을 닫은 다음 분석을 계속할 수 있습니다. 데이터 원본 또는 통합 문서를 보조 데이터 원본 없이 게시할 수도 있습니다. 이렇게 할 수 있는 이유는 보조 데이터 원본에서 가져와 사용하는 필드인 **Region**이 주 데이터 원본에서 만든 주 그룹으로 대체되었기 때문입니다.