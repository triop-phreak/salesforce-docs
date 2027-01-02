---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7b5a5c58a1f37f6f76088eca284cf9972afe755564fdb83b64d2d63d63120c22
title: Tableau Knowledge 入門
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/tableau_knowledge_start.md
canonical_url: https://help.tableau.com/current/online/zh-tw/tableau_knowledge_start.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f53522896230da85ef0d0a84ebefdb4536ca4b7c33001c682f449a488047b0c5
description: Introduces AI in Tableau features in Tableau Cloud for admins, analysts, and business users with trust layer security.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# Tableau Knowledge 入門

使用本指南快速上手執行 Tableau Knowledge。本指南中解釋的程序將引導您完成初始設定步驟，並說明如何建立您的第一個知識圖譜。

**附註：**Tableau Knowledge 目前僅提供英文版本。

## 授權與角色

可在 Tableau Cloud+ 和 Tableau+ 上使用 Tableau Knowledge。

Tableau Cloud 站台角色決定可以執行的動作：

| 工作 | 所需的 Tableau Cloud 站台角色 |
| --- | --- |
| 建立、變更或刪除知識圖譜 | Tableau Cloud 站台管理員 Creator、Tableau Cloud 站台管理員 Explorer 和 Tableau Cloud Creator |
| 以使用者身分或透過 Agent 查詢知識圖譜 | Tableau Cloud Explorer 或 Tableau Cloud Viewer |

**附註：**如果使用者沒有指定資產的檢視權限，則不會在其知識圖譜上顯示該資產。

## 開啟 Tableau Knowledge

Tableau Cloud 包含 Tableau Knowledge 功能，但 Tableau Cloud 會在您開啟前將其隱藏。

要開啟 Tableau Knowledge：

