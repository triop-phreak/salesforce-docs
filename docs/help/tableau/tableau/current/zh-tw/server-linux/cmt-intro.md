---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3dc9f21949bf9cfbce5fb54dce2d59a1e1a95368ee261cb8e9739d1d85458fac
title: 關於 Tableau Content Migration Tool
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/cmt-intro.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/cmt-intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1ffd9f2d124e6e1784d2d4bc7d2acb3accb605582539c5b7d18da2942f92e975
description: Introduction to the Content Migration Tool for setting up and maintaining content migrations.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 關於 Tableau Content Migration Tool

本系列文章可引導您逐步完成設定、使用及維護 Tableau Content Migration Tool 的各項作業。

**附註**：不建議將 Tableau Content Migration Tool 從 Tableau Server 遷移到 Tableau Cloud。要從 Tableau Server 遷移到 Tableau Cloud，請使用 [Tableau 遷移 SDK](https://help.tableau.com/current/api/migration_sdk/zh-tw/index.html)。如需 Tableau Content Migration Tool 推薦用例，請參看 [Tableau Content Migration Tool 使用案例](https://help.tableau.com/current/server-linux/zh-tw/cmt-use-cases.htm#cmt-use-cases)

## 什麼是 Content Migration Tool？

Content Migration Tool 可讓您輕鬆地在 Tableau Server 站點之間複製或移轉內容。您可以在單一 Tableau Server 安裝的站點之間執行這項作業，或者若您有以使用者為基礎的授權，則可在不同安裝的站點之間執行此作業（例如，在 Tableau Server 的開發執行個體和製作安裝之間執行）。Content Migration Tool 使用者介面會引導您逐步完成建立「移轉計劃」的必要步驟，您可以用於一次性移轉或作為多次移轉的範本。

在移轉內容之前，建議您先檢閱 Tableau Blueprint 中的[內容管理](https://help.tableau.com/current/blueprint/zh-tw/bp_governance_in_tableau.htm#content-governance-in-tableau)一節。

## 說明及支援

如果您無法解決本文件所述的問題，請連絡 [Tableau 技術支援部門](http://www.tableau.com/zh-tw/support/request)。

## 此區段的其他文章