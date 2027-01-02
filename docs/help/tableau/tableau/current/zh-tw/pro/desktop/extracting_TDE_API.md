---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2299fcf7d82ca8389cdacc41793664769cfce893162c06d7b215975d8849ac55
title: Tableau Extract API
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/extracting_TDE_API.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/extracting_TDE_API.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ab9ba9186cfa2a7614a4c9705717eff09af0bdac43517eefa3e7ead0b9ccf34f
description: Use the Tableau Hyper API to create and modify .hyper extract files programmatically.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# Tableau Hyper API

您可以使用 Tableau Hyper API 建立 `.hyper` 擷取檔（支援 Tableau 10.5 及更新版本）。使用 Hyper API，您可以建立可以插入、讀取、更新和刪除來自這些檔案的資料之應用程式。

- 有關 Tableau Hyper API 的詳情，請參閱 [Hyper API 文件](https://help.tableau.com/current/api/hyper_api/en-us/)。
- 有關 `.hyper` 格式的詳情，請參閱[擷取升級為 .hyper 格式](https://help.tableau.com/current/pro/desktop/zh-tw/extracting_upgrade.htm)。

若使用的是 Tableau 10.5 及更高版本，仍然可以使用[從擷取 API 2.0 升級到 Hyper API](https://help.tableau.com/current/api/hyper_api/zh-tw/docs/hyper_api_upgrade.html) 來建立 `.hyper` 檔案。但是，Hyper API 為您提供了更多用於處理擷取檔的選項，同時也改善了效能。

Hyper API 在 Windows、Linux 和 macOS 上執行，並支援多種程式設計語言，包括C++、Java 和 Python 以及 .NET (C#)。