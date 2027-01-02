---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5bdf4f9d536ba98ec4916c079e6e10b7fbc3473aa220f04d1b04bbd30e41f0b5
title: Tableau 服務管理器 (TSM) 命令逾時
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/trouble_command_timeout.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/trouble_command_timeout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ab2b31b92ca9fd377fd007226dab1de62ea7ffd43507b600b5466b171bb96d5d
description: Understand TSM command timeouts caused by repository failover.
---
[跳至主要內容](#main-content)

# Tableau 服務管理器 (TSM) 命令逾時

當 Tableau Server 設定兩個存放庫執行個體並且發生備份存放庫容錯轉移時，TSM 會嘗試重啟原始存放庫，以便其可用作備份。如果因為任何原因而無法完成此操作，後續的 TSM 命令可能會因為等待原始存放庫復原時逾時而失敗。

可能會影響的命令包括：

- tsm maintenance restore
- tsm maintenance reindex-search
- tsm reset
- tsm security regenerate-internal-tokens
- tsm sites export
- tsm sites import

如果其中任一命令失敗並且您有未復原的存放庫，請從伺服器拓撲移除存放庫，套用擱置的變更，然後將其重新新增。