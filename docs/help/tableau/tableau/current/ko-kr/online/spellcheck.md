---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 04f18f2830998a7f6966399a666509f9899456fb6907d4cb435aa6e6ce3f0b2d
title: 맞춤법 검사(Tableau Cloud 및 Tableau Server만 해당)
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/spellcheck.md
canonical_url: https://help.tableau.com/current/online/ko-kr/spellcheck.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dd81df02bd316da66ee0d4f07922d6ff106d937a953f712bec9a50b47016e191
description: Use your browser's spell check on rich text content in Tableau.
products:
  - Tableau Server
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 맞춤법 검사(Tableau Cloud 및 Tableau Server만 해당)

Tableau 2024.2부터 웹 브라우저에 내장된 맞춤법 검사 기능을 사용하여 Tableau의 다음 서식 있는 텍스트 작성 구성 요소에서 맞춤법 오류를 식별하고 텍스트 콘텐츠의 올바른 맞춤법 제안을 찾을 수 있습니다.

- 도구 설명
- 캡션
- 워크시트 제목
- 대시보드 제목
- 대시보드 설명
- 범례 제목
- 필터 컨트롤 제목
- 매개 변수 컨트롤 제목
- 주석
- 하이라이터 컨트롤 제목
- 페이지 컨트롤 제목
- 스토리 제목
- 스토리 설명
- 마크 레이블
- 비주얼리제이션 대체 텍스트
- 필드 댓글
- 그룹 및 별칭 편집 대화 상자

이렇게 다양한 작성 구성 요소에 텍스트를 입력할 때 철자 오류 가능성이 있는 것으로 식별된 단어에 플래그가 지정됩니다. 예를 들어 Google Chrome이나 Safari를 사용하는 경우 단어에 구불구불한 빨간색 밑줄이 그어집니다. 단어를 마우스 오른쪽 단추로 클릭하면 웹 브라우저에서 제안한 맞춤법 목록을 볼 수 있습니다.

SQL 요소를 사용하여 사용자 지정 필드명을 만드는 것과 같은 Tableau 특성에는 현재 맞춤법 검사가 지원되지 않습니다.

이 기능은 웹 브라우저에 의해 구동되므로 브라우저에서 제공하는 형태와 맞춤법 권장 사항에는 약간의 차이가 있을 수 있습니다. 텍스트에 플래그가 잘못 지정된 경우 웹 브라우저의 로컬 단어 라이브러리에 단어를 추가할 수 있습니다.

사용 중인 웹 브라우저에 따라 기능이 설정되어 있는지 여부와 지원되는 언어가 결정됩니다. 맞춤법 검사를 해제하려면 웹 브라우저의 맞춤법 검사 설정에서 수행하면 됩니다.

## 지원되는 브라우저 및 언어

Tableau는 영어(미국), 영어(영국), 네덜란드어, 프랑스어(프랑스), 프랑스어(캐나다), 독일어, 이탈리아어, 스페인어, 포르투갈어(브라질), 스웨덴어, 일본어, 한국어, 중국어 번체, 중국어 간체 및 태국어로 제공됩니다.

이 기능은 웹 브라우저에서 구동되므로 브라우저 설명서를 확인하여 해당 브라우저가 선택한 언어의 맞춤법 검사를 지원하는지 확인하십시오.