1. 如果您沒有 Salesforce 組織，請立即建立一個。有關設定 Salesforce 組織的資訊，請參閱[在 Tableau Cloud 站台中開啟 AI](https://help.tableau.com/current/online/zh-tw/setup_tabAI_site_setting.htm)。
2. 在 Tableau Cloud 中，按一下「設定」。
3. 找到「按功能列出的 AI 設定」區段。
4. 找到顯示「Tableau Knowledge」的列。
5. 在「動作」欄 (…) 中，按一下省略符號並開啟 Tableau Knowledge。
6. 在「設定」頁面頂端，「儲存」您的設定。
7. 左側瀏覽窗格中會出現 Tableau Knowledge 索引標籤。

## 開啟 Tableau Knowledge 首頁頁面

要開啟 Tableau Knowledge 首頁，請在左側瀏覽窗格中按一下「Tableau Knowledge」。如果未顯示，請參閱[開啟 Tableau Knowledge](#turn-on)。會在新視窗中開啟 Tableau Knowledge。要返回 Tableau Cloud，請按一下頁面底部的「返回 Tableau Cloud」按鈕。

## 探索 Tableau Knowledge 首頁頁面

開啟 Tableau Knowledge 首頁後，會看到圖譜健全狀況概觀。指標_僅_與所選知識圖譜相關。如果尚未建立或啟用圖譜，儀表板不會顯示任何資料。

此儀表板包含數個部分：

1. **知識圖譜選取器**：選取器最多顯示 5 個知識圖譜。預設知識圖譜排在第一位。選取圖譜會變更頁面的其餘部分，使其與所選圖譜相關。只能有一個知識圖譜作為預設知識圖譜。如需詳細資訊，請參閱[預設知識圖譜](https://help.tableau.com/current/online/zh-tw/tableau_knowledge_about.htm#default-graph)。
    
    **附註：**知識圖譜中僅顯示您擁有檢視權限的節點。
2. **指標**：在指標區段中，您可以找到以下資料點：
    
    - **內容涵蓋率**：具有最低業務內容供 AI 智慧体解讀並回答相關問題的實體百分比。
    - **節點總計**：圖譜中包含的節點總數。
    - **關係**：該圖譜中所有節點中包含的邊總數。
    - **問題**：針對知識圖譜提出的問題數量。使用適用於知識的 Tableau Agent 取得建議，或使用「聊天」功能表解決這些問題，並盡可能降低此數字。如需詳細資訊，請參閱 [適用於 Knowledge 的 Tableau Agent](https://help.tableau.com/current/online/zh-tw/tableau_knowledge_about.htm#assistant)。
3. **健全狀況評分**：代表知識圖譜健全程度的百分比。此數字越大越好。系統會取「品質計分卡」區段中每個項目的完成率平均值計算此百分比。
4. **品質計分卡**：提供健康分數明細。這些指標構成健康狀況評分：
    
    - **認證**：已發佈資料來源需要檢閱與認證，因此值得信賴。此圖表表示經過認證的來源百分比。
    - **所有權**：每個實體類型都需要擁有者。此圖表顯示自有資產的百分比。
    - **描述**：如實體有描述，智慧體就能了解其用途。此圖表表示具有描述的節點百分比。
    - **已連線節點**：孤立節點會使智慧體感到困惑，而已連線節點有助於智慧體了解節點之間的關係。此圖表代表已連線節點的百分比。
5. **建議動作**：由 Tableau Agent for Knowledge 提出、以 AI 產生的建議清單，用於改善您的知識圖譜效能。按一下任一按鈕以檢視需要您注意的問題。

## 建立您的第一個知識圖譜

1. 在 Tableau Knowledge 首頁中，按一下「管理圖譜」。
2. 在知識圖譜頁面的頂端，按一下 「+ 建立圖譜」。
3. 第一個步驟是選取要在圖譜中包含的工作簿。要包含工作簿，請按一下 工作簿 索引標籤。小工具中會顯示可用的工作簿。也可以在小工具中搜尋或篩選結果。要選取工作簿，請按一下核取方塊。
4. 下一個步驟是選取要包含在圖表中的已發佈資料來源。要包含來源，請按一下「已發佈資料來源」索引標籤。該小工具中會出現可用的已發佈資料來源。也可以在小工具中搜尋或篩選結果。要選取來源，請按一下核取方塊。
5. 完成選取後，按一下「繼續」。
6. 在「圖譜名稱」欄位中，為圖譜提供唯一名稱。
7. 新增可選描述。
8. 按一下頁面底部的「建立圖譜」。
9. 重新整理知識圖譜頁面。隨即會顯示您的新知識圖譜。請稍候，直到準備就緒為止。準備就緒後，繼續執行下一個步驟：[將知識圖譜設定為預設](#set-as-default)。

## 將知識圖譜設定為預設

由於只建立了一個圖譜，請將該圖譜設為預設知識圖譜。如需詳細資訊，請參閱[預設知識圖譜](https://help.tableau.com/current/online/zh-tw/tableau_knowledge_about.htm#default-graph)。

若未設定預設知識圖譜，則會看到錯誤訊息。要將其移除，請將知識圖譜設定為預設。

要將知識圖譜設定為預設：

1. 在 Tableau Knowledge 首頁中，按一下「管理圖譜」。
2. 此頁面會顯示包含您所建立知識圖譜的磁貼。
3. 在該磁貼上，按一下「更多」功能表（垂直的 3 個點）。
4. 選取「設定為預設值」。
5. 確認在「管理圖譜」頁面中，知識圖譜磁貼顯示「預設」圖示。

## 瀏覽您的知識圖譜

該圖譜與探索器檢視可讓您導覽該知識圖譜，也可以搜尋具體節點，或是向下切入該圖譜並探索單獨的節點。

**處於圖譜檢視時**

要搜尋節點：

在搜尋列中輸入節點名稱。鍵入時會顯示搜尋結果。按一下其中之一，即可直接跳到該節點。

要放大：

在巡覽列中，按一下 + 圖示。

要縮小：

在導覽列中，按一下 - 圖示。

要向下切入：

按兩下節點。

**處於 Explorer 檢視時**

要探索圖譜：

此圖譜以垂直樹狀結構呈現，且每個節點皆已摺疊。若要向下切入，請展開相關節點。

要搜尋節點：

在搜尋列中輸入節點名稱。鍵入時會顯示搜尋結果。按一下其中之一，即可直接跳到該節點。

## 新增全域業務喜好設定

全域業務喜好設定適用於整個知識圖譜。新增全域業務喜好設定可讓智慧體：

- 了解整個組織如何使用資料
- 釐清特定術語
- 闡明並解釋公司運作所依據的原則

可以透過建立單一自然語言指令來建立業務喜好設定，也可以上傳包含業務喜好設定的檔案。針對檔案中的每個喜好設定，Tableau Knowledge 都會產生一個業務喜好設定。

如果您正在使用某個檔案，請遵循以下準則：

- 以空白行分隔各個業務喜好設定，每個段落一個喜好設定。
- 將檔案儲存為任一支援的格式：PDF、DOCX、TXT、MD 或 CSV。

要新增全域業務喜好設定：

1. 在 Tableau Knowledge 中，按一下左側巡覽功能表中的「管理圖譜」。
2. 按一下「新增 +」按鈕。
3. 選取「新增業務喜好設定」。
4. 選擇您要如何繼續。可以選取「新增喜好設定」以新增單一指示，也可以選取「上傳檔」上傳喜好設定檔案。
5. 如果您選擇「新增喜好設定」，請依下列方式填寫欄位：
    
    1. 標題\- 可以為商業喜好設定提供標題，以便於識別。
    2. 範圍 - 此欄位無法變更。應該顯示「所有實體（全域）」
    3. 偏好 - 為智慧體新增指示。例如：「詢問營收時，一律加總 TOTAL\_AMOUNT。」
    
    儲存您的偏好設定。
6. 如果選擇「上傳文件」：
    
    1. 將檔案拖放到上傳視窗中，或使用「瀏覽」按鈕尋找您的檔案。
    2. 請依照下列方式填寫欄位：
        
        1. 標題 - 可以為商業喜好設定提供標題，以便於識別。
        2. 範圍 - 請勿變更，應顯示為所有實體（全域）
    
    儲存您的偏好設定。

## 將您的知識圖譜連線到 Tableau 模型內容通訊協定 (MCP)

將您的知識圖譜連線到 Tableau MCP 伺服器，可讓 Tableau Agent 和其他智慧體查詢您的知識圖譜。要開始使用 Tableau MCP 伺服器，請閱讀 [入門](https://tableau.github.io/tableau-mcp/docs/getting-started) 指南。

## 深入瞭解

在首頁中按一下「開始導覽」按鈕，即可開啟所有功能表元素的畫面導覽，並為 Tableau Knowledge 頁面提供關聯式說明。

## 另請參閱

- [關於 Tableau Knowledge](https://help.tableau.com/current/online/zh-tw/tableau_knowledge_about.htm)
- [Tableau Cloud 說明](https://help.tableau.com/current/online/zh-tw/tableau-online-home.htm)
- [Tableau Cloud：Tableau MCP Server](https://tableau.github.io/tableau-mcp/docs/intro)
- [Salesforce 說明：Tableau](https://help.salesforce.com/s/articleView?id=analytics.tableau.htm&type=5)