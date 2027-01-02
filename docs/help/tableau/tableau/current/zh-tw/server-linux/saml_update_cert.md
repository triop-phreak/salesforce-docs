---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 87189bdd7ccb78a7ace37837ef41900f3171e2a870bbc6cadd9cc8317359799a
title: 更新 SAML 憑證
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/saml_update_cert.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/saml_update_cert.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fc1ad46ce0caf93b21472a5d34f2a005d976acee70abcf011a736b188c1d8d9d
description: Update the SAML certificate in Tableau Server for server-wide or site-specific SAML.
---
[跳至主要內容](#main-content)

# 更新 SAML 憑證

設定 SAML 驗證後，可能需要定期更新憑證。在某些情況下，可能需要變更憑證才能在 IT 環境中進行操作變更。無論哪種情況，都必須使用 TSM 或「網站驗證」頁面來更新已設定的 SAML 憑證。

以下是為伺服器範圍和網站特定的 SAML 實作更新憑證和金鑰檔案的步驟。

## 為伺服器範圍的 SAML 更新憑證

要為伺服器範圍的 SAML 變更或更新憑證（若需要，以及相應的金鑰檔案），請按照以下步驟操作：

1. 在瀏覽器中開啟 TSM：
    
    https://<tsm-computer-name>:8850。有關詳情，請參閱[登入到 Tableau 服務管理員 Web UI](https://help.tableau.com/current/server-linux/zh-tw/sign_in_tsm.htm)。
2. 停止 Tableau Server。
    
    可以從 TSM Web UI（按一下正在執行的 Tableau Server，然後選取停止 Tableau Server）執行此操作，也可以使用 `[tsm stop](https://help.tableau.com/current/server-linux/zh-tw/cli_stop_tsm.htm)` 命令從命令列執行此操作。
3. 在「設定」索引標籤上，選取「使用者身分和存取」，然後選取「驗證方法」索引標籤。
    
    ![Tableau 服務管理員使用者身份驗證設定](/tableau/current/zh-tw/server-linux/zh-tw/Img/tsm-ui-user-auth.png "影像")
4. 對於「驗證方法」，選取「SAML」。
5. 完成 GUI 中的步驟 1 - 步驟 4，以更新 SAML 憑證檔案，並在 Tableau Server 和 IdP 之間交換中繼資料。
    
    ![SAML 設定方塊。](/tableau/current/zh-tw/server-linux/zh-tw/Img/saml_config.png)
6. 輸入設定資訊後，按一下「儲存暫止的變更」。
7. 按一下頁面頂端的「暫止的變更」：
    
    ![Tableau Server 管理員工具列，表示存在暫止的變更。](/tableau/current/zh-tw/server-linux/zh-tw/Img/tsm-ui-pending-changes-btn.png)
8. 按一下 \[套用變更並重新啟動\]。

變更憑證後，必須執行 `tsm pending-changes apply` 以重新啟動 Tableau Server 服務。另外也建議重新啟動電腦上使用 SSL 憑證的其他任何服務。如果要變更作業系統上的根憑證，則必須將電腦重新開機。

## 為站台特定的 SAML 更新憑證

用於 Tableau 站台中繼資料的憑證由 Tableau 提供，並且不可設定。要為站台特定的 SAML 更新憑證，必須將新憑證上傳到 IdP，然後與 Tableau Server 重新交換中繼資料。

1. 以伺服器或網站管理員身分登入到網站，然後選取設定 > 驗證。
2. 在「驗證類型」下，選取編輯連線以展開。
3. 開啟一個新的索引標籤或視窗，然後登入到 IdP 帳戶。
4. 使用 IdP 文件提供的說明上載新的 SAML 憑證。
5. 下載新的 XML 中繼資料檔案，以提供給 Tableau Server。
6. 返回到 Tableau Server 中的驗證頁面，然後在 UI 的第 4 步中，匯入從 IdP 下載的中繼資料檔案。
7. 按一下套用按鈕。