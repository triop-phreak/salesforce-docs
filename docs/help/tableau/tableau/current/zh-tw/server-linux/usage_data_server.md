---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9d3be239080d9123db97354999e9f11098a02fa39a9be952229e28c762fb974e
title: 伺服器使用情況資料
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/usage_data_server.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/usage_data_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2da22d68b012e2c5b68ff4c028485abb9acf74fc0f6fd9c2eead2a198a804c48
description: Control whether Tableau Server usage data is sent to Tableau.
---
[跳至主要內容](#main-content)

# 伺服器使用情況資料

Tableau Server 管理員可以控制是否將 Tableau Server 的使用情況資料傳送至 Tableau。預設情況下會啟用此選項，且可在初始安裝或安裝 Tableau Server 之後，使用 TSM Web UI 或命令列加以停用。有關此使用情況資料的詳情，請參閱 [Tableau 產品使用情況資料](http://tableau.com/derived-data)。

除了產品使用情況資料外，Tableau 產品還會向 Tableau 傳送基本產品資料。無論是否已停用傳送產品使用情況資料，都會傳送該資料。可以單獨停用傳送基本產品資料。有關詳情，請參閱[基本產品資料](https://help.tableau.com/current/server-linux/zh-tw/usage_data_basic_product_data.htm)。

## 停用流量資料共用

您可以在安裝 Tableau Server 或在安裝之後，隨時停用流量資料共用。

### 安裝時停用使用情況資料共用

若要在安裝 Tableau Server 時，停止與 Tableau 共用使用情況資料，請在伺服器初始組態期間清除此選項。有關詳情，請參閱[產品使用情況資料](https://help.tableau.com/current/server-linux/zh-tw/config_general.htm#product_data)。

### 在安裝後停用使用情況資料共用

1. 在瀏覽器中開啟 TSM：
    
    https://<tsm-computer-name>:8850。有關詳情，請參閱[登入到 Tableau 服務管理員 Web UI](https://help.tableau.com/current/server-linux/zh-tw/sign_in_tsm.htm)。
2. 按一下 \[維護\] 索引標籤。
3. 在 \[其他維護工作\] 下的 \[伺服器使用情況資料\] 中，清除 \[傳送使用情況資料以改善 Tableau 功能\]：
    
    ![產品使用情況資料訊息，請求收集有關您的功能使用情況資訊的權限。](/tableau/current/zh-tw/server-linux/zh-tw/Img/tsm-ui-server-usage.png)
4. 完成後，按一下 \[擱置中的變更\]，然後按一下 \[套用變更並重新啟動\]。

若不希望共用產品使用情況資料，請使用此 tsm 組態命令停用選項：

tsm configuration set -k shareproductusagedata.enabled -v false

tsm pending-changes apply

如果擱置組態需要重新啟動伺服器，`pending-changes apply` 命令將顯示提示，讓您知道即將重新啟動。即使伺服器已停止，也會顯示提示，但在這種情況下不會重新啟動。您可以使用 `--ignore-prompt` 選項隱藏提示，但這樣做不會改變重新啟動行為。如果變更不需要重新啟動，則不會出現提示即可套用變更。有關詳情，請參閱 [tsm pending-changes apply](https://help.tableau.com/current/server-linux/zh-tw/cli_pending-changes.htm#pending-changes-apply)。

## 此區段的其他文章