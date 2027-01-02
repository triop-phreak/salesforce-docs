---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b9b568e5d16237fa14bd7fcf7a545918bcf63605ff251a494da7f754cc1571f1
title: 언어 및 로캘
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/workbook_language.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/workbook_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 62d73bc4e1a1bf14857055ef91c2813d7c428a726aebe3f0c5b42bcbd5ca8a11
description: Set the language and locale for Tableau Desktop and workbooks.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 언어 및 로캘

날짜 및 숫자 형식을 구성하려면 파일 > 통합 문서 로캘을 선택합니다.기본적으로 로캘은 자동으로 설정되어 있습니다. 이 경우 통합 문서를 열 때의 로캘이 사용됩니다.이 옵션은 여러 언어로 표시할 통합 문서를 작성 중이며 그에 맞게 날짜와 숫자를 업데이트하려는 경우에 유용할 수 있습니다.특정 로캘을 선택하면 누가 파일을 열든 관계없이 통합 문서가 변경되지 않습니다.

Tableau는 통합 문서 로캘을 결정하기 위해 다음을 순서대로 확인합니다.

1. 통합 문서 로캘(명시적 설정)
2. Windows 로캘 또는 Mac 언어
3. Tableau 언어

위 항목 중 아무것도 설정되지 않은 경우에는 통합 문서 로캘이 기본값인 영어로 설정됩니다.

## 요일 정렬

Tableau가 올바른 시간순으로 요일을 정렬할 수 있도록 통합 문서 로캘을 설정해야 합니다.그렇지 않으면 Tableau가 요일 이름을 사전순으로 정렬합니다.로캘이 적합한 경우 요일을 수동으로 정렬할 수 있습니다.자세한 내용은 [비주얼리제이션의 데이터 정렬](https://help.tableau.com/current/public/desktop/ko-kr/sortgroup_sorting_computed_howto.htm)을 참조하십시오.