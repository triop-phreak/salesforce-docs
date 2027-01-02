---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8344d5ca5acad50d651a19ae09be137412209de75d2b64f3c5b4595230e70312
title: Tableau 中的 AI 與資料使用
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/tableau/tableau_gai_data.md
canonical_url: https://help.tableau.com/current/tableau/zh-tw/tableau_gai_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 016246fa2c2cd15e0e0da927bb0fe2ac3df87d967b3a1caf0e8cb5f09df098ca
description: Details what customer data each AI in Tableau feature sends to the generative AI model and how it is used.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# Tableau 中的 AI 與資料使用

Tableau 中的 AI 建立在資料上。身為 Tableau 客戶，了解啟用 AI 的功能中使用了哪些資料非常重要。

此表既列出了客戶資料，即客戶根據我們 [主要服務協定 (MSA)](https://www.salesforce.com/content/dam/web/zh-tw/www/documents/legal/Salesforce_MSA.pdf) 中定義的服務向我們提交的資料，還列出了用量資料，即與使用者與 Tableau 互動相關的資料。

向已啟用 Tableau 中的 AI 功能提交的資料可用於改進服務與功能，或開發無需支付額外費用即可存取的新功能。

**附註**：此清單中的功能不使用全域模型，這些模型尋找跨多個 Tableau 客戶的聚合、匿名趨勢。

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><tbody><tr><td><b>產品</b></td><td><b>功能</b></td><td><b>使用的資料</b></td><td><b>使用的生成式人工智慧模型</b></td></tr><tr><td>Tableau Cloud</td><td>Pulse 中的 Tableau Agent<p>Tableau Pulse 見解摘要</p></td><td><p>指標定義。這包括度量、時間維度、彙總、可調整維度篩選器、貨幣單位和自訂單位名稱。</p><p>使用客戶在已發佈資料來源中提供的資料建立 Tableau Pulse 指標。未使用已發佈資料來源中繼資料來增強 AI 內容。</p><p>客戶在 Tableau Pulse 中建立指標定義時提供的資料。</p><p>上述資料的組合所衍生的統計見解。</p></td><td><p>Azure OpenAI</p><p>（模型支援取決於區域）</p></td></tr><tr><td>Tableau Cloud、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 和 Tableau Server</td><td>Tableau Agent 輔助視覺效果製作</td><td>客戶在 Tableau Agent 文字方塊中輸入的問題。<p>Tableau Agent 使用的資料來源的中繼資料描述</p><p>資料來源中的欄位，包括說明文字、描述（僅用於產生視覺效果）、角色、欄位類型、資料類型、預設彙總、計算公式、欄位表名稱以及欄位在視覺效果中的位置。</p><p>資料來源中繼資料，例如 ID 或名稱、LUID 和有效的計算函數。</p><p>Tableau Agent 使用的資料來源的資料取樣（不超過 1000 個唯一值）。</p></td><td><p>Tableau Cloud: Azure OpenAI</p><p>Tableau Server：OpenAI、Azure OpenAI、自訂閘道（任何模型）</p></td></tr><tr><td>Tableau Cloud、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 和 Tableau Server</td><td>Tableau Agent - <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 中視覺效果製作中的 AI 輔助色彩調色盤</td><td><p>客戶在文字方塊中輸入的色彩調色盤描述。</p><p>色彩調色盤類型（分類、發散或連續）。</p></td><td><p>Tableau Cloud: Azure Open AI</p><p>Tableau Server：OpenAI、Azure OpenAI、自訂閘道（任何模型）</p></td></tr><tr><td>Tableau Cloud、Tableau Server（2026.3 及更高版本）</td><td><p>儀表板中的 Tableau Agent－可建立儀表板摘要、見解，並回答有關您資料的問題。</p><p><span class="note"><b>附註</b>：在 Tableau Server 中，儀表板中的 Tableau Agent 目前為測試版。</span></p></td><td><p>儀表板概觀：</p><ul><li><p>儀表板影像（base64 編碼字串）。</p></li><li><p>儀表板中繼資料。這包括儀表板標題和工作表中繼資料清單（工作表 ID、工作表標題、資料來源 LUID）。</p></li></ul><p>儀表板見解：</p><ul><li><p>儀表板影像（base64 編碼字串）。</p></li><li><p>資料指南極端值。這包括維度說明文字、格式化度量值、度量說明文字和工具提示（若作者已啟用）的清單。</p></li><li><p>Pulse 見解。這包括見解文字（度量和維度名稱以及值）和儀表板中繼資料，例如儀表板標題和工作表中繼資料清單（工作表 ID、工作表標題、資料來源 LUID）。</p></li></ul><p>儀表板問答：</p><ul><li><p>套用於儀表板的篩選器名稱與值。這可能包括分類選取、數位範圍、日期範圍、萬用字元模式以及套用它的工作表名稱。</p></li><li><p>資料來源資料，例如表和欄名稱、欄資料類型、欄描述和表關係（聯結定義）。</p></li><li><p>查詢返回的資料值。一小部分欄位值樣本會傳送給 LLM，以幫助其了解資料。然後針對整個資料來源執行產生的 SQL。</p></li></ul></td><td><p>Tableau Cloud: Azure OpenAI</p><p>Tableau Server：OpenAI、Azure OpenAI、自訂閘道（任何模型）</p></td></tr><tr><td>Tableau Cloud、Tableau Server、Tableau Prep Builder</td><td>Tableau Agent - Tableau Prep 中的流程小幫手</td><td>客戶在 Tableau Agent 文字方塊中輸入的問題。<p>客戶透過 Tableau Agent 提交的意見反應。</p><p>Tableau Agent 使用的資料來源和流程步驟的中繼資料描述（例如資料來源中的欄位以及欄位在流程中的位置）。</p><p>欄位名稱（而非描述）和欄位資料類型</p><p>Tableau Agent 使用的資料來源的資料取樣。資料來源中未排除任何資料。</p></td><td><p>Tableau Cloud: Azure OpenAI</p><p>Tableau Server：OpenAI、Azure OpenAI、自訂閘道（任何模型）</p></td></tr><tr><td>Tableau Cloud、Tableau Server、Tableau Prep Builder</td><td>Tableau Agent - 在 Tableau Prep 中輔助計算建立</td><td>客戶在 Tableau Agent 文字方塊中輸入的問題。<p>Tableau Prep 流程步驟的中繼資料，包括計算欄位（例如欄位名稱與資料類型）。</p></td><td><p>Tableau Cloud: Azure OpenAI</p><p>Tableau Server：OpenAI、Azure OpenAI、自訂閘道（任何模型）</p></td></tr><tr><td>Tableau Cloud</td><td>Tableau Catalog - 草擬資料來源、工作簿與資料表說明</td><td>資料資產（資料來源、工作簿與資料表）的中繼資料描述。</td><td>Azure OpenAI</td></tr></tbody></table>