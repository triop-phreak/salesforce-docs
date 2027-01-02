---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3ebd36edb35765bf9f9e9ab3c1837504cb4cf34d29898a68c705b252403d275c
title: 在使用者介面註冊和啟用
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/desktopdeploy/desktop_deploy_activate_license.md
canonical_url: https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_activate_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 12f3c64056a850b87cbef16de41a2ced17c4e52e4f98e16e4d6cb49db6c26e62
description: Register and activate Tableau Desktop from the UI, including offline activation.
products:
  - Tableau Desktop
  - Tableau Prep
---
[跳至主要內容](#main-content)

# 在使用者介面註冊和啟用

安裝過程完成後，下一步是註冊並啟動產品。

**附註：**Tableau Desktop Free Edition 無需啟用，但系統會提示您登入 Tableau.com 進行註冊。

可以使用下列任一方法來啟用授權。

- **從使用者介面**：遵循本主題中的指示。您需要之前儲存的產品金鑰。如果安裝此產品的電腦能夠存取網際網路，安裝過程將引導您啟用產品。
- **使用** 以登入為基礎的授權管理：如果您是透過已啟用登入型授權管理的產品金鑰來使用 Tableau Server，只要按一下就可以啟用 Tableau Desktop 和 Tableau Prep Builder。有關詳情，請參閱[以登入為基礎的授權管理](https://help.tableau.com/current/server/zh-tw/license_lblm.htm)。
- **離線安裝**：如果要在無法存取 Internet 的電腦上安裝產品，或是您的公司防火牆或 Proxy 限制存取 `licensing.tableau.com` 網站，請遵循[離線啟用您的產品](#offline)中的額外指示來完成啟用程序。若要離線啟用 Tableau Prep Builder，您必須使用 Tableau Desktop。
- **從命令列**：如需指示，請參閱[啟用 Tableau Desktop 和 Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_automate.htm#license) 及[註冊 Tableau Desktop 和 Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_automate.htm#register)。
- **在線啟用**：如果您有 Tableau Cloud，請登入 Tableau Cloud 啟用並使用 Tableau Desktop 或者 Tableau Prep Builder。有關更多資訊，請參閱[啟用 Tableau Cloud 站台](https://www.tableau.com/zh-tw/support/online-admin/license-based-management)。

**附註**：要移動或停用產品金輪，請參閱[移動或停用產品金鑰](https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_move_or_deactivate.htm)。[移動或停用產品金鑰](https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_move_or_deactivate.htm)

如果您是一位 Tableau Cloud 客戶或啟用了 LBLM（基於登入的授權管理）的 Tableau Server 客戶，或者您購買了 Creator 授權，請按照以下步驟操作。

1. 安裝過程完成後，開啟 Tableau Desktop。這將啟動 Tableau 註冊，您可從中註冊並啟動您的產品。
2. 填寫注冊表單上的欄位，然後按一下「啟用 Tableau」。
    
    ![Tableau Prep Builder 試用註冊表單。](/tableau/current/zh-tw/desktopdeploy/zh-tw/Img/OfflineActivation_ActivateDialogRegTab.png)
3. 選取以下選項之一：
    
    - 免費使用 Tableau：可隨時使用 Tableau Desktop Free Edition。可以隨時啟用付費授權，以存取包括共用和發佈在內的完整功能。
    - 使用產品金鑰啟用：若您透過使用者介面啟用且擁有產品金鑰，請使用此選項。
    - 透過登入伺服器啟用：如果您是使用 以登入為基礎的授權管理 來啟用產品，請使用此選項。
    
    ![含使用產品金鑰或登入伺服器的選項的Tableau 啟動螢幕](/tableau/current/zh-tw/desktopdeploy/zh-tw/Img/desktop_deploy_offline_act.png)

- **免費使用 Tableau**：登入或建立 Tableau 帳戶，以安裝 Tableau Desktop Free Edition。
- **使用產品金輪啟用**：如果您使用產品金輪啟用，請刪除輸入產品金輪欄位中的所有現有文字。（從[查找您的產品金輪](https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_product_key.htm)期間儲存金鑰的位置）複製產品金鑰，並將其貼上到文字方塊中，然後按一下啟用。
    
    ![要求提供產品金鑰的Tableau 啟動頁面。](/tableau/current/zh-tw/desktopdeploy/zh-tw/Img/desktop_activation_product_key.png)
    
    此時會出現用於完成啟用程序的第二個螢幕。按一下「繼續」以完成該過程。
    
    ![確認 Tableau 已成功啟動的綠色複選標記。](/tableau/current/zh-tw/desktopdeploy/zh-tw/Img/desktop_activation_success.png)
    
    如果 Tableau 無法連線到驗證該產品金鑰的網站，則它無法完成啟動，並且您必須離線啟動產品。按照[離線啟用您的產品](#offline)中說明來完成啟動過程。

- **登入伺服器啟用：**如果您是透過 以登入為基礎的授權管理 啟用，請輸入您伺服器的 URL，然後按一下「連線」。
    
    ![含用於輸入伺服器位址的欄位以及用於連接或取消按鈕的Tableau 伺服器登入視窗。](/tableau/current/zh-tw/desktopdeploy/zh-tw/Img/desktop_deploy_activate_reg.png)
    
    登入您的伺服器，然後視需要填妥註冊頁面，再按一下「註冊」。
    
    ![含使用者名稱、密碼欄位和登入按鈕的Tableau 登入頁面。](/tableau/current/zh-tw/desktopdeploy/zh-tw/Img/desktop_activate_lblm2.png)

- **透過登入伺服器啟用 Tableau Cloud**：如果您使用 Tableau Cloud 啟用，請按一下 Tableau Cloud。
    
    ![含用於輸入伺服器位址的欄位以及用於連接或取消按鈕的Tableau 伺服器登入視窗。](/tableau/current/zh-tw/desktopdeploy/zh-tw/Img/desktop_deploy_activate_reg.png)
    
    登入 Tableau Cloud 帳戶。
    
    ![顯示讓使用者輸入電子郵件地址並登入的表單的 Tableau Cloud 登入畫面。](/tableau/current/zh-tw/desktopdeploy/zh-tw/Img/desktop_deploy_activate_cloud.png)

1. 啟動 Tableau Prep Builder。
2. 在「啟用」頁面中，選取下列其中一個選項：
    
    - 開始試用：如果您沒有產品金鑰，但是想要試用 Tableau Prep Builder，請選取此選項。
    - 使用產品金鑰啟用：若您透過使用者介面啟用且擁有產品金鑰，請使用此選項。
    - 藉由登入伺服器啟用：若您使用 以登入為基礎的授權管理 啟用產品，請使用此選項。
    - 購買授權：選取此選項會巡覽到 Tableau 網站以購買授權。
    
    ![說明如何啟動該軟體的Tableau Prep Builder 啟動視窗。](/tableau/current/zh-tw/desktopdeploy/zh-tw/Img/prep_activate.png)

- **使用產品金輪啟用：**若您透過產品金鑰啟用，請刪除「輸入產品金鑰」欄位中的任何現有文字，並將您的產品金鑰（從您在[查找您的產品金輪](https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_product_key.htm)程序中儲存的目標位置）複製並在文字方塊中貼上，然後按一下「啟用」。

> ![Tableau Prep Builder 產品金鑰啟動對話方塊。](/tableau/current/zh-tw/desktopdeploy/zh-tw/Img/prep_productkey.png)

> 填寫注冊表單，然後按一下「註冊」。
> 
> ![Tableau Prep Builder 試用註冊表單。](/tableau/current/zh-tw/desktopdeploy/zh-tw/Img/OfflineActivation_ActivateDialogRegPrep.png)

- 使用 **以登入為基礎的授權管理** 啟用：如果要透過 以登入為基礎的授權管理 啟用，請輸入 Tableau Server 的 URL，Tableau Cloud然後按一下「連線」。

> ![含提示輸入伺服器 URL 以啟動該產品的 Tableau Prep Builder 啟動畫面。](/tableau/current/zh-tw/desktopdeploy/zh-tw/Img/desktop_deploy_prep_activate.png)

> 登入您的伺服器。

> ![含使用者名稱、密碼欄位和登入按鈕的Tableau 登入頁面。](/tableau/current/zh-tw/desktopdeploy/zh-tw/Img/desktop_activate_lblm2.png)
> 
> Tableau Cloud 客戶將被重新導向以登入 Cloud 伺服器。
> 
> ![顯示讓使用者輸入電子郵件地址並登入的表單的 Tableau Cloud 登入畫面。](/tableau/current/zh-tw/desktopdeploy/zh-tw/Img/desktop_deploy_activate_cloud.png)

> 如果需要，請完成註冊頁面，然後按一下「註冊」。註冊完成後，Tableau Prep Builder 會開啟，您可以開始準備資料。

> 不熟悉 Tableau Prep Builder？試用[入門指南教程](https://help.tableau.com/current/prep/zh-tw/help.htm#prep_get_started.htm)瞭解如何組建您的第一個流程。

## 離線啟用您的產品

**附註：**Tableau Desktop 和 Tableau Prep Builder 的 Apple Silicon 安裝程式目前不支援離線啟用。該功能計劃在未來版本中發佈。如果需要離線啟用，請使用基於 Intel 的安裝程式。

如果要在無法存取網際網路的電腦上安裝此產品，或者您的公司防火牆或 Proxy 限制存取 `licensing.tableau.com` 站台，那麼必須完成以下步驟才能完成啟用產品。您將需要存取具有網際網路存取權限的其他電腦以完成此程序中的所有步驟。

若要升級版本並且自上次完成離線啟用以來已支付維護費用（僅限 Tableau Desktop），請透過電子郵件聯絡 [Tableau 客戶服務](mailto:customerservice@tableau.com)以取得更新的產品金鑰，然後再繼續離線啟用。

要離線啟動 Tableau Prep Builder，則需要產品金鑰，以及處於離線狀態的同一電腦上安裝的 Tableau Desktop 版本 2018.1 或更新版本。

1. 在「啟用 Tableau」方塊中，按一下「使用產品金鑰啟用」。
    
    ![含使用產品金鑰或登入伺服器的選項的Tableau 啟動螢幕](/tableau/current/zh-tw/desktopdeploy/zh-tw/Img/desktop_deploy_offline_act.png)
2. 輸入您的產品金鑰，並按一下「啟用」。
    
    ![Tableau 啟動視窗。輸入產品金鑰以啟用該軟體。提供了 Tableau 支援站台的連結。](/tableau/current/zh-tw/desktopdeploy/zh-tw/Img/Offline_activate_prod_key.png)
3. Tableau 會提示您儲存一個可用於離線啟用的檔案。按一下「儲存」。
    
    ![Tableau 啟動錯誤訊息。](/tableau/current/zh-tw/desktopdeploy/zh-tw/Img/OfflineActivation_SaveDialog.png)
    
    **附註：** 如果您因為防火牆或代理限制的原因而執行離線啟用，則可能不會提示您儲存啟用檔案。在這種情況下，請手動斷開電腦與網路的連線，然後重新開機此過程，以便可以收到儲存啟用檔案的提示。
4. 將該檔案儲存到一個您可以透過能夠存取網際網路的電腦存取的位置。使用預設檔案名 (`offline.tlq`)。
5. 按一下**「結束」**。
6. 從能夠存取網際網路的電腦中，開啟 Web 瀏覽器並轉到 Tableau 網站上的[啟用](http://www.tableau.com/zh-tw/support/activation)頁面。
7. 完成「離線啟用」說明的步驟，以提交 `offline.tlq` 檔案並建立 `activation.tlf` 檔案。
8. 儲存 `activation.tlf` 檔案，然後將其複製到已安裝 Tableau Desktop 的電腦。
9. 在離線電腦上，按兩下 `activation.tlf` 檔案以執行離線啟用。

1. 啟用 Tableau Desktop。
2. 從頂端功能表中，選取「說明」\>「管理產品金鑰」。
3. 在「管理產品金鑰」對話方塊中，按一下「啟用」。
    
    ![突出顯示「啟動」按鈕的「管理產品金鑰」對話方塊。](/tableau/current/zh-tw/desktopdeploy/zh-tw/Img/prep_offlineactivate.png)
4. 按一下「使用產品金鑰啟用」，輸入您的 Tableau Prep Builder 產品金鑰，再按一下**啟用**。
    
    ![含使用產品金鑰或登入伺服器的選項的Tableau 啟動螢幕](/tableau/current/zh-tw/desktopdeploy/zh-tw/Img/desktop_deploy_offline_act.png)
5. Tableau Desktop 會偵測到您處於離線狀態，並顯示以下訊息。按一下「儲存」建立啟動檔。
    
    ![提示無法啟動該產品的離線 Tableau Prep 啟動視窗。](/tableau/current/zh-tw/desktopdeploy/zh-tw/Img/prep_offline_activation2.png)
6. 將該檔儲存到您可透過離線電腦存取的一個位置。使用預設檔案名 (`offline.tlq`)。
7. 從能夠存取網際網路的電腦中，開啟 Web 瀏覽器並轉到 Tableau 網站上的[啟用](http://www.tableau.com/zh-tw/support/activation)頁面。
8. 按照說明進行操作，並選取您剛剛建立的 (`offline.tlq`) 檔案，將其上載以建立一個 `activation.tlf` 檔案。您將需要此檔案來啟動 Tableau Prep Builder。
    
    ![離線 Tableau Prep 啟動故障排除步驟。](/tableau/current/zh-tw/desktopdeploy/zh-tw/Img/prep_offline_activation3.png)
9. 按一下「上傳啟用檔案」。您應會看到指出上載成功的確認對話方塊。
    
    ![離線 Tableau Prep 啟動成功確認訊息。](/tableau/current/zh-tw/desktopdeploy/zh-tw/Img/prep_offline_activation4.png)
10. 在確認對話方塊中，按一下連結下載啟動檔以完成啟動過程。
11. 將 activation.tlf 檔案複製到您安裝 Tableau Prep Builder 的電腦。
12. 在離線電腦上，按兩下 activation.tlf 檔案以執行離線啟用。
13. 關閉 Tableau Desktop。
14. 啟用 Tableau Prep Builder。系統將提示您填寫註冊過程表單以註冊產品。如果您以前註冊過 Tableau 產品，則欄位可能已自動填充。