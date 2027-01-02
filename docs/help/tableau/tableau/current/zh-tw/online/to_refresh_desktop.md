---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9b05fd771f9487a0949e0d8dab1b38b50c4ba1a6b9fa68c334f4351a6764e289
title: 從 Tableau Desktop 重新整理已發佈擷取
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/to_refresh_desktop.md
canonical_url: https://help.tableau.com/current/online/zh-tw/to_refresh_desktop.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 995a8a5273cd478c3b693f82e43e737aa5e14bfd9ae7554bdc10ea56cc2da2d2
description: Refresh published extracts from Tableau Desktop.
---
[跳至主要內容](#main-content)

# 從 Tableau Desktop 重新整理已發佈擷取

您可以從 Tableau Desktop 中將更新傳送到已發佈擷取。此選項最適合於重新整理本機網路上維護的資料的擷取。

1. 在 Tableau Desktop 中，連線到發佈到 Tableau Cloud 的資料來源，或開啟連線到該資料來源的工作簿。
    
    若要連線到伺服器，請使用位址 **https://online.tableau.com**。
    
    在 \[資料\] 窗格中，發佈到 Tableau 伺服器的資料來源在其名稱旁邊會顯示一個 Tableau 圖示。
    
    ![伺服器上的範例超級市場資料來源。](/tableau/current/zh-tw/online/zh-tw/Img/DataSourceOnServer.png)
2. 選取 \[資料\] \> \[Tableau 資料伺服器\] ，然後選取以下選項之一：
    
    - 從源重新整理
        
        使用原始資料來源中的資料重新整理擷取（完全或增量）。
        
        此命令僅適用於包含與原始資料來源的連線的擷取。如果您直接連線到擷取檔案，然後將其發佈，則不包含與原始資料來源的連線。
    - 從資料來源追加資料
        
        從工作簿中的其他資料來源更新擷取。
    - 從檔追加資料
        
        如果擷取的原始資料來源類型是基於同一檔案的資料來源或擷取檔案，則從檔內容更新擷取。

**附註：** 如果看不到 \[Tableau 資料伺服器\] 選項，則您的資料來源可能發佈到 Tableau Cloud（此時將不會顯示上面的圖示）。如果看到 \[Tableau 資料伺服器\] 選項，但重新整理命令不可用，則表示資料來源雖然在伺服器上但不是擷取。例如，它是與 Internet 上託管的資料的即時連線。

## 另請參閱

Tableau 說明的 [\[擷取資料\]](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#extracting_data.htm) 部分中的主題。