---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 15b562d92427bda124b24086b5d382cd5b7d6767b531c9bad9bffc8d4512939d
title: 資源區塊
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/online/to_resource_blocks.md
canonical_url: https://help.tableau.com/v0.0/online/zh-tw/to_resource_blocks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6c905029fabf3ee7704a0eff8ea240b292e10eaddb681845b24e6839a5820db7
description: Understand Resource Blocks, units of compute capacity for running Tableau Prep Conductor flows.
---
[跳至主要內容](#main-content)

# 資源區塊

資源區塊是 Tableau Cloud 中的計算容量單位。資源區塊會執行 Tableau Prep Conductor 流程。每個資源區塊都每次可執行一個流程，因此可同時執行的流程數量，會等於您所擁有的資源區塊數量。

根據預設，每個站台可取得一個資源區塊。一個資源區塊相當於一個 [並行流程作業](https://help.tableau.com/v0.0/online/zh-tw/cloud_manager_capacity.htm#flows)。您可以聯絡 Tableau 客戶經理購買額外的資源區塊，以取得額外的並行流程作業容量，或造訪 Tableau [定價](https://www.tableau.com/zh-tw/pricing/teams-orgs)頁面以深入瞭解。