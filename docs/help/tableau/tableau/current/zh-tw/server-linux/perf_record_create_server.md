---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1b0e93e8cad181affaf29c1cb702e1336fe4938e3a22afed46fd8e61cb9a242f
title: 建立效能記錄
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/perf_record_create_server.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/perf_record_create_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c80b971bb0b7399af79dea59b7234be05e03c56d26bbc0cec01ca12c1b56a3ed
description: Enable and create a performance recording for a view on Tableau Server.
---
[跳至主要內容](#main-content)

# 建立效能記錄

利用 Tableau 中的效能記錄功能，您可以在與工作簿交互時記錄關鍵事件的相關效能資訊。然後，您可以在工作簿中檢視 Tableau 為分析和解決已知會影響效能的不同事件而建立的效能指標：

- 查詢執行
- 編譯查詢
- 地理編碼
- 連線至資料來源
- 版面配置計算
- 擷取生成
- 混合資料
- 伺服器轉譯（僅限 Tableau Server）

Tableau 支援人員在與您一起診斷效能問題時可能會請求您建立效能工作簿。

期望使用 Windows 版 Tableau Server？請參閱[建立效能記錄](https://help.tableau.com/current/server/zh-tw/perf_record_create_server.htm "在新瀏覽器索引標籤中開啟主題")。

## 為網站啟用效能記錄

預設情況下，不會為網站啟用效能記錄。伺服器管理員可逐網站啟用效能記錄。

1. 巡覽到要為其啟用效能記錄的網站。
2. 選取「設定」：
    
    ![工作簿效能指標頁面。](/tableau/current/zh-tw/server-linux/zh-tw/Img/server-workbook-perf-metrics-settings.png)
3. 在 \[工作簿效能指標\] 下，選取 \[記錄工作簿效能指標\] 。
4. 選取「儲存」。

## 為檢視啟動效能記錄

1. 開啟要為其記錄效能的檢視。
    
    當您開啟檢視時，Tableau Server 會在 URL 後面附加 \[:iid=<_n_\>\] （在 URL 之後）。這是會話 ID。例如：
    
    http://10.32.139.22/#/views/Coffee\_Sales2013/USSalesMarginsByAreaCode?:iid=1
2. 在檢視 URL 結尾緊靠會話 ID 前面鍵入 `:record_performance=yes&`。例如：
    
    http://10.32.139.22/#/views/Coffee\_Sales2013/USSalesMarginsByAreaCode?:record\_performance=yes&:iid=1
3. 選取工具列中的「**重新整理」**按鈕。
4. 載入檢視。

## 檢視效能記錄

記錄效能時，功能表列中會顯示一個新圖示：

![](/tableau/current/zh-tw/server-linux/zh-tw/Img/server_perf_recording.png)

使用此圖示檢視效能記錄：

1. 按一下「查看效能記錄資料」圖示以開啟效能工作簿。這是效能資料的最新快照集。當您繼續使用檢視時，可以繼續建立其他快照集，效能資料是累計的。
2. 移動到其他頁面或從 URL 中移除 `:record_performance=yes` 可停止記錄。

## 使用效能記錄

有關如何解讀效能記錄的詳情，請參閱[解釋效能記錄](https://help.tableau.com/current/server-linux/zh-tw/perf_record_interpret_server.htm)。