---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7888045630086bf9062c666a2ca2310c97f8046ec743d8013ee210bc68d5f2da
title: 다중 테이블 데이터 분석을 위한 관계 사용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/datasource_multitable_normalized.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/datasource_multitable_normalized.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b8a870449338d33c3e2c930e481406604c4f7345511494f386206ddc593f0825
description: Use relationships to combine multiple tables for analysis without flattening them.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 다중 테이블 데이터 분석을 위한 관계 사용

데이터 원본 탭 캔버스로 끌어 놓은 테이블은 관계를 사용합니다. 관계는 Tableau에서 분석을 위해 데이터를 결합하는 유연한 방식입니다.

관계를 두 테이블 간의 계약으로 간주할 수 있습니다. 이러한 테이블의 필드를 사용하여 비주얼리제이션을 작성하는 경우 Tableau는 해당 계약에 따라 데이터를 가져와 적절한 조인으로 쿼리를 작성합니다.

관계를 사용하면 데이터 준비 및 분석이 더 쉬워지고 보다 직관적이 되므로 데이터를 결합할 때 처음에 관계를 사용하는 것이 좋습니다. [조인은 꼭 필요한 경우에만 사용하십시오](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_datamodel_faq.htm#can-i-use-joins-between-logical-tables). 관계 만들기의 기본 사항에 대해 자세히 알아보려면 이 동영상(5분)을 시청하십시오.

**참고**: 이 동영상에 나온 관계 편집용 인터페이스는 현재 릴리스와 약간 다르지만 기능은 같습니다.

다음 Tableau 블로그 게시물에서 관계가 작동하는 방식에 대해 자세히 알아보십시오.

- [관계, 1부: Tableau의 새로운 데이터 모델링 소개(영문)](https://www.tableau.com/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)
- [관계, 2부: 팁과 요령(영문)](https://www.tableau.com/about/blog/2020/5/relationships-part-2-tips-and-tricks)
- [관계, 3부: 여러 관련 테이블에서 질문하기(영문)](https://www.tableau.com/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables)

[Action Analytics](https://action-analytics.com/library/)에서 [Tableau가 관계를 발명한 이유는 무엇입니까?(영문)](https://action-analytics.com/ep-1-why-did-tableau-invent-relationships/)와 같은 동영상 팟캐스트도 참조하십시오. [Library(라이브러리)](https://action-analytics.com/library/)에서 “Video Podcast(동영상 팟캐스트)”를 클릭하여 자세히 알아볼 수 있습니다.

Tableau 버전 2024.2 이상에서 Tableau 데이터 모델은 다중 팩트 관계를 통해 다중 팩트 분석 및 공유 차원을 지원합니다. 자세한 내용은 [다중 팩트 관계 데이터 모델 정보](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_mfr_multiple_base_tables.htm), [다중 팩트 관계 모델을 사용해야 하는 경우](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_mfr_when_to_use.htm) 및 [다중 팩트 관계 데이터 모델 구축](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_mfr_build.htm)을 참조하십시오.

새 데이터 원본 및 통합 문서를 작성합니까?

테이블을 데이터 원본 페이지 캔버스에 끌어 놓아 데이터 원본 작성을 시작합니다.

데이터 원본이 분석에 필요한 모든 차원 및 측정값 필드를 포함하는 단일 테이블을 구성할 수 있습니다.

![단일 테이블 분석이 있는 데이터 모델입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/data_model_singletableanalysis.gif)

또는 더 많은 테이블을 끌어 놓고 해당 관계를 정의하여 다중 테이블 데이터 원본을 만들 수 있습니다.

![데이터 원본 패널에서 데이터 관계를 만듭니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/data_model_createrelationship.gif)

관계 사용을 시작하는 것에 대해서는 이 짧은 동영상(1분)을 시청하십시오.

**참고**: 이 동영상에 나온 관계 편집용 인터페이스는 현재 릴리스와 약간 다르지만 기능은 같습니다.

관계 사용에 대한 자세한 내용은 [데이터 연관](https://help.tableau.com/current/pro/desktop/ko-kr/relate_tables.htm), [관계가 조인과 다른 점](https://help.tableau.com/current/server-linux/ko-kr/datasource_relationships_learnmorepage.htm), [Tableau 데이터 모델](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_datamodel.htm) 및 [관계 만들기 및 정의](https://help.tableau.com/current/pro/desktop/ko-kr/relate_tables.htm#create-and-define-relationships)를 참조하십시오.

자세한 내용은 [데이터 원본 및 분석의 변경된 기능](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_datamodel_whatschanged.htm) 및 [관계, 데이터 모델 및 데이터 원본에 대한 질문](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_datamodel_faq.htm)을 참조하십시오.

오래된 통합 문서 또는 데이터 원본을 엽니까?

2020.2 이전의 통합 문서 또는 데이터 원본을 2020.2에서 여는 경우 데이터 원본이 캔버스에서 단일 논리적 테이블로 나타나고 이름은 "마이그레이션된 데이터" 또는 원래 테이블 이름입니다. 데이터는 보존되며 통합 문서를 이전과 마찬가지로 계속 사용할 수 있습니다.

![데이터 원본에 조인되거나 유니온된 여러 테이블이 포함된 경우 "마이그레이션된 데이터"라는 이름의 단일 논리적 테이블이 표시됩니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/data_model_migrated_data.gif)

단일 논리적 테이블을 구성하는 물리적 테이블을 보려면 해당 논리적 테이블을 두 번 클릭하여 물리적 계층에서 엽니다. 그러면 조인 및 유니온을 포함한 기초 물리적 테이블이 표시됩니다.

자세한 내용은 [데이터 원본 및 분석의 변경된 기능](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_datamodel_whatschanged.htm) 및 [관계, 데이터 모델 및 데이터 원본에 대한 질문](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_datamodel_faq.htm)을 참조하십시오.

## 이 섹션의 다른 문서