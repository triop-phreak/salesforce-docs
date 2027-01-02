---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 12253cadcc27fcabe3012b41f5e3e0fd7d58aca94381b3822e22c99a413b2f0c
title: 為查詢快取和檢視加速設定資料最新狀態原則
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/data_freshness_policy.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/data_freshness_policy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fd4d4054de31a6a37b13ad7d1a1b4c3c6814f336b6090e3017e9aa1a20a12df1
description: Set a data freshness policy to control how long Tableau caches query results for a workbook.
---
[跳至主要內容](#main-content)

# 為查詢快取設定資料最新狀態原則

## 了解查詢快取的資料最新狀態

您構建的工作簿深受您團隊的喜愛。但有時人們需要按一下「重新整理」按鈕才能在視覺效果中顯示最新資料。若使用即時連線構建工作簿，那麼為什麼還需要重新整理資料？答案是效能。

為了提高效能，Tableau 會快取資料，以便後續的存取可以更快地重複使用和傳回快取資料。可以按一下「重新整理」按鈕來檢索更新的資料，但這會增加潛在的效能成本。

要平衡資料效能和新鮮度，請為工作簿設定資料新鮮度原則。當設定資料新鮮度原則時，資料會在指定的時間進行重新整理。Tableau 不會將不符合新鮮度原則設定的快取資料顯示出來。

## 選擇最適合工作簿的內容

有些人可能不希望快取以便他們能一直擁有最新的資料，而其他人可能希望大量快取以減少負擔並提高工作簿效能。設定資料新鮮度原則的第一步是決定您的業務適合什麼內容。

預設情況下，Tableau Cloud 每 12 小時重新整理一次快取資料，工作簿擁有者可以在工作簿層級設定資料新鮮度原則。

在 Tableau Server 中，伺服器管理員能夠[為伺服器上的所有網站設定預設的快取原則](https://help.tableau.com/current/server/zh-tw/config_cache.htm)，工作簿擁有者可以在工作簿層級設定資料新鮮度原則。

**附註：**資料新鮮度原則無法使用在 Tableau Desktop 或使用基於擷取和檔案的資料來源工作簿中。

## 編輯工作簿的資料新鮮度原則

要編輯工作簿資料新鮮度原則，必須是工作簿擁有者，並且工作簿必須與資料來源建立即時連線。

1. 登入到 Tableau Cloud 或 Tableau Server 上的網站。
2. 從「主頁」或「探索」頁面，導航到要為其設定原則的工作簿。
3. 使用三個點（更多選項）圖示開啟功能表。
4. 選取編輯資料最新狀態原則...。
5. 選擇以下選項之一：  
    網站預設值（12 小時）  
    始終實時（Tableau 將一直取得最新資料）  
    每隔一段時間來確保資料的新鮮度  
    以時間點來確保資料的新鮮度
6. 選取「確定」。

站台預設每 12 小時重新整理一次資料，若您的受眾定期使用您的儀表板，但不需要即時到分鐘的資料最新狀態的，這是個很好的選擇。

始終實時總是提供最新鮮的資料，這會增加載入時間。

每隔一段時間來確保資料的新鮮度……允許以分鐘、小時、天或週的精細度指定重新整理資料的頻率。

以時間點來確保資料的新鮮度... 允許排程資料重新整理的時間和日期。如果在每週一、週三和週五的太平洋時間上午 09:00 召開重要會議，那麼可以將資料重新整理設定為每週一、週三和週五的上午 08:45 進行，這樣就能在會議開始時取得最新的資料。