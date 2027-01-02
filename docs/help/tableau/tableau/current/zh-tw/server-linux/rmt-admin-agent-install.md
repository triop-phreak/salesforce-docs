---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 922a879e84821091637b114f70fd6d13f815f0603583778501e166cf464859fc
title: 使用 Web 介面安裝代理程式
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/rmt-admin-agent-install.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/rmt-admin-agent-install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2b6f9eb8c4b45eb8c89838a57de097d597ddc4d70b5ecf1a7368c0e960af6838
description: Install the Resource Monitoring Tool Agent using the web interface.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 使用 Web 介面安裝代理程式

代理程式是一個輕量程序，會消耗最少的伺服器資源，並將資料傳送至 Resource Monitoring Tool 伺服器（RMT 伺服器）。在每個 Tableau Server 節點上安裝 Resource Monitoring Tool 代理程式。若要安裝並註冊代理程式，請下載代理程式啟動程序組態檔案，並將其儲存到可從 Resource Monitoring Tool代理程式節點存取的位置。

當前僅支援透過 Web 介面在 Windows 安裝。如果您要在 Linux 安裝，請參閱[使用命令列安裝代理程式](https://help.tableau.com/current/server-linux/zh-tw/rmt-admin-agent-install-cli.htm)。

**附註**：從版本 2026.3.4 開始，Windows 安裝程式的更新略為變更了安裝工作流程。

## 安裝之前

- 下載啟動程序檔案。**啟動程序檔案僅在下載後 24 小時內有效。如果欲使用的啟動程序檔案已下載超過 24 小時，將需要重新產生啟動程序檔案。**
- 代理程式註冊需要透過 https 端點和 RabbitMQ 進行通訊才能完成。確保連接埠 443 和 5672 都為這些通訊開啟。

## 下載代理程式啟動程式檔案的步驟

如果您尚未從 RMT 伺服器下載啟動程式檔按，請操作以下步驟。

1. 使用 RMT 伺服器上的 Web 介面 (_https://<hostname>_)，在 Admin 功能表中選取 Environments。
2. 啟動程式檔案可以直接從首頁的「環境概觀」索引標籤下載。
    
    **附註：**如果您尚未在 RMT 伺服器設定中建立環境，請按照[使用 Web 介面安裝 RMT 伺服器](https://help.tableau.com/current/server-linux/zh-tw/rmt-admin-master-install.htm)主題中說明的步驟 12 到15 操作。
3. 將啟動程式組態檔案儲存到可從 Tableau Server 節點存取的位置，您將在該位置安裝 Resource Monitoring Tool 代理程式。

## 安裝代理程式的步驟

目前僅 [Windows 安裝](https://help.tableau.com/current/server-linux/zh-tw/rmt-admin-agent-install.htm#steps-to-install-agent)支援透過 Web 介面安裝。如果您要在 Linux 安裝，請參閱[使用命令列安裝代理程式](https://help.tableau.com/current/server-linux/zh-tw/rmt-admin-agent-install-cli.htm)。

## 誰可以執行此動作

如要安裝 Resource Monitoring Tool，您必須具備以下所有條件：

- 在您安裝 Resource Monitoring Tool 的電腦上有管理員權限。
- Tableau Server 管理員站台角色。

## 後續步驟

[Resource Monitoring Tool 伺服器設定](https://help.tableau.com/current/server-linux/zh-tw/rmt-config-configGui.htm#post-install-config)