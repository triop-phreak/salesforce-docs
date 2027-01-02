---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ce4fc4b1c7c4de97b084a2e4e10ace3aaf75b29a8ccd43dc6d144a41f5b6279e
title: 反白顯示動作
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/actions_highlight.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/actions_highlight.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 737e9bcf212a39deb2382e1aa1a9f4c679fd4109d3e924708a0a88b5480767da
description: Use highlight actions to call attention to related marks by coloring them and dimming all others.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 反白顯示動作

透過為特定標記著色，灰顯其他所有標記，反白顯示動作可以引起對感興趣的標記的注意。您可以在檢視中使用各種工具反白顯示標記。例如，您可以手動選取要反白顯示的標記，使用圖例選取相關標記，使用螢光筆在上下文中搜尋標記或建立高級反白顯示動作。

下表描述了不同的方法，您可以使用這些方法在檢視、儀表板或故事中反白顯示標記。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">反白顯示方法</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">好處</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">當您可能要使用此項時</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/public/desktop/zh-tw/inspectdata_pan_zoom.htm#Select" class="xref">選取標記</a></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>手動選取要在檢視中反白顯示的一組標記。</li><li><p>您的選取會隨工作簿一起儲存。</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>當您想要手動反白顯示選取的標記並灰顯所有其他項時。</li><li><p>完全適用於具有少量資料的小型網域或檢視。</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">圖例</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>支援單向和雙向反白顯示。</li><li><p>反白顯示顏色、大小或形狀。</p></li><li><p>您可以從工具列中對工作簿或工作表停用或啟用反白顯示動作。</p></li><li><p>所選內容與工作簿一起儲存，並且可在儀表板中以及在發佈時將它們包含在內。</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>當您想要重點關注視圖中的某些成員並灰顯所有其他項時。</li><li><p>當您想要只使用圖例或使用圖例和檢視進行反白顯示時。</p></li><li><p>完全適用於具有少量資料的小型網域或檢視。</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">螢光筆</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>使用關鍵字搜尋檢視中的資料點，或者從下拉清單中進行選取。</li><li><p>反白顯示標記，同時維護其他資料點的上下文。</p></li><li><p>當基礎資料更新時，自動更新值。</p></li><li><p>新增到工作表中的螢光筆也會出現在儀表板和故事中。</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>當您想要為包含在檢視中的離散欄位反白顯示一個標記或一組標記時。</li><li><p>當您想要使用即時反白顯示功能進行特殊比較時。</p></li><li><p>完全適用於大型網域和巨量資料。</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">動作（僅限 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>）</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>根據您定義的標準反白顯示資料。</li><li><p>指定反白顯示動作所要應用於的源和目標工作表。</p></li><li><p>指定要用於反白顯示的欄位。</p></li><li><p>您可以指定要針對同一按一下動作執行的不同類型的動作（例如篩選和反白顯示）。</p></li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><ul><li>當您想要在儀表板中組建互動式地探索功能時。</li><li><p>當您想要使用特定欄位反白顯示儀表板中的資料點時。</p></li></ul></td></tr></tbody></table>

## 此區段的其他文章