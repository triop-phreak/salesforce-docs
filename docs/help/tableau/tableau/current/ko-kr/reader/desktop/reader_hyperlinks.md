---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2da081c84c36cbc24a57475abc9eba53d6f6a2bdd86179e65d43189da015fe43
title: 연결된 데이터에 액세스하는 동작 사용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/reader/desktop/reader_hyperlinks.md
canonical_url: https://help.tableau.com/current/reader/desktop/ko-kr/reader_hyperlinks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aac8d887315a7fb81861e292c56fffc27ee4f115ef3089fda0f7e5d202f88afb
description: 일부 뷰에는 한 가지 뷰의 정보를 다른 뷰와 연결하거나 외부 정보에 연결하는 동작이 포함되어 있을 수 있습니다
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 연결된 데이터에 액세스하는 동작 사용

일부 뷰에는 한 가지 뷰의 정보를 다른 뷰와 연결하거나 외부 정보에 연결하는 _동작_이 포함되어 있을 수 있습니다. 동작을 통해 데이터에 컨텍스트를 추가하고 분석 결과를 웹 페이지, 파일 및 기타 워크시트에 연결할 수 있습니다. 예를 들어, 특정 거주지의 가정 판매량을 보여 주는 뷰의 경우 거주지 관련 인구 데이터, 주택 위성 이미지 및 해당 지역의 유사한 주택을 보여 주는 워크시트를 가리키는 세 가지 링크가 있을 수 있습니다.

Reader에는 다음 세 가지 종류의 동작이 있을 수 있습니다.

- 필터 동작 - 필터 동작은 한 뷰에서 선택한 내용을 사용하여 다른 뷰에 표시된 데이터를 필터링합니다.
- 하이라이트 동작 - 하이라이트 동작은 한 뷰에서 선택한 내용을 사용하여 다른 뷰의 관련 데이터를 하이라이트합니다.
- URL 동작 - URL 동작은 웹 페이지, 파일 또는 다른 웹 리소스를 가리킵니다.

동작은 마크 위에 포인터를 놓거나 마크를 마우스 오른쪽 단추로 클릭해서 메뉴 옵션을 선택하여 간단히 실행할 수 있습니다.

참고: 하이퍼링크가 모든 워크시트와 마크에 대해 항상 표시되는 것은 아닙니다. 하이퍼링크는 데이터 원본의 특정 필드에 매핑되기 때문에 매핑된 필드를 사용하는 워크시트 및 필요한 매개 변수가 포함된 마크에만 링크를 사용할 수 있습니다.

예를 들어 아래 뷰는 Reader의 맵 뷰에서 특정 위치의 위성 이미지에 대한 URL 링크를 보여 줍니다.

![](/tableau/current/ko-kr/reader/desktop/ko-kr/Img/links3_522x470.png)