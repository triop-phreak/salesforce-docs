---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e6ee97ca79bf655849715f0d2f6f6f4c83392315abe781fe4aa0b029326faf70
title: Tableau 데이터 모델
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/datasource_datamodel.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/datasource_datamodel.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bcb6341e54018c92efead78593e6f2cecf03b51d5b84a1ca57c1c6df5720db63
description: Understand the Tableau data model's logical and physical layers and build single- or multi-table models.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau 데이터 모델

Tableau에서 만드는 모든 데이터 원본에 데이터 모델이 있습니다. 데이터 모델을 Tableau에 연결된 데이터베이스 테이블의 데이터를 쿼리하는 방법을 알려주는 다이어그램으로 생각할 수 있습니다.

데이터 원본 페이지에서 캔버스에 추가한 테이블은 데이터 모델의 구조를 만듭니다. 데이터 모델은 단일 테이블과 같이 단순한 것부터 관계, 조인 및 유니온의 서로 다른 조합을 사용하는 여러 테이블을 포함하는 복잡한 것까지 다양합니다.

데이터 모델에는 두 가지 계층이 있습니다.

- 데이터 원본 페이지 캔버스에서 처음 보이는 기본 뷰는 데이터 원본의 _논리적 계층_입니다. 논리적 계층에서 관계(또는 이음줄)를 사용하여 데이터를 결합합니다. 이 계층을 데이터 원본 페이지의 관계 캔버스로 간주할 수 있습니다. 자세한 내용은 [다중 테이블 데이터 분석을 위한 관계 사용](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_multitable_normalized.htm)을 참조하십시오.
- 다음 계층은 물리적 계층입니다. 물리적 계층에서 [조인](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_relationships_learnmorepage.htm#where-did-joins-go) 및 유니온을 사용하여 테이블 간의 데이터를 결합합니다. 이 계층에서 각 논리적 테이블은 하나 이상의 물리적 테이블을 포함합니다. 물리적 계층을 데이터 원본 페이지의 조인/유니온 캔버스로 간주할 수 있습니다. 논리적 테이블을 두 번 클릭하여 조인 및 유니온을 보거나 추가합니다.

<table style="width: 865px; margin-left: 0; margin-right: auto;"><colgroup><col style="width: 413px;"><col style="width: 15px;"><col style="width: 437px;"></colgroup><thead><tr><th>논리적 계층</th><th>&nbsp;</th><th>물리적 계층</th></tr></thead><tbody><tr><td style="text-align: center;">이음줄 = 관계</td><td>&nbsp;</td><td style="text-align: center;">벤 다이어그램 = 조인</td></tr><tr><td style="text-align: left;"><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/data_model_logicallayer_ex1_sm.png" alt="관련 테이블 여러 개가 있는 데이터 원본의 최상위 뷰입니다."></td><td style="text-align: center;">&nbsp;</td><td style="text-align: left;"><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/data_model_physlayer_ex1_sm.png" alt="데이터 모델에서 Book(서적), Award(수상) 및 Info(정보) 테이블 간의 관계를 나타낸 다이어그램입니다."></td></tr><tr><td class="caption">관련 테이블 여러 개가 있는 데이터 원본의 최상위 뷰. 이것은 논리적 계층입니다. 논리적 테이블은 관계(이음줄)를 사용하여 결합할 수 있습니다. 또한 조인 유형을 사용하지 않으며 물리적 테이블을 위한 컨테이너처럼 작동합니다.</td><td>&nbsp;</td><td class="caption">논리적 테이블을 두 번 클릭하여 열고 해당 물리적 테이블을 표시합니다. 물리적 테이블은 조인 또는 유니온을 사용하여 결합할 수 있습니다. 이 예제에서 Book 논리적 테이블은 조인된 물리적 테이블 세 개(Book, Award, Info)로 구성됩니다.</td></tr></tbody></table>

| 논리적 계층 |   | 물리적 계층 |
| --- | --- | --- |
| 데이터 원본 페이지의 관계 캔버스 |   | 데이터 원본 페이지의 조인/유니온 캔버스 |
| 여기에 끌어 놓은 테이블을 논리적 테이블이라고 합니다. |   | 여기에 끌어 놓은 테이블을 물리적 테이블이라고 합니다. |
| 논리적 테이블은 다른 논리적 테이블과 연관될 수 있습니다. |   | 물리적 테이블은 다른 물리적 테이블에 조인하거나 유니온할 수 있습니다. |
| 논리적 테이블은 물리적 테이블을 위한 컨테이너와 같습니다. |   | 논리적 테이블을 두 번 클릭하여 해당 물리적 테이블을 표시합니다. |
| 세부 수준은 논리적 테이블의 행 수준입니다. |   | 세부 수준은 병합된 물리적 테이블의 행 수준입니다. |
| 논리적 테이블은 데이터 원본에 병합되지 않고 고유한 상태(정규화된 상태)를 유지합니다. |   | 물리적 테이블은 논리적 테이블을 정의하는 단일 플랫 테이블로 병합됩니다. |

## 데이터 모델의 계층

데이터 원본의 표시되는 최상위 뷰는 데이터 모델의 [논리적 계층](#dm_log_phys)입니다. 여기서 조인 대신 관계를 사용하여 테이블은 결합하기 때문에 이것을 관계 캔버스로 생각할 수도 있습니다.

여러 테이블의 데이터를 결합하는 경우 논리적 계층의 캔버스로 끌어 놓는 각 테이블은 또 다른 테이블과 관계를 가져야 합니다. 관계를 위해 조인 유형을 지정할 필요는 없습니다. 분석 중에 Tableau가 필드와 워크시트의 분석 컨텍스트를 기반으로 적절한 조인 유형을 자동으로 선택합니다.

데이터 모델의 [물리적 계층](#dm_log_phys)은 조인 및 유니온을 사용하여 데이터를 결합할 수 있는 위치입니다. 이 캔버스에서 피벗만 사용할 수 있습니다. 이것을 조인/유니온 캔버스로 간주할 수 있습니다. 이전 버전의 Tableau에서 물리적 계층은 데이터 모델의 유일한 계층이었습니다. 각 논리적 테이블은 하나 이상의 _물리적 테이블_을 포함할 수 있습니다.

> [!TIP]
> 
> **중요**: 여전히 Tableau에서 조인 및 유니온을 사용하는 단일 테이블 데이터 원본을 만들 수 있습니다. Tableau의 단일 테이블 분석 동작은 변경되지 않았습니다. 업그레이드된 통합 문서는 2020.2 이전과 동일한 방식으로 작동합니다.

**자세한 내용**: 관계를 사용하여 데이터를 결합하는 것에 대한 자세한 내용은 다음 항목 및 블로그 게시물을 참조하십시오.

- [관계가 조인과 다른 점](https://help.tableau.com/current/public/desktop/ko-kr/datasource_relationships_learnmorepage.htm)
- [다중 테이블 데이터 분석을 위한 관계 사용](https://help.tableau.com/current/public/desktop/ko-kr/datasource_multitable_normalized.htm)
- [데이터 연관](https://help.tableau.com/current/pro/desktop/ko-kr/relate_tables.htm)
- [관계, 1부: Tableau의 새로운 데이터 모델링 소개(영문)](https://www.tableau.com/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)
- [관계, 2부: 팁과 요령(영문)](https://www.tableau.com/about/blog/2020/5/relationships-part-2-tips-and-tricks)
- [관계, 3부: 여러 관련 테이블에서 질문하기(영문)](https://www.tableau.com/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables)

[Action Analytics](https://action-analytics.com/library/)에서 [Tableau가 관계를 발명한 이유는 무엇입니까?(영문)](https://action-analytics.com/ep-1-why-did-tableau-invent-relationships/)와 같은 동영상 팟캐스트도 참조하십시오. [Library(라이브러리)](https://action-analytics.com/library/)에서 “Video Podcast(동영상 팟캐스트)”를 클릭하여 자세히 알아볼 수 있습니다.

## 데이터 모델 이해

데이터 모델에 논리적(시맨틱) 계층과 물리적 계층이 있습니다. 이제 더 많은 옵션이 제공되므로 분석에 맞는 스키마를 사용하여 데이터를 결합할 수 있습니다.

![관계로 연결된 두 개의 테이블이 있는 논리적 계층과 물리적 테이블에서 논리적 테이블이 어떻게 구성되는지 보여주는 물리적 계층을 표시하는 데이터 모델 다이어그램입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/data_model_layers_sm.png)

각 논리적 테이블은 물리적 계층에 물리적 테이블을 포함합니다.

이전 버전의 Tableau(2020.2 이전)에서는 데이터 원본의 데이터 모델이 조인 및 유니온을 지정할 수 있는 단일 물리적 계층으로 구성되었습니다. 물리적 계층에 추가된(조인 또는 유니온된) 테이블은 분석을 위한 평활화된(비정규화된) 단일 테이블을 만듭니다.

<table style="width: 850px; margin-left: 0; margin-right: auto;"><colgroup><col style="width: 350px;"><col style="width: 20px;"><col style="width: 465px;"></colgroup><thead><tr><th>물리적 계층 데이터 원본</th><th>&nbsp;</th><th>논리적 계층 데이터 원본</th></tr></thead><tbody><tr><td><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/data_model_physical_layer.png" alt="데이터 모델에서 4개의 물리적 테이블 간 연결을 나타낸 다이어그램입니다."></td><td>&nbsp;</td><td><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/data_model_logical_physical.png" alt="논리적 계층과 물리적 계층이 있는 데이터 모델 다이어그램입니다."></td></tr></tbody></table>

논리적 계층의 테이블은 데이터 원본에 병합되지 않고 고유한 상태(정규화된 상태)를 유지하며 기본 세부 수준을 유지합니다.

논리적 테이블은 병합된 물리적 테이블을 위한 컨테이너로 작동합니다. 논리적 테이블은 단일 물리적 테이블을 포함하거나, 조인 또는 유니온을 통해 병합된 여러 물리적 테이블을 포함할 수 있습니다.

### 논리적 테이블에 설명 추가

도구 설명에 나타나는 설명이 논리적 테이블에 있을 수 있습니다. 이러한 도구 설명은 데이터 원본 탭에만 나타납니다.

설명을 추가하려면:

1. 캔버스에서 테이블 선택
2. 하단 패널에서 **설명** 옆에 있는 편집 아이콘(연필) 클릭
3. 서식 있는 텍스트 편집기에 설명 입력

**참고**: 웹 작성에만 해당하는 내용으로, 설명의 모든 링크는 라이브 상태이며 클릭하여 직접 열 수 있습니다.

![필드에 대한 설명이 있는 테이블의 도구 설명이며 아래쪽 패널의 설명 섹션 주위가 하이라이트됨](/tableau/current/ko-kr/public/desktop/ko-kr/Img/environ_workspace_datasource_tabledescriptions.png)

## 새 모델 작성

논리적 계층에 하나 이상의 테이블을 추가하는 경우 필수적으로 데이터 원본에 대한 데이터 모델을 작성합니다. 단일 논리적 테이블로 데이터 원본을 구성하거나 여러 테이블을 캔버스로 끌어다 놓아 더 복잡한 모델을 만들 수도 있습니다.

- 캔버스에 처음 끌어 놓는 테이블이 데이터 원본에서 데이터 모델의 루트 테이블이 됩니다.
- 루트 테이블을 끌어 놓은 후 추가 테이블을 원하는 순서로 끌어 놓을 수 있습니다. 어떤 테이블이 서로 관련되어야 하는지와 각 관계에 대해 정의할 일치하는 필드 쌍을 고려해야 합니다.
- 스타 스키마를 만드는 경우 팩트 테이블을 먼저 끌어 놓은 다음 차원 테이블을 팩트 테이블에 연관시키는 것이 좋습니다.
- 캔버스에서 테이블을 삭제하면 테이블의 관련 하위 항목도 자동으로 삭제됩니다. 루트 테이블을 삭제하면 모델의 다른 모든 테이블도 제거됩니다.
- 각 관계는 하나 이상의 일치하는 필드 쌍으로 구성되어야 합니다. 복합 관계를 만들려면 여러 필드 쌍을 추가합니다. 일치하는 쌍은 동일한 데이터 유형을 가져야 합니다. 데이터 원본 페이지에서 데이터 유형을 변경해도 이 요구 사항은 영향을 받지 않습니다. Tableau는 쿼리에 계속 기초 데이터베이스의 데이터 유형을 사용합니다.
- 계산된 필드를 기반으로 관계를 만들 수 없습니다.
- 관계를 정의할 때 연산자를 사용하여 관계에 사용된 필드를 비교하는 방법을 지정할 수 있습니다.

관계에 대한 자세한 내용은 [데이터 연관](https://help.tableau.com/current/pro/desktop/ko-kr/relate_tables.htm)의 [관계 만들기 및 정의](https://help.tableau.com/current/pro/desktop/ko-kr/relate_tables.htm#create-and-define-relationships)를 참조하십시오.

### 다중 테이블 모델

- 다중 테이블 모델을 만들려면 테이블을 데이터 원본 페이지 캔버스의 논리적 계층에 끌어 놓습니다.  
      
    ![다중 테이블 모델을 만들려면 테이블을 데이터 원본 페이지 캔버스의 논리적 계층에 끌어 놓습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/data_model_multitableanalysis.gif)

데이터 원본 페이지 캔버스의 논리적 계층에 끌어 놓은 테이블은 서로 연관되어야 합니다. 추가 테이블을 논리적 계층 캔버스에 끌어 놓으면 Tableau는 관계를 정의하는 기존 키 제약 조건과 일치하는 필드를 기반으로 관계를 자동으로 만들려고 합니다. 일치하는 필드가 확인되지 않는 경우 사용자가 일치하는 필드를 선택해야 합니다.

제약 조건이 감지되지 않은 경우 **다대다** 관계가 만들어지고 참조 무결성이 **일부 레코드 일치**로 설정됩니다. 이러한 기본 설정은 좋은 선택이며 데이터 원본에 최대한 많은 유연성을 제공합니다. 기본 설정은 완전 외부 조인을 지원하며 분석 중에 조인을 형성하기 전에 테이블 데이터를 집계하여 쿼리를 최적화합니다. 각 테이블의 모든 열 및 행 데이터를 분석에 사용할 수 있게 됩니다.  

테이블을 두 번 클릭하여 모든 논리적 테이블 내부에 더 많은 데이터를 추가할 수 있습니다. 이렇게 하면 데이터 원본 페이지 캔버스의 물리적 계층이 열립니다. 조인 또는 유니온을 사용해야 한다면 물리적 계층 캔버스에 조인하거나 유니온할 테이블을 끌어 놓을 수 있습니다. 물리적 테이블은 해당하는 논리적 테이블에 병합됩니다.

[관계 만들기 및 정의](https://help.tableau.com/current/pro/desktop/ko-kr/relate_tables.htm#create-and-define-relationships)의 단계에 따라 여러 테이블을 결합합니다.

### 단일 테이블 모델

- 단일 테이블 모델을 만들려면 테이블을 데이터 원본 페이지의 논리적 계층 캔버스에 끌어 놓습니다. 그러면 데이터 패널에서 해당 테이블의 필드를 분석에 사용할 수 있습니다.  
      
    ![단일 테이블 분석이 있는 데이터 모델입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/data_model_singletableanalysis.gif)

#### 다른 테이블을 포함하는 단일 테이블 모델

테이블을 두 번 클릭하여 단일 논리적 테이블 내부에 더 많은 데이터를 추가할 수 있습니다. 이렇게 하면 데이터 원본 페이지 캔버스의 물리적 계층이 열립니다. 조인 또는 유니온을 사용해야 한다면 물리적 계층 캔버스에 조인하거나 유니온할 테이블을 끌어 놓을 수 있습니다. 물리적 테이블은 해당하는 논리적 테이블에 병합됩니다.

![두 개의 조인을 사용한 데이터 모델입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/data_model_singletable_joins.gif)

이 예에서는 데이터 원본의 관계 캔버스(논리적 계층)에서 Book 테이블을 보여 줍니다. Book 논리적 테이블을 두 번 클릭하면 조인/유니온 캔버스(물리적 계층)가 열립니다.

이 예에서는 조인을 사용하여 Award 및 Info 테이블을 Book 테이블과 병합합니다. 이 경우 Book과 Award 사이의 조인은 Award 세부 수준에서 일대다입니다. 따라서 Book 및 Info에 대한 측정값이 중복될 수 있습니다. 중복을 방지하려면 Award 및 Info를 Book 논리적 테이블 내부에서 조인하는 대신 Book과 연관시킬 수 있습니다.

## 지원되는 데이터 모델 스키마

Tableau(버전 2020.2 이상)의 데이터 모델링 기능은 스타 및 눈송이 데이터 모델을 비롯한 일반적인 다중 테이블 데이터 시나리오를 쉽게 분석할 수 있도록 설계되었습니다. Tableau 데이터 원본에서 다음과 같은 유형의 모델이 지원됩니다.

### 단일 테이블

차원 및 측정값의 혼합을 포함하는 단일 논리적 테이블에 대한 분석은 Tableau 2020.2 이전 버전처럼 작동합니다. 조인, 유니온, 사용자 지정 SQL 등의 조합을 사용하여 논리적 테이블을 작성할 수 있습니다.

![고객이라는 레이블이 지정된 개체이며, 두 개의 녹색 막대 위에 세 개의 파란색 막대가 놓여 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/data_model_schema1.png)

### 스타 및 눈송이

엔터프라이즈 데이터 웨어하우스에서 데이터는 스타 또는 눈송이 스키마 구조를 갖는 것이 일반적입니다. 이러한 스키마에서 측정값은 중앙 팩트 테이블에 포함되어 있으며 차원은 독립 차원 테이블에 별도로 저장됩니다. 이 데이터 구성은 롤업 및 드릴다운을 비롯한 많은 공통적인 분석 흐름을 지원합니다.

![차원 1, 차원 2, 차원 3 개체와의 관계를 보여주는 라인이 있는 고객 개체입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/data_model_schema2.png)

이러한 모델은 Tableau 2020.2 이상부터 사용할 수 있는 데이터 모델링 기능의 관계를 사용하여 직접 표현할 수 있습니다.

먼저 팩트 테이블을 모델에 끌어 놓은 다음 차원 테이블을 팩트 테이블(스타 스키마)이나 다른 차원 테이블(눈송이 형태)과 연관시킵니다.

일반적으로 올바르게 모델링된 스타 또는 눈송이 스키마에서 팩트 테이블과 차원 테이블 간의 관계는 다대일입니다. 이 정보가 데이터 웨어하우스에 인코딩된 경우 Tableau는 이 정보를 사용하여 자동으로 관계의 성능 옵션을 설정합니다. 그렇지 않은 경우 직접 이 정보를 설정할 수 있습니다. 자세한 내용은 [성능 옵션을 사용하여 관계 쿼리 최적화](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_relationships_perfoptions.htm)를 참조하십시오.

올바르게 모델링된 스타 또는 눈송이 스키마에서 팩트 테이블의 모든 행은 각 차원 테이블에 일치하는 항목이 있습니다. 이것이 참이고 데이터 웨어하우스 무결성 제약 조건에 표현된 경우 Tableau는 이 정보를 사용하여 자동으로 성능 옵션의 참조 무결성 설정을 지정합니다. 일부 팩트 테이블 행이 차원 테이블에 일치하는 행이 없는 경우(“지연 도착 차원” 또는 “조기 도착 팩트”라고도 함), Tableau는 기본적으로 측정값을 계산할 때 모든 행을 유지하지만 차원 머리글을 표시할 때 값이 누락될 수 있습니다. 자세한 내용은 [성능 옵션을 사용하여 관계 쿼리 최적화](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_relationships_perfoptions.htm)를 참조하십시오.

### 둘 이상의 테이블에 측정값이 있는 스타 및 눈송이

일부 스타 또는 눈송이 스키마에서 분석의 모든 측정값은 팩트 테이블에 포함되어 있습니다. 그러나 추가적인 관심 측정값이 분석의 차원 테이블과 관련될 수 있는 경우도 많습니다. 차원 테이블이 측정값을 포함하지 않는 경우에도 분석에서 차원 값을 카운트하거나 다른 방식으로 집계하는 것이 일반적입니다. 이러한 사례에서 팩트 테이블과 차원 테이블 간의 구분은 다소 명확하지 않습니다. 데이터 모델을 볼 때 명확하게 만들려면 데이터 원본 캔버스에 가장 세밀한 테이블을 먼저 추가하고 다른 모든 테이블을 해당 첫 번째 테이블과 관련시키는 것이 좋습니다.

![고객을 세 가지 차원으로 분류하는 방법을 보여주는 데이터 모델입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/data_model_schema3.png)

이러한 테이블을 단일 논리적 테이블로 조인한 경우 차원 테이블의 측정값이 중복될 수 있으며, 결과적으로 LOD 계산이나 COUNT DISTINCT를 사용하여 값을 중복 제거하지 않는 한 왜곡된 집계가 발생합니다. 하지만 대신 이러한 테이블 간에 관계를 만든 경우 Tableau는 조인을 수행하기 전에 측정값을 집계하여 불필요한 중복 문제를 방지합니다. 이렇게 하면 측정값의 세부 수준을 주의하여 추적할 필요가 없습니다.

### 다중 팩트 분석

버전 2024.2 이상에서는 Tableau의 데이터 모델링 기능이 다중 팩트 관계를 사용하여 다중 팩트 분석을 지원합니다. 다중 팩트 관계 데이터 모델을 만드는 방법에 대한 자세한 내용은 다음을 참조하십시오.

- [다중 팩트 관계 데이터 모델 정보](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_mfr_multiple_base_tables.htm)
- [다중 팩트 관계 모델을 사용해야 하는 경우](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_mfr_when_to_use.htm)
- [다중 팩트 관계 데이터 모델 구축](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_mfr_build.htm)

다중 팩트 관계 모델(여러 기본 테이블이 있는 데이터 모델)은 공유 테이블도 모델에 존재하는 경우 모델에서 관련 없는 테이블을 허용합니다. 분석 중에 공유 테이블의 필드는 공통된 공유 차원(예: 같은 위치 또는 같은 시간에 발생)을 기반으로 서로 관련 없는 데이터 테이블을 함께 '스티치'합니다. 각 테이블의 세부 사항이나 기본 세부 수준을 유지하는 등 관계의 모든 이점이 유지됩니다.

단일 기본 테이블 데이터 모델과 마찬가지로, Tableau는 비주얼리제이션의 구조를 기반으로 백그라운드에서 사용할 최상의 조인 유형을 결정합니다. 그러나 다중 팩트 관계 모델에서는 다양한 수준의 관련성을 처리하기 위해 외부 조인과 교차 조인을 포함하도록 조인 옵션이 확장됩니다. 자세한 내용은 [다중 팩트 관계 데이터 모델 정보](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_mfr_multiple_base_tables.htm)를 참조하십시오.

**참고**: 버전 2020.2~2024.1에서는 단일 차원 테이블과 관련된 경우에만 스타 및 눈송이 모델에 팩트 테이블(측정값 포함)을 추가할 수 있습니다.

예를 들어 고객 전방위 분석과 같은 상황에서 둘 이상의 팩트 테이블을 하나로 합쳐 공유 차원을 분석할 수 있습니다. 이러한 팩트 테이블은 차원 테이블이나 각각의 팩트 테이블과 세부 수준이 다를 수 있습니다. 또한 차원 테이블과 다대다 관계를 가질 수 있습니다. 이러한 시나리오에서 Tableau는 집계 전에 값이 중복되지 않게 합니다.

![고객을 세 가지 차원으로 분류하는 방법을 보여주고 매출과 캠페인 간의 연결을 보여주는 데이터 모델입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/data_model_schema5.png)

팩트 테이블을 연관시키는 공유 차원 테이블이 없는 경우에도 사용자 지정 SQL을 사용하거나 다른 차원 테이블의 조인 또는 유니온을 사용하여 동적으로 테이블을 작성할 수 있습니다.

두 팩트 테이블을 공통 차원에 대해 서로 직접 연관시킬 수 있습니다. 이 유형의 분석은 팩트 테이블 중 하나가 공통 차원의 상위 집합을 포함하는 경우 가장 잘 작동합니다.

![매출과 캠페인 간의 관계를 보여주는 데이터 모델입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/data_model_schema6.png)

다음과 같이 단일 기본 테이블 데이터 원본이 아닌 여러 기본 테이블을 사용하여 다중 팩트 관계 모델을 구축해야 할 수 있는 다양한 시나리오가 있습니다.

- **순환 관계**. 순환 관계는 지원되지 않습니다. 주기가 있는 데이터 원본을 구축하려는 경우 다중 팩트 관계를 사용하고 대신 다운스트림 테이블을 다른 기본 테이블로 만들어야 합니다.
- **준수 차원** 및 **상황별 OR 관계**. 동일한 관계 절 집합(예: 날짜 및 위치)에 관련된 일련의 테이블이 있는 경우 해당 차원을 추출하여 대신 공유 테이블로 만들어야 합니다.
    - 여러 관계 절이 모두 참(논리적으로 AND)이어야 테이블이 해당 레코드에 대해 연관성을 갖기 때문에 이는 특히 유용합니다.
    - 대신 한 번에 하나만 참일 수 있는 레코드(상황별 OR)를 분석하려는 경우, 공유 차원 테이블로 데이터 모델을 설정하면 이러한 유연성이 제공됩니다.
- **동등한 혼합**. 혼합을 사용 중이지만 주 및 보조 데이터 원본이 없는 동등한 혼합을 원한다면 혼합의 데이터 원본을 공유 테이블의 연결 필드와 결합하는 데이터 모델을 구축하면 됩니다.

## 데이터 모델의 관계에 대한 요구 사항

- 테이블을 연관시킬 때 관계를 정의하는 필드들은 동일한 데이터 유형이어야 합니다. 데이터 원본 페이지에서 데이터 유형을 변경해도 이 요구 사항은 영향을 받지 않습니다. Tableau는 쿼리에 계속 기초 데이터베이스의 데이터 유형을 사용합니다.
- 지리적 필드를 기반으로 관계를 정의할 수 없습니다.
- 순환 관계는 데이터 모델에서 지원되지 않습니다.

### 관련 테이블의 이점을 제한하는 요소

- 잘 구조화된 모델을 고려하여 만들어지지 않았으며 여러 테이블에 측정값과 차원이 혼합되어 있는 테이블 등에서, 테이블의 불필요한 데이터(dirty data)는 다중 테이블 분석을 더 복잡하게 만들 수 있습니다.
- 데이터 원본 필터를 사용하면 데이터의 조인 선별을 수행하는 Tableau 기능이 제한됩니다. 조인 선별은 Tableau가 불필요한 조인을 제거하여 쿼리를 간소화하는 방법을 나타내는 용어입니다.
- 테이블의 관계 간에서 일치하지 않는 값이 많습니다.