---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1141a552df5aec24fed47979b5713493bccae0cfd43e4b064c85cf331eb00065
title: 伺服器升級 - 停用排程的工作
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/server-linux/server-upgrade-baseline-disable-tasks.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-tw/server-upgrade-baseline-disable-tasks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 53e558a6289bf8ee87f474a7cb79de5ab1e8bd75194e17a7a7b97f184aa919bc
description: Disable scheduled tasks before upgrading Tableau Server.
---
[跳至主要內容](#main-content)

# 伺服器升級 - 停用排程的工作

**重要資訊：**強烈建議在執行升級前停用排程的工作。這包括資料內容的所有更新，並且應在建立昇級之前備份之前完成。這包括停用在 Tableau Server 外部觸發的作業，例如透過基於 REST API 的資料提取刷新或使用 tabcmd 啟動的作業。

請執行下列程序，以停用所有排程的擷取重新整理、流程和訂閱。

1. 以 Tableau Server 管理員的身分[登入 Tableau Server 管理區域](https://help.tableau.com/v0.0/server-linux/zh-tw/sign_in_server_admin.htm)。
2. 前往伺服器層級的「排程」頁面：
    
    - 在只有單一（預設）網站的 Tableau Server 上，按一下左側窗格中的「排程」。
    - 在具有多個網站的 Tableau Server 上，從左側窗格頂端的下拉式功能表中按一下「管理所有網站」，然後按一下「排程」。
3. 在「排程」頁面上，按一下「全選」。
4. 在「動作」功能表上選取「停用」，然後在產生的提示中按一下「停用」。

繼續閱讀：[單一伺服器升級 ─ 執行設定](https://help.tableau.com/v0.0/server-linux/zh-tw/server-upgrade-baseline-singlenode-setup.htm)或[多節點升級 ─ 執行設定](https://help.tableau.com/v0.0/server-linux/zh-tw/server-upgrade-baseline-multinode-setup.htm)