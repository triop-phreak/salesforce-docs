---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aa6268e38c3103539c4fa8f66afef4f6d7489c6b23c9a7157c832347e86bd2e3
title: Oracle Eloqua
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/examples_eloqua.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/examples_eloqua.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ff1f7935a03db0d894d906b179a9112784094c5d332b8b816e4466fe8d729667
description: Connect Tableau to Oracle Eloqua and set up the data source.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# Oracle Eloqua

本主題會介紹如何將 Tableau 連線到 Oracle Eloqua 並設定資料來源。

**附註：**此連接器會取代下面 [Eloqua（已棄用）](#Eloqua_\(deprecated\))中所述的已棄用的 Eloqua 連接器。

## 開始之前

在開始之前，請收集以下連線資訊：

- 您必須是以下 Eloqua 安全性群組的成員：
    
    - 進階使用者 - 行銷
    - API 使用者
- 公司名稱
- 使用者名稱
- 密碼

### 需要驅動程式

此連接器需要驅動程式才能與資料庫通訊。如果電腦上未安裝該驅動程式，Tableau 會在連線對話方塊中顯示一條訊息，其中包含指向[驅動程式下載](https://www.tableau.com/zh-tw/support/drivers)頁面的連結，您可在該頁面中找到驅動程式連結和安裝說明。

## 進行連線並設定資料來源

1. 選取 Tableau，並在 \[連線\] 下選取 \[Oracle Eloqua\] 。有關資料連線的完整清單，請在 \[至伺服器\] 下面選取 \[更多\]。然後執行以下操作：
    1. 輸入使用者、密碼和公司。
    2. 選取**結構描述**。
    3. 選取「登入」。
        
        **附註：**若 Tableau 無法建立連線，請驗證您的認證是否正確。如果仍然無法連線，則說明您的電腦在定位伺服器時遇到問題。請與您的網路系統管理員或 Eloqua 管理員聯絡。
2. 在資料來源頁面上，執行下列操作：
    
    1. （可選）在頁面頂端選取預設資料來源名稱，然後輸入要在 Tableau 中使用的唯一資料來源名稱。舉例來說，使用可幫助其他資料來源使用者推斷出要連線的資料來源的資料來源命名約定。
    2. 從**資料庫**下拉式清單中，選取一個資料庫。
    3. 在「資料表」下，選取表或使用搜尋欄位按名稱搜尋表。
    4. 將資料表拖曳到畫布上，然後選取工作表索引標籤以開始分析。

Eloqua（已棄用）

> [!WARNING]
> 
> **警告**：從 2023.1 版本開始，Oracle Eloqua 連接器已棄用。可以在其被淘汰前使用該連接器。連接器淘汰後，其將從 Tableau 使用者介面中移除，並且使用該連接器的任何資料來源將不再按預期運作。已棄用的連接器將在取代連接器推出後的 1-2 個版本中淘汰。

**重要提示：**本主題介紹的連接器已棄用，將在即將發佈的版本中淘汰。此已棄用的連接器淘汰後，本文件將會被移除。

## 開始之前

在開始之前，請收集並確認用於連線的此資訊：

- 您必須是以下 Eloqua 安全性群組的成員：
    
    - 進階使用者 - 行銷
    - API 使用者
- 公司名稱
- 使用者名稱
- 密碼

## 進行連線並設定資料來源

1. 選取 Tableau，並在 \[連線\] 下選取 \[Oracle Eloqua\] 。有關資料連線的完整清單，請在 \[至伺服器\] 下面選取 \[更多\]。然後執行以下操作：
    1. 輸入 \[公司名稱\] 、 \[使用者名\] 和 \[密碼\] ，然後選取 \[登入\] 。
    2. 選取 \[篩選器類型\] ： \[相對日期範圍\] 或 \[固定日期範圍\] ，然後選取或指定範圍。
    3. 選取「連線」。
        
        如果 Tableau 無法建立連線，請驗證您的認證是否正確。如果仍然無法連線，則幫助您的電腦在定位伺服器時遇到問題。請與您的網路系統管理員或 Eloqua 管理員聯絡。
        
        驗證了您的認證之後，Eloqua 連接器將只會在必要時提示您進行驗證。\[登出\] 選項將再次啟動驗證過程。
        
        ![包含連線到 Oracle Eloqua 選項的視窗。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/example_eloqua_2.png)
2. 在資料來源頁面上，執行下列操作：
    
    1. （可選）在頁面頂端選取預設資料來源名稱，然後輸入要在 Tableau 中使用的唯一資料來源名稱。舉例來說，使用可幫助其他資料來源使用者推斷出要連線的資料來源的資料來源命名約定。
    2. 在 \[表\] 下方，選取一個表並將它拖到畫布的頂端。
    3. 選取工作表索引標籤以開始分析。
        
        選取工作表索引標籤後，Tableau 將透過建立擷取來匯入資料。請注意，Tableau Desktop 只支援 Eloqua 的擷取。您可透過重新整理擷取來更新資料。有關詳情，請參閱[擷取資料](https://help.tableau.com/current/pro/desktop/zh-tw/extracting_data.htm)。
        
        根據包含的資料量，建立擷取可能需要一些時間。

## 使用加速器

您可以使用「加速器」以快速建立專門針對 Tableau Desktop 和 Tableau Cloud 上的關鍵業務指標的資訊豐富的儀表板設計。有關詳情，請參閱[使用加速器快速視覺化資料](https://help.tableau.com/current/pro/desktop/zh-tw/accelerators.htm)。

日期範圍選取可能會影響效能

在執行分析時收集盡可能多的資料很有誘惑力，但是，從 Eloqua 中檢索記錄可能很耗時間。Tableau 在檢索資料之前並不知道特定日期範圍內有多少資料。為此，您應首先限制日期範圍，然後在評估效能之後再擴展。可以在 \[資料來源\] 頁面上修改日期範圍。在 \[連線\] 下，選取連線的下拉箭頭，並選取 \[編輯連線\] 。

為了能讓您大致瞭解從 Eloqua 中檢索資料可能要花費多長時間，我們使用高速連線執行了一些測試。下表顯示了在測試環境中檢索給定數量的記錄所花費的時間。連接器每次請求檢索 1000 條記錄。

<table style="width: 100%;border-left-style: solid;border-left-width: 1px;border-right-style: solid;border-right-width: 1px;border-top-style: solid;border-top-width: 1px;border-bottom-style: solid;border-bottom-width: 1px;border-collapse: separate;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">記錄數</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>檢索所花費的時間</p></th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>50,662 條記錄</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>3 分鐘 17 秒</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>95,214 列</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>6 分鐘 14 秒</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>194,679 列</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>12 分鐘 55 秒</p></td></tr></tbody></table>

Eloqua 限制

### 欄位限制

某些 Eloqua 表可能經過自訂，包含超過 250 個欄位。Tableau 當前會檢索前 250 個欄位，並忽略其餘欄位。當您選取 \[Events\] （事件）、 \[Custom Objects\] （自訂物件）、 \[Contracts\] （合同）或 \[Accounts\] （帳戶）表時，如果存在的欄位超過 Tableau 可檢索的欄位數，Tableau 將顯示一條警告。

### 每日表請求限制

Tableau 請求的每個表都會計入 Eloqua 的每日請求限制數 2000。超過此限制時，Eloqua 操作人員可能會選取停用 Tableau，在這種情況下，他們會與帳戶所有者聯絡。您可以在 Eloqua 中使用 Eloqua Marketing Operations Center 來監視每日使用情況。

### 累加式重新整理

對於所有活動標籤（ \[活動 - 全部\] 除外），您現在可以實現累加式重新整理。有關詳情，請參閱[重新整理擷取](https://help.tableau.com/current/pro/desktop/zh-tw/extracting_refresh.htm)。

## 另請參閱

- [設定資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [組建圖表和分析資料](https://help.tableau.com/current/pro/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。