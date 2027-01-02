---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1d0d27b6b3a29821d12ebbd449b6533befbff91277787b686cb728c1d1ad995c
title: Hyper 多工緩衝處理事件
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/server-linux/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-tw/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1dd0962d4553b4c73aa695bacfaee78e90b1822043f403515f03998362f99e33
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# Hyper 多工緩衝處理事件

Hyper 查詢被多工緩衝處理到磁碟時，_Hyper 多工緩衝處理_事件將被記錄為警告。通常，當沒有足夠的可用記憶體並且 Tableau Server 資料引擎流程透過暫時寫入磁碟而轉移到多工緩衝處理時，就會發生這種情況。[Tableau Server 資料引擎](https://help.tableau.com/v0.0/server-linux/zh-tw/data_engine2_intro.htm)主題在記憶體使用部分中對此進行了更詳細的描述。

## 誰可以執行此動作

Resource Monitoring Tool 管理員或具備**伺服器/環境管理**角色的 Resource Monitoring Tool 使用者。