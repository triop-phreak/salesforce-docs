---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5c0a86dddacdc026451f97ffd18631f9e6e60a472ce39d06e78dc86e7587b42f
title: 데이터 모델 보기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/viewdatamodel.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/viewdatamodel.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 391ccd5544f46259438e307a5e4d830d4e94c82f7bd5759b7cb760695bad7c75
description: Use View Data Model to understand the structure of your data source.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터 모델 보기를 사용하여 데이터 원본 이해

데이터 모델 보기를 사용하면 비주얼리제이션의 컨텍스트에서 데이터 원본의 구조를 볼 수 있습니다. 테이블의 연관성을 확인하기 위해 비주얼리제이션과 데이터 원본 탭 사이를 전환하는 대신, 시트 탭에서 대화 상자를 열 수 있습니다. 계산 에디터와 마찬가지로 이 대화 상자를 사용하면 비주얼리제이션을 연 상태에서 비주얼리제이션과 상호 작용할 수 있습니다.

## 데이터 모델 보기 설정

데이터 모델 보기 대화 상자에 액세스하려면 워크시트 메뉴를 열고 데이터 모델 보기를 선택합니다.

- 또한 바로 가기 키 Ctrl+Shift+I(Windows) 또는 Command+Shift+I(Mac)를 사용합니다.

비주얼리제이션을 만드는 동안 시각적 보조 도구로 활성 데이터 원본의 데이터 모델을 보여주는 대화 상자가 나타납니다.

![데이터 모델 보기 대화 상자가 열려 있는 Tableau 작성 UI](/tableau/current/ko-kr/public/desktop/ko-kr/Img/viewdatamodel.png)

## 데이터 모델 보기 사용

**미사용 테이블 숨기기**

미사용 테이블 숨기기를 설정한 상태에서 비주얼리제이션에 필드를 추가하거나 제거하면 데이터 모델 보기 다이어그램이 자동으로 업데이트됩니다. 이 기능은 [여러 기본 테이블이 있는 데이터 원본에서 필드 수준 관련성을 이해](https://www.google.com/url?q=https://help.tableau.com/current/pro/desktop/ko-kr/datasource_mfr_multiple_base_tables.htm%23fieldlevel-relatedness-in-the-analysis&sa=D&source=docs&ust=1732549180113477&usg=AOvVaw3EpjTNuL_nmSIkkr5zC28v)하는 데 특히 유용할 수 있습니다.

**필드의 원본 테이블 확인**

선반에서 알약 모양 필드를 선택하면 데이터 모델에서 해당 필드의 기본 테이블이 하이라이트됩니다. 이 이미지에서 색상 선반의 **Bus Rider(버스 이용객)** 필드는 **Students(학생)** 테이블에서 가져온 것이며, 테이블 주변의 빛나는 효과로 이를 알 수 있습니다.

![](/tableau/current/ko-kr/public/desktop/ko-kr/Img/viewdatamodel_indicatedtable.png "데이터 모델 보기 대화 상자에서 관련 테이블 주변에 빛나는 효과")

**읽기 전용**

데이터 모델 보기는 읽기 전용이며 데이터 모델의 세부 정보(예: 관계 절 또는 관계의 성능 옵션 설정 또는 테이블의 기초 물리적 계층)를 검사할 수 없습니다. 해당 세부 정보는 데이터 원본 탭에서만 사용할 수 있습니다.

## 다중 데이터 원본 사용

데이터 모델 보기는 활성 데이터 원본을 표시합니다. 어떤 데이터 원본이 활성으로 간주되는지는 비주얼리제이션에 필드가 있는지 여부에 따라 달라집니다.

- **시트 탭에 사용 중인 필드가 하나 이상 있는 경우**, 대화 상자에는 데이터 패널에서 어떤 데이터 원본이 선택되었는지에 관계없이 항상 해당 데이터 원본이 표시됩니다.
    - 큐브 데이터 원본이나 활성 데이터 혼합이 있는 워크시트의 경우 데이터 모델을 표시할 수 없습니다.
- **시트 탭이 비어 있는 경우**, 데이터 모델 보기 대화 상자에는 데이터 패널에서 선택된 모든 데이터 원본이 표시됩니다. 데이터 원본을 전환하여 각 데이터 모델을 차례로 볼 수 있습니다.
- **맵 계층이 있는 경우**, 여러 데이터 원본이 관련되어 있는 경우 활성 맵 계층에 따라 활성화되는 데이터 원본이 결정됩니다.

## 미사용 테이블 숨기기

미사용 테이블 숨기기 전환 기능을 사용하면 전체 데이터 원본을 보는 것과 비주얼리제이션에서 사용 중인 테이블만 표시하는 축소된 버전 간에 전환할 수 있습니다. 여기서 _사용 중_이라는 것은 테이블이 다음 중 하나라는 것을 의미합니다.

- 비주얼리제이션에 필드가 있음
- 서로 직접적인 관계가 없는 테이블에서 비주얼리제이션에 사용되는 필드와 관계를 설정하는 데 사용되는 통과 테이블임.

![비주얼리제이션에서 두 개의 필드만 사용 중일 때 세 개의 테이블을 표시하는 데이터 모델 보기 대화 상자](/tableau/current/ko-kr/public/desktop/ko-kr/Img/viewdatamodel_passthroughtable.png)

이 경우 비주얼리제이션은 인벤토리 테이블의 필드와 하위 범주 테이블의 필드 두 개로 구성됩니다. 미사용 테이블 숨기기가 설정되어 있을 때 제품 테이블이 표시되는 이유는 재고 및 하위 범주 테이블이 모두 제품과 관련이 있지만 서로 직접적으로 관련이 없기 때문입니다. 제품은 통과 테이블이며 데이터 모델 다이어그램에 필요합니다.

**참고**: 빈 워크시트에서는 미사용 테이블 숨기기를 사용할 수 없습니다.