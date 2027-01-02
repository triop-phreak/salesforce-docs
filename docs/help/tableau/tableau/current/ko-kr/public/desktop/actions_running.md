---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2a7de76f371f2a16bb4231b1c5b1797de6320d0edcb7f8c4272763e5a017f540
title: 동작 실행
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/actions_running.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/actions_running.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 71a6bf4202c694f5857848d42bb5686ad4e46ab32563df7d6bf17ad7bea1b039
description: Choose how users trigger actions in Tableau using Hover, Select, or Menu interaction methods.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 동작 실행

동작을 만든 방식에 따라 다음 세 가지 방법 중 하나를 사용하여 동작을 실행할 수 있습니다.

- 마우스오버 - 뷰에서 동작을 실행할 마크 위에 포인터를 놓습니다. 이 옵션은 대시보드 내의 하이라이트 및 필터 동작에 효과적입니다.
- 선택 - 뷰에서 작업을 실행할 마크를 클릭합니다. 이 옵션은 모든 유형의 동작에 효과적입니다.
- 메뉴 - Tableau Desktop의 뷰에서 선택한 마크를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 상황에 맞는 메뉴에서 옵션을 선택합니다. Tableau Server 또는 Tableau Cloud의 뷰에서 선택한 마크를 마우스 왼쪽 단추로 클릭(Mac의 경우 그냥 클릭)하고 상황에 맞는 메뉴를 표시합니다. 이 옵션은 필터 및 URL 동작에 효과적입니다.

<table class="TableStyle-Basic-NoBorder" style="text-align: left;border-top: none;border-bottom: none;border-left: none;border-right: none;mc-table-style: url('Resources/TableStyles/Basic-NoBorder.css');" cellspacing="0"><colgroup><col title="1" style="width: 26;" class="Column-Column1"><col title="2" style="width: 26;" class="Column-Column1"><col title="3" style="width: 49;" class="Column-Column1"></colgroup><tbody style="vertical-align: top;"><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><span class="uicontrol">마우스오버</span></td><td class="BodyE-Column1-Body1"><span class="uicontrol">선택</span></td><td class="BodyD-Column1-Body1"><span class="uicontrol">메뉴</span></td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/actions2.png" style="text-align: center;" alt="점 클러스터가 두 개인 분산형 차트입니다."></td><td class="BodyB-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/actions4.png" style="text-align: center;" alt="점 클러스터가 두 개이고 커서로 하나의 마크를 선택하고 있는 분산형 차트입니다."></td><td class="BodyA-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/actions1.png" style="text-align: center;" alt="제품 이름, 배송 형태, 수익 및 품질이 표시된 도구 설명입니다."></td></tr></tbody></table>

모든 워크시트와 마크에 대해 링크가 항상 표시되는 것은 아닙니다. 링크는 데이터 원본의 특정 필드에 매핑되기 때문에 매핑된 필드를 사용하는 워크시트에만 링크를 사용할 수 있습니다. 예를 들어 위도 및 경도를 모두 매개 변수로 사용하는 하이퍼링크를 링크에 추가하는 경우 위도 및 경도를 사용하는 워크시트에 대한 링크만 뷰에서 사용할 수 있습니다. 또한 이 링크는 관련 값이 포함된 마크 및 머리글에서만 사용할 수 있습니다.