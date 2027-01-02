---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 43b2e159b7a8c0844b4cb46b9fd53c7a11a1e738c7e8afd2ad7cac6b9a4017c7
title: 關於擷取從 .tde 升級為 .hyper
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/extracting_upgrade.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/extracting_upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c1b25e330a590dfa8ade6d52ef147c72f866e296b20e447dd46cfb0fcce344f6
description: Upgrade extracts from the legacy .tde format to the .hyper format.
---
[跳至主要內容](#main-content)

# 擷取升級為 .hyper 格式

在 Tableau 版本 2018 中，我們為 Tableau 擷取引入了 `.hyper` 格式，以取代舊的 `.tde` 格式。自 2018 年以來，Tableau 一直使用 `.hyper` 作為標準格式建立擷取，現在大部分擷取都是 `.hyper` 檔案。從 2023 年初開始，Tableau 停止在 Tableau Cloud 與 Tableau Public 上支援 `.tde` 格式。有關此棄用的更多詳細資訊，請參閱此 [Tableau 社群貼文](https://community.tableau.com/s/feed/0D54T00001BHiGwSAL)。

## 停止支援 .tde 檔案

從 2023 年開始，Tableau 擷取的 `.tde` 格式已棄用。這種格式在 2018 年被取代為 `.hyper` 格式，但在 2023 年 3 月之前對上傳的檔案仍然有效。

- 自 2023 年 3 月起，此變更在 Tableau Cloud 與 Tableau Public 中生效。
- 從 Tableau Server 版本 2023.1.0 開始，已停用上傳 `.tde` 格式檔案功能。
- 2024.2 是支援任何基於 .tde 的工作簿、資料來源或書籤的 Tableau Desktop 的最後一個版本。2024.3 及更高版本僅支援 .hyper 格式。

## 使用 Tableau Desktop 手動升級 .tde 擷取

若在本機管理擷取，則可以使用 Tableau Desktop 手動將 `.tde` 擷取升級為 `.hyper` 擷取。

**附註**：此功能僅在 Tableau Desktop 2024.2 及更早版本中可用。

1. 在 Tableau Desktop 中，開啟使用 `.tde` 擷取的工作簿。
2. 從資料功能表中選取擷取資料來源，然後選取擷取 > 升級。
3. 選取檔案 > 儲存，該操作將儲存工作簿，並同時完成擷取升級。