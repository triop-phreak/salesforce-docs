---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cfd938b9071a83d091e9e781752aa77606399662744ace6d81a7ba70f42f682d
title: 疑難排解訊息表磁碟使用警告
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/rmt-troubleshoot-messaging-table-disk-usage-warning.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/rmt-troubleshoot-messaging-table-disk-usage-warning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 69f5de553e9446c546006b474339c7ef6f6fadc83ad7749d825e48fea97f30ec
description: Resolve RMT messaging table disk usage warnings.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 疑難排解訊息表磁碟使用警告

在極少數情況下，執行 `rmtadmin status` 命令後，可能會在命令列中看到磁碟空間使用警告：

Internal RMT messaging tables total disk usage is now: <nn.nn> KB.

當磁碟空間達到或超過 4 GB 的警告閾值時，將顯示訊息。

資料庫通常會自動清理不必要的表，但如果顯示此警告，請執行下列步驟手動清理表：

1. 停用 RMT 伺服器：
    
    rmtadmin stop
2. 啟動資料庫服務:
    
    rmtadmin start --db
3. 清理不需要的表：
    
    rmtadmin query "DROP SCHEMA hangfire CASCADE;" --outfile=drop\_hangfire\_schema\_output.zip --commit
4. 啟動 RMT Server：
    
    rmtadmin start

## 誰可以執行此動作

需要成為 Resource Monitoring Tool 的管理員以便執行必要的命令。