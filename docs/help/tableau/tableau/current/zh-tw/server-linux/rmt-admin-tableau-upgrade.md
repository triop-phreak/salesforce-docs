---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f3dcfa47b47e59b51450457048b7372e041c6d0fe890c144866c5ba456a9d7f5
title: 升級 Tableau
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/rmt-admin-tableau-upgrade.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/rmt-admin-tableau-upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 113903e50cc4221f9e4cc726bc1544c6066761a2d0d88b91935cda86f4f5c586
description: Steps to follow when upgrading Tableau Server monitored by RMT.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 升級 Tableau

升級受到 Tableau Resource Monitoring Tool 監視的 Tableau Server 安裝時，需要遵循一些額外步驟。

## 確定 Resource Monitoring Tool 支援新的Tableau 版本

升級 Tableau 之前，您要確定已安裝的 Resource Monitoring Tool 版本支援升級後的 Tableau 版本。

最快的檢查方式是登入 Resource Monitoring Tool Web 介面，然後巡覽至「_Admin_ | _Environments_」畫面。編輯您要升級的環境，並檢查「_Tableau Version_」下拉式清單，找出您要升級成的版本。

## 停止代理程式

升級 Tableau Server 時，應停止 Resource Monitoring Tool 代理程式。在 Tableau Server 叢集中的每台電腦上，請按照以下步驟操作：

以`tabrmt-master`使用者身分執行以下命令：

`sudo su --login tabrmt-master`

`rmtadmin stop --agent`

## 升級 Tableau

遵循升級 Tableau Server 的正常程序執行。此程序已在 [Tableau Server 文件](https://help.tableau.com/current/server/zh-tw/upgrade.htm)中概略說明。

## 在 Resource Monitoring Tool 中更新 Tableau 版本

1. 登入 Resource Monitoring Tool Web 介面。
2. 前往 _Admin_ | _Environments_
3. 編輯您所升級的環境。
4. 修改 _Tableau Version_ 以符合實際情況

## 重新啟動代理程式

升級完成後，您就可以重新啟動 Resource Monitoring Tool 代理程式。在 Tableau Server 叢集中的每台電腦上，請按照以下步驟操作：

以`tabrmt-master`使用者身分執行以下命令：

`sudo su --login tabrmt-master`

`rmtadmin restart --agent`

## 誰可以執行此動作

如要升級 Resource Monitoring Tool，您必須具備以下所有條件：

- 要安裝 Resource Monitoring Tool 的電腦上，使用者擁有完整的 sudo 權限。
- Tableau Server 管理員站台角色。
- Resource Monitoring Tool 管理員帳戶。