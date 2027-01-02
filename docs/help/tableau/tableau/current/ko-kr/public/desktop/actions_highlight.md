---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d00acfe007a3102fad42419c31fb11fe4f44f951197cd41877477889414e83fc
title: 하이라이트 동작
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/actions_highlight.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/actions_highlight.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fa27451155b66064aa01a126121bfeff8029440ed98469d679b0f9bdc46bc666
description: Use highlight actions to call attention to related marks by coloring them and dimming all others.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 하이라이트 동작

하이라이트 동작을 사용하면 특정 마크에 색상을 지정하고 다른 모든 마크는 흐리게 표시하여 해당 마크를 하이라이트할 수 있습니다. 다양한 도구를 사용하여 뷰에서 마크를 하이라이트할 수 있습니다. 예를 들어 하이라이트할 마크를 수동으로 선택하거나, 색상 범례를 사용하여 관련 마크를 선택하거나, 하이라이터를 사용하여 컨텍스트에서 마크를 검색하거나, 고급 하이라이트 동작을 만들 수 있습니다.

다음 표에서는 뷰, 대시보드 또는 스토리에서 마크를 하이라이트할 때 사용할 수 있는 다양한 방법에 대해 설명합니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">하이라이트 방법</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">이점</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">적합한 경우</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/public/desktop/ko-kr/inspectdata_pan_zoom.htm#Select" class="xref">마크 선택</a></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>뷰에서 하이라이트할 마크 그룹을 수동으로 선택합니다.</li><li><p>선택 내용은 통합 문서와 함께 저장됩니다.</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>선택한 마크를 수동으로 하이라이트하고 다른 마크는 흐리게 표시하려는 경우</li><li><p>작은 도메인이나 소량의 데이터가 있는 뷰에 적합합니다.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">범례</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>단방향 및 양방향 하이라이트를 지원합니다.</li><li><p>색상, 크기 또는 모양을 기준으로 하이라이트합니다.</p></li><li><p>툴바에서 통합 문서 또는 시트에 대한 하이라이트 동작을 사용하거나 사용하지 않도록 설정할 수 있습니다.</p></li><li><p>선택 내용은 통합 문서와 함께 저장되며 대시보드 및 스토리에 포함하거나 게시할 때 포함할 수 있습니다.</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>뷰에서 선택적 멤버에 집중하고 다른 멤버는 흐리게 표시하고 싶은 경우</li><li><p>범례만 사용하거나 범례와 뷰를 사용하여 하이라이트하려는 경우</p></li><li><p>작은 도메인이나 소량의 데이터가 있는 뷰에 적합합니다.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">하이라이터</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>키워드를 사용하여 뷰에서 데이터 요소를 검색하거나 드롭다운 목록에서 선택합니다.</li><li><p>다른 데이터 요소의 컨텍스트는 유지하면서 마크를 하이라이트합니다.</p></li><li><p>기초 데이터가 업데이트되면 값이 자동으로 업데이트됩니다.</p></li><li><p>워크시트에 추가된 하이라이터가 대시보드 및 스토리에도 나타납니다.</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>뷰에 포함된 불연속형 필드에 대해 마크 하나 또는 마크 그룹을 하이라이트하려는 경우</li><li><p>즉각적인 하이라이트를 통해 임시 비교를 수행하려는 경우</p></li><li><p>큰 도메인이나 많은 양의 데이터가 있는 뷰에 적합합니다.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">동작(<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 만 해당)</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>정의한 조건을 기반으로 데이터를 하이라이트합니다.</li><li><p>하이라이트 동작을 적용할 원본 및 대상 시트를 지정합니다.</p></li><li><p>하이라이트에 사용할 필드를 지정합니다.</p></li><li><p>한 번의 클릭으로 다양한 유형의 작업을 실행하도록 지정할 수 있습니다(예: 필터 및 하이라이트).</p></li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><ul><li>대시보드에 대화식 탐색 기능을 추가하려는 경우</li><li><p>대시보드에서 특정 필드를 사용하여 데이터 요소를 하이라이트하려는 경우</p></li></ul></td></tr></tbody></table>

## 이 섹션의 다른 문서