---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8e65c9cee761b39ae48e2c9e07c2b2e2c5203f7f25c511d4112b259c609d793
title: 為非使用中工作簿與資料來源自動暫停擷取重新整理
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/extract_auto_suspend.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/extract_auto_suspend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1a4f611f130281f85d22543530ca678a45e6e9b00d56a55767c2e23e98958ed7
description: Automatically suspend extract refreshes for inactive workbooks and data sources to save resources.
---
[跳至主要內容](#main-content)

# 為非使用中工作簿與資料來源自動暫停擷取重新整理

為節省資源，Tableau 可以自動暫停非使用中工作簿和已發佈資料來源的擷取重新整理工作。此功能僅適用於完整擷取重新整理，並且僅適用於執行頻率高於每週一次的重新整理工作。

不適用於：

- 累加式擷取重新整理
- 每週一次或低於每週一次的重新整理工作
- Bridge 正在更新的已發佈資料來源。

伺服器管理員可以設定在暫停擷取重新整理工作之前工作簿處於非使用中狀態的時間長度。有關更多資訊，請參閱下面的[設定擷取重新整理暫停功能](#Config_auto-suspend)。

**附註：** 從 Tableau Server 版本 2023.3 開始為資料來源提供自動暫停擷取重新整理支援。

如果是工作簿，若發生任何此類事件，將重設工作簿非使用中狀態倒數計時器。

- 檢視工作簿表
- 在工作簿上設定資料驅動型通知或訂閱
- 下載工作簿
- 移動工作簿的位置或變更擁有者

如果是已發佈資料來源，任何從資料來源獲取資料的事件都會導致重設其非使用中倒數計時器。其中包括：

- 載入連線至資料來源的工作簿檢視
- 瀏覽資料來源的「資料問答」頁面
- Tableau Desktop 正在連線至資料來源
- 在 Web 製作中，即使未發佈工作簿也可開啟使用已發佈資料來源的工作簿
- 使用資料來源作為流程輸入的 Tableau Prep 流程執行（包括排程的 Prep Conductor 執行）
- 使用已發佈資料來源的 Tableau Pulse 指標摘要或使用者檢視
- 使用者觸發的「立即執行」資料來源重新整理

## 設定擷取重新整理暫停功能

1. 以伺服器管理員身分登入 Tableau Server。
2. 前往站點「設定」頁面的「常規」索引標籤：
    
    - 如果您有單個站點，請在瀏覽器視窗的頂端按一下「設定」和「常規」。
    - 如果您有多個站點，請選取要設定的站點，然後按一下「設定」和「常規」。
3. 在「常規」頁面上，執行以下操作：
    
    - 在「自動暫停擷取重新整理工作」中選取「自動暫停非使用中工作簿的擷取重新整理工作」核取方塊。
    - 指定在暫停擷取重新整理工作之前工作簿應處於非使用中狀態的天數，從 7 到 100 天。預設值為 32 天。
    - 按一下**「儲存」**。

## 通知

電子郵件通知會在以下時間傳送給工作簿或資料來源的擁有者：

- 在擷取重新整理排程暫停前三天
- 擷取重新整理排程暫停時

## 恢復暫停的擷取重新整理

若有人使用工作簿，暫停的擷取重新整理將不會自動恢復。這必須由伺服器或站台管理員手動完成。

若要檢視並恢復暫停的擷取重新整理：

1. 以管理員身分登入站台，然後按一下**工作**。
2. 按一下**「擷取重新整理」**索引標籤。
3. 選取一個或多個項目。
4. 在**「動作」**功能表上，選取**「恢復」**。