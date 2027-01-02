---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 086cf8610bfad27d5f1e1d7cd9eb3f17cd44c6f1ce62829e19a62e4964196424
title: Tableau Public에서 게시된 데이터 원본으로 작업
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/public_pds.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/public_pds.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 855b629bcbb758bcf30837269f0152ae0cbd66aac4187ec34890eaa0ac995140
description: Tableau Public에서 비주얼리제이션을 만들려면 먼저 시각화하려는 데이터에 연결해야 합니다
products:
  - Tableau Public
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Public에서 게시된 데이터 원본으로 작업

Tableau Public에서 비주얼리제이션을 만들려면 먼저 시각화하려는 데이터에 연결해야 합니다.파일에 연결하거나, 클라우드의 데이터에 대한 커넥터를 사용하거나, 게시된 데이터 원본에 연결하는 옵션이 있습니다.Tableau Public에서 데이터에 연결하는 방법에 대한 자세한 내용은 [Creator: 웹에서 데이터에 연결](https://help.tableau.com/current/public/desktop/ko-kr/creator_connect.htm)을 참조하십시오.

파일에 연결하거나 커넥터를 사용하는 경우 데이터 추출 및 연결 정보가 비주얼리제이션에 내장됩니다. 여러 비주얼리제이션에서 동일한 파일을 데이터 원본으로 사용하려면 각 비주얼리제이션마다 파일을 별도로 업로드해야 합니다. 게시된 데이터 원본은 비주얼리제이션과 데이터를 분리하므로 여러 비주얼리제이션이 동일한 데이터 원본에 연결할 수 있으며, 해당 데이터 원본은 독립된 엔터티로 관리됩니다.즉, 게시된 데이터 원본이 업데이트되면 연결된 모든 비주얼리제이션에 이러한 변경 사항이 반영됩니다.

## 게시된 데이터 원본에서 비주얼리제이션 만들기

게시된 데이터 원본에 연결하면 Tableau Public에서 실험해 보는 것이 쉬워집니다.게시된 데이터 원본이 있다면, Tableau에서 사용할 수 있도록 적절한 데이터를 찾고 이를 올바른 형식으로 변환하는 데 대해 걱정할 필요가 없습니다.게시된 데이터 원본은 바로 연결할 수 있는 상태로 Tableau Public 웹 사이트에 나열됩니다.

**참고:** Tableau Public Desktop Edition에서는 게시된 데이터 원본에 연결할 수 없습니다.

1. Tableau Public 웹 사이트에서 [게시된 데이터 원본](https://public.tableau.com/ko-kr/app/published-data-sources)으로 이동합니다.데스크톱 컴퓨터를 사용하여 이 페이지에 액세스해야 합니다.휴대기기에서는 비주얼리제이션을 만들 수 없습니다.
2. 데이터 원본의 설명을 읽고 흥미를 유발하는 데이터 원본을 찾습니다.
3. 데이터 원본의 '동작'에서 비주얼리제이션 만들기를 선택합니다. 데이터 시각화를 시작할 수 있는 Tableau Public 웹 작성 캔버스로 바로 이동됩니다.

Tableau Public 웹 작성에서 비주얼리제이션을 처음부터 만들 때 게시된 데이터 원본에 연결할 수도 있습니다.비주얼리제이션을 만들 때 표시되는 데이터에 연결 대화 상자에서 'Tableau Public 기반'을 선택하여 게시된 데이터 원본을 찾아봅니다.

## 게시된 데이터 원본 만들기

여러 비주얼리제이션에서 동일한 데이터 원본을 재사용하려면 게시된 데이터 원본을 만들면 됩니다.데이터 원본을 Tableau Public에 게시하면 다른 사용자가 해당 데이터 원본을 기반으로 비주얼리제이션을 만들 수 있습니다.게시된 데이터 원본을 만드는 옵션이 프로필에 표시되지 않으면 데이터 원본을 만들 수 있는 사용 권한이 없는 것입니다.

1. Tableau Public의 내 프로필에서 만들기 > 데이터 원본을 선택합니다.
2. 데이터에 연결 대화 상자에서 데이터 원본에 사용할 파일 또는 커넥터를 선택합니다.
3. 데이터 원본 탭에서 데이터를 캔버스로 끌어온 다음 관계 또는 조인을 구성합니다.데이터 원본을 구성하는 방법에 대한 자세한 내용은 [데이터 원본 설정](https://help.tableau.com/current/public/desktop/ko-kr/datasource_prepare.htm)을 참조하십시오.
4. 데이터 구성을 마쳤으면 다른 이름으로 게시…를 선택합니다.
5. 데이터 원본의 이름을 입력한 다음 게시를 선택합니다.
6. 데이터 원본에 대한 설명 및 태그를 추가합니다.설명에는 데이터 원본에 포함된 항목, 데이터의 출처 또는 기타 세부 정보를 입력합니다.이 설명은 다른 사용자가 데이터 원본을 사용할지 여부를 결정하는 데 도움이 됩니다.태그에는 데이터 원본을 분류할 단일 태그를 입력합니다.

프로필에 있는 데이터 원본 탭으로 이동됩니다.동작 열에서 데이터 원본을 편집할 수 있습니다.

## 게시된 데이터 원본 편집 또는 삭제

게시한 데이터 원본은 Tableau Public 프로필에 나열됩니다.데이터 원본을 게시한 후 동작 열의 옵션을 사용하여 메타데이터나 데이터 원본 자체를 편집할 수 있습니다.게시된 데이터 원본을 변경하면 해당 데이터 원본에 연결된 모든 비주얼리제이션에 반영됩니다.게시된 데이터 원본을 삭제하는 경우 다른 사용자가 해당 데이터 원본을 기반으로 비주얼리제이션을 만들었다면 해당 비주얼리제이션이 손상됩니다.

1. Tableau Public 프로필에서 **데이터 원본** 탭을 선택합니다.
2. 동작 열에서 추가 동작(⋮) 메뉴를 선택합니다.
3. 수행할 동작을 선택합니다.데이터 원본을 편집하고, 데이터 원본의 이름을 바꾸고, 데이터 원본의 태그를 변경하고, 데이터 원본의 설명을 편집하고, 데이터 원본을 삭제할 수 있습니다.