---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0e44264dbef85b91aaabb0cee3cdad6e8bdbcff34a3366a34f5c0a52dd193e64
title: 網站可用性
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/sites_availability.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 70a2b213e9bec14633fe32aad6a44a9db2af30608bd8dac01c933d5a76d05520
description: Activate or suspend a Tableau Server site.
---
[跳至主要內容](#main-content)

# 網站可用性

網站可能會由於匯入失敗或者伺服器管理員選取掛起網站一段時間而變為掛起或鎖定狀態。

當網站掛起時，只有伺服器管理員才能啟用網站，使其再次可用。

**附註：**如果網站被鎖定，並且您無法透過 \[伺服器\] 介面存取 \[網站\] 頁面，請使用 [tsm sites unlock](https://help.tableau.com/current/server-linux/zh-tw/cli_sites_tsm.htm#TSMUnlock) 命令將狀態變更為活動。

## 啟用或掛起網站

1. 在網站菜單中，按一下 \[管理所有網站\] ，然後按一下 \[網站\] 。
2. 選取網站，然後選取 \[動作\] \> \[啟用\] 或 \[掛起\]。
    
    ![Tableau 站台清單，其中開啟了下拉式功能表，並選取「啟動...」動作。](/tableau/current/zh-tw/server-linux/zh-tw/Img/sites_activate.png)