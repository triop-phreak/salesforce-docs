---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7a19bf4dbda13f8c7db8e555fe073c37b3d8efb6d9c1857522a593ff72b7a0ed
title: 解除安裝 Resource Monitoring Tool
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/rmt-admin-uninstallation.md
canonical_url: https://help.tableau.com/current/server/zh-tw/rmt-admin-uninstallation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4d4f9c06094bcaed9258b695ddb61915deac7435e2c3cdb6bee180fb08629455
description: Uninstall the Tableau Resource Monitoring Tool and its components.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 解除安裝 Resource Monitoring Tool

Resource Monitoring Tool 安裝程式包含解除安裝程式。如果您在 Windows 上執行，您應該可以透過 **\[新增/移除程式\]** 執行解除安裝。

**附註：**若在嘗試解除安裝 Resource Monitoring Tool 時遇到問題，請參閱 [RMT 解除安裝錯誤疑難排解](https://help.tableau.com/current/server/zh-tw/rmt-troubleshoot-uninstall.htm)。

使用以下步驟來解除安裝 Resource Monitoring Tool。

1. 為確保完全解除安裝，請移除以下所有程式：
    
    RMT 伺服器上安裝的程式：
    
    - Tableau Resource Monitoring Tool
    - Tableau Resource Monitoring Tool Erlang 組態
    - Tableau Resource Monitoring Tool PostgreSQL 組態
    - Tableau Resource Monitoring Tool 必要條件
    - Tableau Resource Monitoring Tool 必要條件安裝程式
    - Tableau Resource Monitoring Tool RabbitMQ 組態
    
    在代理程式電腦上解除安裝 Tableau Resource Monitoring Tool 代理程式。
2. 解除安裝上述所有程式之後，請刪除 RMT 伺服器和代理程式電腦上的 Tableau Resource Monitoring Tool 的目錄。資料目錄的預設位置是 `C:\Program Files\Tableau\Tableau Resource Monitoring Tool`。
    
    **附註：**如果沒有刪除 Tableau Resource Monitoring Tool 的目錄，使用者名稱和密碼、設定等特定資訊會保留下來，如果之後要重新安裝 Resource Monitoring Tool，則會重複使用。

## 誰可以執行此動作

如要解除安裝 Resource Monitoring Tool，您必須具備以下所有條件：

- 在您安裝 Resource Monitoring Tool 的電腦上有管理員權限。
- Tableau Server 管理員站台角色。
- Resource Monitoring Tool 管理員帳戶。