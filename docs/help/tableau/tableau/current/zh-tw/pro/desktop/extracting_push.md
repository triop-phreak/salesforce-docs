---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 753446c27952b1393fb7e1a8a543e26f97920fa2dbb0434d58b251decce91272
title: 更新 Tableau Server 上的擷取
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/extracting_push.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/extracting_push.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 26b2647deca71e5b06a4a8c8ebc82a5a527cf50c08ca8ceedb5703b8e8443443
description: Update extract data sources published to Tableau Server or Tableau Cloud.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 更新正在使用擷取的伺服器資料來源

在更新已發佈到 Tableau Server 或 Tableau Cloud 的擷取的資料來源時，您有以下選取：

- **選項 1：**可以將資料來源或連線至資料來源的工作簿新增到 Tableau Server 或 Tableau Cloud 中的重新整理排程（僅限雲端資料來源）。
- **選項 2：**可以在 Tableau Desktop 中更新資料來源，然後重新發佈它。
- **選項 3：**可以透過 Tableau Desktop 在 Tableau Server 或 Tableau Cloud 上新增或重新整理資料來源，而不首先在 Tableau Desktop 中新增或重新整理擷取。

本主題其餘部分介紹選項 3。

## 從 Tableau Desktop 中更新 Tableau Server 或 Tableau Cloud 擷取

當您在 Tableau Server 或 Tableau Cloud 上嘗試更新擷取的資料來源之前，請先驗證 Tableau Desktop 是否已連線到已發佈資料來源。您可以透過「資料」窗格中資料來源名稱旁邊的 Tableau Server 圖示來驗證 Tableau Desktop 是否連線到已發佈資料來源：

![伺服器上的範例超級市場資料來源。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/DataSourceOnServer.png)

要更新已發佈的資料來源，請執行以下操作：

1. 在 Tableau Desktop 內的「資料」窗格中按右鍵（在 Mac 上按住 Control 按一下）資料來源
2. 選取「Tableau Data server」，然後選取以下選項之一：

- 編輯伺服器和網站路徑
    
    若已變更資料來源在 Tableau Server 或 Tableau Cloud 中的位置，請選擇此選項以將 Tableau Desktop 指向新的正確位置。
- 從源重新整理
    
    使用原始資料重新整理擷取（完全或增量）。
    
    此命令僅適用於包含與原始資料的連線的擷取。如果您直接連線到擷取檔案（.hyper）然後發佈它，則不包含與原始資料的連線，此選項因而將不可用。
- 從資料來源附加
    
    從其他開啟的（相容）資料來源更新擷取。如果您直接連線到擷取檔案（.hyper）然後發佈它，則不包含與原始資料的連線，此選項因而將不可用。

**附註：**如果您看到「Tableau Data server」選項，但子功能表中的命令不可用，則伺服器上存在資料來源，但不是擷取。

還可以使用命令列公用程式在 Tableau Server 上更新擷取。有關詳情，請參閱[Tableau 資料擷取命令列公用程式](https://help.tableau.com/current/pro/desktop/zh-tw/extracting_TDE.htm)。