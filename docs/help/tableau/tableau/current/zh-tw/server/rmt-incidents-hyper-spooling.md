---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 62e5f32ced81ee26579211c990c5a812f0b789b90932ea453bf3c3d48be66d20
title: Hyper 多工緩衝處理事件
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/current/server/zh-tw/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aabb9ed6d4ba38fd75d54735100245fab038d92e9544ff47627b96ffea16cd40
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# Hyper 多工緩衝處理事件

Hyper 查詢被多工緩衝處理到磁碟時，_Hyper 多工緩衝處理_事件將被記錄為警告。通常，當沒有足夠的可用記憶體並且 Tableau Server 資料引擎流程透過暫時寫入磁碟而轉移到多工緩衝處理時，就會發生這種情況。[Tableau Server 資料引擎](https://help.tableau.com/current/server/zh-tw/data_engine2_intro.htm)主題在記憶體使用部分中對此進行了更詳細的描述。

## 誰可以執行此動作

Resource Monitoring Tool 管理員或具備**伺服器/環境管理**角色的 Resource Monitoring Tool 使用者。