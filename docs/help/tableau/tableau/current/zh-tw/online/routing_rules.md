---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2e279dfdeb5353711ea49e177014678cc81d12648fd0cb7bbed8a2ed3ed8f814
title: 管理路由規則
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/routing_rules.md
canonical_url: https://help.tableau.com/current/online/zh-tw/routing_rules.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 50ab9c37fab8a5619f323bedd1a77189af79d9a9a99cfb8f4b7f29fc70b78484
description: "Quick start: refresh extracts on a schedule on Tableau Server."
---
[跳至主要內容](#main-content)

# 管理路由規則

路由規則決定哪些 Tableau Bridge 集區處理特定網域的流量，並且可以選擇性地處理其屬於的 Tableau 專案。

**請注意：**路由規則取代了私人網路允許清單，並提供基於網域和專案的路由。現有的允許清單專案成為指派給相同集區的**允許**路由規則，因此不需要再次建立這些規則。

## 必要條件

- 在建立允許規則之前，至少要先建立一個非預設集區。
- 識別目標網域（例如，myco.com, \*.myco.com, 172.16.0.0）。

**請注意：**Tableau 內建的網域如 \*.tableau.com 不受支援。

## 規則條件

每項路由規則包含三個可設定的參數：

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 197px;"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 238px;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">條件</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">描述</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">必要</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">規則類型</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>允許</b>路由符合特定流量至特定集區。<b>封鎖</b>防止 Bridge 路由符合規則的流量。封鎖規則不會指派給任何集區。規則必須獨一無二。</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">是</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">網域</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">適用於此規則的網域或 IP 位址。</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">是</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>專案</p></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">一個或多個 Tableau 專案（包括巢狀子專案），用來範圍限定此規則。若留空，此規則將適用於所有專案的該網域。</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>選用</p></td></tr></tbody></table>

**附註**：每個規則組合必須是唯一的。專案層級的條件僅適用於從 Tableau Desktop 或 Tableau Prep 發佈的資源。Web 製作的內容僅根據網域評估。

## 集區和路由規則

Bridge 集區會將即時查詢和擷取重新整理分散至指派給它的 Bridge 用戶端。路由規則決定哪個集區子會收到特定的查詢：當查詢和規則的網域相符（如果指定的話還包括專案），Bridge 會將其路由到該規則的集區，而不是回退到預設集區。

**請注意**：在設定路由規則之前，請先建立目標集區。**允許**規則需要至少一個非預設集區來接收流量。

## 建立路由原則

1. 前往站台的**設定**頁面，進入**路由規則**區段。
2. 按一下**「+ 新增路由規則」**。
3. 在**規則類型**中，選取**允許**或**封鎖**。
4. 在**規則詳情**中，於網域欄位輸入規則相符的網域。
5. （可選）在**專案**下，選取一個或多個專案以限定規則的適用範圍。使用搜尋方塊，或展開專案並選取特定子專案或資料夾。
    
    若要將規則套用於網域而不考慮專案，請將**專案**留空。
6. 如果選取**允許**，請選取處理相符流量的**集區**。
7. 按一下**儲存**。

若新規則重複現有規則，則不會被儲存。在規則未獨一無二之前，規則上會出現警告圖示。

![](/tableau/current/zh-tw/online/zh-tw/Img/routing_rule_441x449.png)

**請注意：**基於專案的條件目前僅適用於從 Tableau Desktop 或 Prep 發佈的 Bridge 連線資源。透過 Web 製作發佈的內容僅能根據網域進行篩選，因為在評估規則時，Web 製作資源的專案資訊並不可用。

## 編輯路由原則

1.在**路由規則**資料表中，找到想要變更的規則。

2.在**動作**欄中，按一下編輯圖示。

3.更新規則類型、網域、專案選項或集區，然後按一下**儲存**。

如果編輯後的規則與現有規則重複，則無法儲存。警告圖示會保留，直到規則獨一無二為止。

## 刪除路由規則

在**動作**欄中，按一下規則旁邊的刪除圖示。無法還原已刪除的規則。流量會自動遵循下一個配對規則，或導向預設集區。

**請注意：**封鎖規則適用於全站台。無法僅對部分專案封鎖一個網域。

## 檢視並組織路由規則

請使用上方路由規則資料表的**按欄檢視**下拉式功能表以不同方式將規則分組。分組規則依據：

- **路由規則：**顯示每一條規則一列，這是預設檢視。
- **網域：**依照網域將規則分組，並顯示每個網域的規則數量以及新增另一個該網域規則的捷徑。
- **集區：**依照規則導向的集區分組。
- **規則類型：**依照**允許**或**封鎖**將規則分組。

若一則規則包含多個專案，按一下規則旁的 ⓘ 圖示即可查看其適用的完整專案清單（包括子專案）。在**狀態**欄中的警告圖示表示該規則需要注意。例如，若規則中引用的專案已被從站台中刪除，則會出現警告圖示。編輯規則，然後更新或移除受影響的專案。

## 從私人網路允許清單移轉

路由規則取代私人網路域允許清單。如果曾使用允許清單將網域對應至集區，則現有的項目將自動轉換為指向相同集區的**允許**路由規則。不需要重新建立這些項目。

移轉後，**預設集區**仍可供使用以維持回溯相容性，但已不再被建議用來管理路由。要控制更多項目，可以建立專屬集區，並使用路由規則將其對應至網域，並可選地對應至專案。

## 基於專案的路由如何決定

當路由規則包含專案條件時，Bridge 會評估包含查詢資料來源或虛擬連線的專案。Bridge 不會評估包含工作簿或消耗連線流程的專案。在大多數情況下，這些專案是相同的。例如，當一個資料來源屬於一個專案，但其他專案的工作簿使用它時，兩者會有所不同。

<table style="border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" class="simple-table"><colgroup><col style="width: 498px;"><col></colgroup><tbody><tr><td style="font-weight: bold;">內容類型</td><td style="font-weight: bold;">用於路由的專案</td></tr><tr><td>已發佈資料來源（PDS）或虛擬連接埠（VConns）擷取重新整理</td><td>PDS 或 VConn 專案</td></tr><tr><td>具有即時連線至 PDS 的工作簿</td><td>PDS 專案</td></tr><tr><td>於 VConn（即時）的工作簿</td><td>VConn 專案</td></tr><tr><td>工作簿 → 直接資料庫 / 檔案 (EDS)</td><td>工作簿專案</td></tr><tr><td>PDS 上的流程（即時）</td><td>PDS 專案</td></tr><tr><td>VConn 上的流程（即時）</td><td>VConn 專案</td></tr><tr><td>流程 → 直接資料庫 / 檔案</td><td>流動專案</td></tr><tr><td>具有即時連線至 VConn 的 PDS</td><td>VConn 專案</td></tr><tr><td>可組合資料來源（不在 MVP 中）- 在 PDS1（即時）上的 PDS2</td><td>PDS1 專案</td></tr><tr><td>基於可組合 DS（在 PDS1 Live 上的 PDS2）的工作簿</td><td>PDS1 專案</td></tr><tr><td>可組合 DS 的流程</td><td>不支援</td></tr></tbody></table>

## 共用資料來源的影響

如果共用或中央專案（例如，「BITeam」）中的資料來源被不同部門專案（例如，「財務」）的工作簿使用，則對該資料來源的查詢路由基於共用工作簿專案。若要將不同部門的查詢路由到不同的集區中，應在每個部門的專案中發佈資料來源的副本，而不是跨專案共用一個資料來源。

## 限制

- 路由規則不支援可組合資料來源。基於可組合資料來源建立的工作簿的路由行為未定義。
- 對於 Web 製作的內容，路由規則僅根據網域配對。基於專案的條件不可用。(請參閱[附註](#Note:))。
- 一次大量編輯多個路由規則目前尚未支援。例如，同時更改多個規則的網域或集區。