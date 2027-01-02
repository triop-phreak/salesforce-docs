---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c58224b7abe80572610a12202362e1ba89c9ab50d184835a45641c0c6d63f5fe
title: 步驟 1：啟用 Salesforce 組織
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/tableau-next/tableau_next_setup_guide_activate_salesforce.md
canonical_url: https://help.tableau.com/current/tableau-next/zh-tw/tableau_next_setup_guide_activate_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d502daf0d0e5785ec22c1395665ec0b5cbbc24145d39ea6c9e16837f8af8cd45
description: "Step 1 of Tableau Next setup: activate your Salesforce org."
products:
  - Tableau Next
---
[跳至主要內容](#main-content)

# 步驟 1：啟用 Salesforce 組織

> [!WARNING]
> 
> 自 2025 年 10 月 14 日起，Data Cloud 已更名為 Data 360。在此過渡期間，您可能會在我們的應用程式和文件中看到對 Data Cloud 的引用。雖然名稱已變更，但功能和內容保持不變。

**誰執行此步驟？**Salesforce 管理員

**關於此步驟：** Tableau Next 與 Data Cloud 都需要一個 Salesforce 組織作為其基礎。組織 （org） 是擁有一組定義的授權使用者的 Salesforce 部署。您的 org 包括您的所有資料與應用程式。所有預期 Tableau Next 使用者都必須存在於此 Salesforce 組織中。

## 啟用 Salesforce 組織

**為什麼：**Salesforce 組織是公司在 Salesforce 雲端平台上獨一無二的虛擬空間，內含其所有 Salesforce 資料、應用程式與自訂工具。它是公司在 Salesforce （包括 Tableau Next、Data Cloud 與 Agentforce）上業務運營的集中式安全樞紐。

如何完成

購買完成後，Salesforce 將透過電子郵件傳送一份邀請，供您啟用新的 Salesforce 組織（如果您還沒有）。您的啟用將佈建 Salesforce 組織，並完成建立 Salesforce 組織使用者。

使用您的登入資訊電子郵件中提供的連結登入您的組織。

**深入暸解**：[啟用 Salesforce 組織](https://help.tableau.com/current/online/zh-tw/setup_tabAI_site_setting.htm#set-up-einstein-generative-ai-in-salesforce)。

## 驗證是否已預配 Data Cloud

**原因：**Data Cloud 是 Tableau Next 的必要條件。將 Data Cloud 授權新增至 Salesforce 組織後，系統會立即自動佈建 Data Cloud，開發人員組織除外。Tableau 語意可供 Data Cloud 客戶使用，且 Data Cloud 與 Tableau Next 均可提供其功能。

如何完成

1. 在任何 Salesforce 頁面的頂端，選取齒輪圖示 ![齒輪圖示](/tableau/current/zh-tw/tableau-next/zh-tw/Img/sf_setup_gear.png) ，然後選取「設定」。
2. 在「快速尋找」方塊中輸入 Data Cloud 並找到 Data Cloud 設定。
3. 如果出現該選項，則表示您擁有 Data Cloud 與 Tableau Semantics。

**附註：**開發人員組織需要透過選取「Data Cloud 設定」中的「入門」手動啟用 Data Cloud。詳情請參閱 [開啟 Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5)。

## 在 Salesforce 組織中新增使用者

**原因：**若需要在 Tableau Next 中新增除您自己以外的更多使用者，則需要將其新增至 Salesforce 組織。使用者必須已存在於 Salesforce 中，然後才能授予他們存取 Data Cloud 與 Tableau Next 的權限。此步驟僅在您的組織中新增使用者；步驟 3 中介紹了 Tableau Next 與 Data Cloud 的權限集。

如何完成

在您的 Salesforce 組織中新增使用者：

1. 在「設定」的「快速尋找」方塊中，輸入並選取「使用者」。
2. 選取「新增使用者 」以新增單一使用者，也可以選取「新增多個使用者」。
3. 選取使用者授權與設定檔，以便與要建立的使用者關聯。Tableau Next 使用者至少需要身分使用者授權，但如果適用，可以使用另一個授權。
    
    ![在 Salesforce 中建立新使用者的「設定」頁面。該設定中有多個欄位，並且突出顯示了「使用者授權」欄位。](/tableau/current/zh-tw/tableau-next/zh-tw/Img/tabnext_setup_lic.png)
4. 選取「產生密碼」，並通過電子郵件通知使用者，為每位使用者傳送登入名與臨時密碼。
5. 儲存您的工作。

有關新增 Salesforce 使用者的更多資訊，請參閱[新增使用者指南](https://help.salesforce.com/s/articleView?id=platform.adding_new_users.htm&type=5)、[新增單一使用者](https://help.salesforce.com/s/articleView?id=platform.users_adding_multiple.htm&type=5)與[新增多使用者](https://help.salesforce.com/s/articleView?id=platform.users_adding_guidelines.htm&type=5)。

## 為使用者指派 Data Cloud 架構師與 Tableau Next 管理員權限

**為什麼：**Data Cloud 架構師可以啟用並設定 Data Cloud。架構師可以是與 Salesforce 管理員相同的使用者，也可以是不同的使用者。如果您是 Salesforce 管理員（擁有系統管理員設定檔），則無需 Data Cloud 標準權限集也可存取 Data Cloud 設定。Tableau Next 管理員可以啟用和設定 Tableau Next。Tableau Next 管理員可以與 Data Cloud 架構師（推薦）、Salesforce 管理員或其他使用者是同一使用者。

如何完成

1. 為一位使用者或多位使用者指派 Data Cloud 架構師與 Tableau Next 管理員權限，他們可以設定 Data Cloud 和 Tableau Next，並指派使用者權限。
2. 從「設定」的「快速尋找」方塊中輸入並選取「使用者」。

![醒目提示含「使用者」選項的「設定」窗格。](/tableau/current/zh-tw/tableau-next/zh-tw/Img/tabnext_setup_users.png)

4. 新增使用者或編輯現有使用者。
5. 選取一位使用者，然後按一下「權限集合指派」。
6. 按一下「編輯指派」。  
    ![「權限集合指派」索引標籤，含醒目提示的「編輯指派」按鈕。](/tableau/current/zh-tw/tableau-next/zh-tw/Img/tabnext_setup_editassign.png)
7. 選取「 Data Cloud 架構師 」權限集合，然後按一下「 新增」。
8. 選取Tableau Next管理員權限集，然後按一下「新增」。  
    ![包含兩個清單的視窗：左側是可用的權限集合，右側是已啟用的權限集合。醒目提示的右側包含適用於「Data Cloud 架構師」與「Tableau Next 管理員」的權限集合。](/tableau/current/zh-tw/tableau-next/zh-tw/Img/tabnext_setup_permset.png)
9. 儲存變更。

有關 Tableau Next 可用權限集的詳情，請參閱 [Tableau Next 權限集與授權](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm)及[為使用者指派 Tableau Next 權限集](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_assign_tableau_permset_to_users.htm&type=5)。有關 Data Cloud 架構師權限的詳情，請參閱 [Data Cloud 標準權限集合](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5)。

## 完成！

恭喜！您現在擁有可正常運作的 Salesforce 組織，其中包含 Data Cloud 與 Tableau 語意以及 Tableau Next 管理員！繼續執行下一步，以設定 Data Cloud 並啟用 Tableau Next。

_繼續執行_[步驟 2：設定 Data Cloud 並啟用 Tableau Next](https://help.tableau.com/current/tableau-next/zh-tw/tableau_next_setup_guide_configure_data_cloud.htm)

## 資源

- [購買 Salesforce 時會怎樣？](https://help.salesforce.com/s/articleView?id=xcloud.overview_when_you_buy.htm&type=5)
- [授權概觀](https://help.salesforce.com/s/articleView?id=platform.users_licenses_overview.htm&type=5)
- [檢視並管理使用者](https://help.salesforce.com/s/articleView?id=platform.admin_users.htm)
- [Data Cloud 標準權限集合](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5)
- [新增使用者指南](https://help.salesforce.com/s/articleView?id=platform.users_adding_guidelines.htm&type=5)、[新增單一使用者](https://help.salesforce.com/s/articleView?id=platform.adding_new_users.htm&type=5)與[新增多個使用者](https://help.salesforce.com/s/articleView?id=platform.users_adding_multiple.htm&type=5)
- [開啟 Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5)
- [啟用 Salesforce 組織](https://help.tableau.com/current/online/zh-tw/setup_tabAI_site_setting.htm#set-up-einstein-generative-ai-in-salesforce)