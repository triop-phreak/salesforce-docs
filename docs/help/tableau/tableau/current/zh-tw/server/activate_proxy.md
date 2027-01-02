---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1dec5132c67eeb4e50af2b4755428f86c78f62368b4e24f318feede7bb028acb
title: 設定正向 Proxy 產品金鑰操作
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/activate_proxy.md
canonical_url: https://help.tableau.com/current/server/zh-tw/activate_proxy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bca239b5f41800704e7380eb2594b51b50886662b205cd6dbfac8e06046e41ca
description: Activate, refresh, or deactivate Tableau Server product keys when the host uses a forward proxy.
---
[跳至主要內容](#main-content)

# 設定正向 Proxy 產品金鑰操作

如果已將安裝 Tableau Server 的電腦設定為透過正向 Proxy 伺服器連線，您必須執行此主題中的程序，以便啟用、重新整理或停用 Tableau Server 的產品金鑰。

或者，您可以離線啟用產品金鑰，請參閱[離線啟用 Tableau Server](https://help.tableau.com/current/server/zh-tw/activate_off.htm)。

若要存取及後續設定 Tableau Server 安裝的產品金鑰資訊、Windows 服務、**Tableau Server 管理控制器**，必須在執行身分服務帳戶下執行。對於正常運行，此服務在網路服務系統帳戶下執行。此程序說明如何指定執行身分服務帳戶作為登入 **Tableau Server 管理控制器**服務的臨時帳戶。成功執行產品金鑰操作之後，您必須將登錄認證變更回網路服務系統帳戶。

## 開始之前

- 如果執行 Tableau Server 的分散式部署，請在叢集的初始節點上執行本主題中的程序。
- 若要執行此程序，您必須知道執行身分服務帳戶名稱和密碼。請參閱[變更執行身分服務帳戶](https://help.tableau.com/current/server/zh-tw/runas_acct.htm)。
- 檢閱您的正向 Proxy 設定。下列程序適用於在執行 Tableau Server 的 Windows 電腦上使用「網際網路屬性」設定正向 Proxy 的組織。請參閱[為 Tableau Server 設定 Proxy 與負載平衡器](https://help.tableau.com/current/server/zh-tw/proxy.htm)。

## 步驟 1：驗證 Proxy 設定

1. 登入到已安裝或將安裝 Tableau Server 的電腦。
2. 開啟 \[區域網路 (LAN) 設定\] 對話方塊。（透過在 Windows 的 \[開始\] 功能表中搜尋 `Internet Options` 可快速到達此對話方塊。在 \[網際網路屬性\] 對話方塊中，按一下 \[連線\] 索引標籤，然後按一下 \[LAN 設定\]。）
3. 在 \[Proxy 伺服器\] 下，確認已選取 \[為 LAN 使用 Proxy 伺服器\]，而且已經指定 Proxy伺服器地址和埠。
    
    ![對話方塊，其中包含設定區域網路的選項。](/tableau/current/zh-tw/server/zh-tw/Img/proxy_forward_ie_lan_settings_config.png)

## 步驟 2：暫時變更 Tableau Server 管理控制器服務的登入帳戶

1. 登入您在上述步驟 1 中驗證的同一電腦，
2. 開啟 \[服務（本機）\] Microsoft Management Console。（透過在 Windows 的 \[開始\] 功能表中搜尋 `Services` 可快速轉到此主控台。）
3. 在 **\[Tableau Server 管理控制器\]** 上按一下滑鼠右鍵，按一下 \[屬性\]。在 **\[Tableau Server 管理控制器屬性\]** 頁面，按一下 \[登入\] 索引標籤。
4. 在 \[登入\] 索引標籤上，將 `Network Service` 變更為您的執行身份服務帳戶。輸入密碼，然後按一下 \[確定\]。
5. 在 \[服務（本機）\] Microsoft Management Console 中，以滑鼠右鍵按一下 **\[Tableau Server 管理控制器\]**，然後按一下 \[重新啟動\]。

## 步驟 3：暫時變更 Tableau Server 啟用服務的登入帳戶

**附註：**此步驟適用的版本：2023.1.3 以上、2022.3.7 以上、2022.1.15 以上。從這些版本開始，即使使用舊版啟用方法，也會安裝啟用服務。

1. 登入您在上述步驟 1 中驗證的同一電腦，
2. 開啟 Microsoft Management Console。（透過在 Windows 的 \[開始\] 功能表中搜尋 `Services` 可快速轉到此主控台。）
3. 右鍵按一下**「Tableau Server 啟用服務」**，按一下「屬性」。
4. 在**「Tableau Server 啟用服務屬性」**頁面，按一下「登入」索引標籤。
5. 在 \[登入\] 索引標籤上，將 `Local System account` 變更為您的執行身份服務帳戶。輸入密碼，然後按一下 \[確定\]。
6. 在 Microsoft Management Console 的「服務（本機）」中，右鍵按一下**「Tableau Server 啟用服務」**，然後按一下「重新啟動」。

## 步驟 4：啟用、重新整理或停用 Tableau 產品金鑰

當您在執行身分服務帳戶下執行 Tableau Server 管理控制器時，您可以啟用、重新整理或停用您的 Tableau 產品金鑰。

- 若要啟用作為安裝程序的一部分，請參閱 [啟用並註冊 Tableau Server](https://help.tableau.com/current/server/zh-tw/activate.htm)。
- 若要重新整理產品金鑰，請參閱[重新整理產品金鑰和屬性的到期日期](https://help.tableau.com/current/server/zh-tw/license_refresh.htm)。
- 若要停用產品金鑰，請參閱[tsm licenses deactivate](https://help.tableau.com/current/server/zh-tw/cli_licenses_tsm.htm#TSMDeactivate)。

## 步驟 5：將登入帳戶還原為網路服務（管理控制器）

在您完成產品金鑰操作之後，必須將 Tableau Server 管理控制器的登入帳戶變更回 `Network Service` 帳戶。

還原管理控制器的登入帳號：

1. 開啟 \[服務（本機）\] Microsoft Management Console。
2. 在 **\[Tableau Server 管理控制器\]** 上按一下滑鼠右鍵，按一下 \[屬性\]。在 **\[Tableau Server 管理控制器屬性\]** 頁面，按一下 \[登入\] 索引標籤。
3. 在 \[登入\] 索引標籤上，按一下 \[瀏覽\] 按鈕。
4. 在 \[選取使用者\] 對話方塊中，輸入 `Network Service`，然後按一下 \[確定\] 解析名稱，然後返回 \[登入\] 索引標籤。
5. 在 \[登入\] 索引標籤上，清除 `Network Service` 帳戶的密碼，然後按一下 \[確定\]。
6. 在 \[服務（本機）\] Microsoft Management Console 中，以滑鼠右鍵按一下 **\[Tableau Server 管理控制器\]**，然後按一下 \[重新啟動\]。

## 步驟 6：將登入帳號還原為本機系統帳號（啟用服務）

如果變更 Tableau Server 啟用服務的登入帳戶（上述步驟 3），則在完成產品金鑰作業後，必須將登入帳戶變更回 `Network Service` 帳戶。

還原啟用服務的登入帳號：

1. 開啟 \[服務（本機）\] Microsoft Management Console。
2. 右鍵按一下**「Tableau Server 啟用服務」**並按一下「屬性」。
3. 在「Tableau Server 啟用服務屬性」頁面，按一下「登入」索引標籤。
4. 在「登入」索引標籤上，選取「本機系統帳戶」然後按一下「確定」。
5. 在 Microsoft Management Console 的「服務（本機）」中，右鍵按一下**「Tableau Server 啟用服務」**，然後按一下「重新啟動」。