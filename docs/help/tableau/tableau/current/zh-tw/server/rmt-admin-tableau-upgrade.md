---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fec05d2daed69239419b2ca51f1fac1e019cfc23c557828f5b0e76d3f81b52a6
title: 升級 Tableau
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/rmt-admin-tableau-upgrade.md
canonical_url: https://help.tableau.com/current/server/zh-tw/rmt-admin-tableau-upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0984bdb60ac90756021e333929dee008fde5122377395ff735f23ad7f26a9a6c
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

1. 按一下_「開始」_，再按一下搜尋方塊，接著輸入 `services.msc`，然後按 ENTER 鍵。
2. 尋找 Tableau Resource Monitoring Tool 代理程式服務，再按一下滑鼠右鍵。
3. 按一下內容功能表中的_「停止」_。

## 升級 Tableau

遵循升級 Tableau Server 的正常程序執行。此程序已在 [Tableau Server 文件](https://help.tableau.com/current/server/zh-tw/upgrade.htm)中概略說明。

## 在 Resource Monitoring Tool 中更新 Tableau 版本

1. 登入 Resource Monitoring Tool Web 介面。
2. 前往 _Admin_ | _Environments_
3. 編輯您所升級的環境。
4. 修改 _Tableau Version_ 以符合實際情況

## 重新啟動代理程式

升級完成後，您就可以重新啟動 Resource Monitoring Tool 代理程式。在 Tableau Server 叢集中的每台電腦上，請按照以下步驟操作：

1. 按一下_「開始」_，再按一下搜尋方塊，接著輸入 `services.msc`，然後按 ENTER 鍵。
2. 尋找 Tableau Resource Monitoring Tool 代理程式服務，再按一下滑鼠右鍵。
3. 按一下內容功能表中的_「開始」_。

## 誰可以執行此動作

如要升級 Resource Monitoring Tool，您必須具備以下所有條件：

- 在您安裝 Resource Monitoring Tool 的電腦上有管理員權限。
- Tableau Server 管理員站台角色。
- Resource Monitoring Tool 管理員帳戶。