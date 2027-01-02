---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 565ae218af01f3b766a8d7300200a5fb2921c8df95a8ce486bd5b44958ea09f3
title: 授權概觀
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/license_server_overview.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/license_server_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b846b31866d03dfe15c828c586806662b11954540b5358b8aa58164648e39429
description: Overview of Tableau Server licensing, activation, and deactivation.
---
[跳至主要內容](#main-content)

# 授權概觀

Tableau 入口網站管理員在 Tableau Server 的部署中扮演著重要的管理角色。入口網站管理員管理 Tableau 部署的授權和相關金鑰。身為入口網站管理員，您首先要在 [Tableau 客戶入口網站](http://customer.tableausoftware.com/)購買授權。購買授權時，入口網站將傳回對應的產品金鑰。若要續訂授權，請造訪 [Tableau 續訂](https://www.tableau.com/zh-tw/support/renew)網頁。

Tableau 有許多產品（Desktop、Server、Prep Builder 等）。每個 Tableau 產品皆需要您使用在 Tableau 客戶入口網站購買並存放的產品金鑰來更新 Tableau 軟體，方可啟用授權。身為負責啟用 Tableau 授權的管理員，請務必瞭解授權與金鑰之間的關係。請參閱[瞭解授權模式和產品金鑰](https://help.tableau.com/current/server-linux/zh-tw/license_product_keys.htm)。

## 啟用

啟用是指將 Tableau 產品金鑰上傳並儲存到 Tableau Server 的程序。這項操作必須以 Tableau 服務管理員 (TSM) 完成。TSM 是一種可對本機作業系統和檔案系統進行變更的工具，因此需要本機電腦的管理存取權。TSM 管理員需要的權限和存取權與 Tableau Server 管理員不同，後者是 Tableau Server 日常操作的管理角色，工作內容包括新增使用者、站台，以及管理專案和權限等。有關各種 Tableau Server 管理角色的詳細資訊，請參閱[管理角色](https://help.tableau.com/current/server-linux/zh-tw/admin.htm#Admin)。

以下主題說明如何連線到 TSM：

- [登入到 Tableau 服務管理員 Web UI](https://help.tableau.com/current/server-linux/zh-tw/sign_in_tsm.htm)
- [tsm 命令列參考](https://help.tableau.com/current/server-linux/zh-tw/tsm.htm)

### 線上啟用

如果您的 Tableau Server 安裝作業能夠與網際網路通訊，建議您使用預設的線上啟用方法。

- 若要瞭解如何在安裝過程中啟用，請參閱[啟用並註冊 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/activate.htm)。
- 如要瞭解如何在重新整理訂閱後啟用產品金鑰，請參閱[重新整理產品金鑰和屬性的到期日期](https://help.tableau.com/current/server-linux/zh-tw/license_refresh.htm)。
- 如要瞭解如何在新增購買的新功能或使用者授權後啟用產品金鑰，請參閱[將容量新增到 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/capacity_add.htm)。

### 離線啟用

如果 Tableau Server 在離線環境執行，無法存取網際網路上的 Tableau 授權伺服器，則必須按照 Tableau 離線啟用程序啟用授權：

- 要了解如何激活啟用，請參閱[離線啟用 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/activate_off.htm)。
- 要瞭解如何停用使用離線啟用啟用的產品金鑰，請參閱[離線停用 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/deactivate_off.htm)。

### 啟用失敗

某些情況下，授權啟用後，授權啟用程序可能會失敗。失敗發生的原因可能是採用本機程序的連線失敗，或者 VM 或硬體組態發生變更。舉例來說，Proxy 變更、連接埠封鎖、網路變更或更改機器硬體都可能會導致授權啟用失敗。如果 Tableau Server 無法驗證授權，作業可能會中斷，伺服器將處於「未授權」狀態。

如要檢視產品金鑰與 Tableau Server 授權狀態，請執行 `tsm licenses list` 與 `tsm status -v`。

產品金鑰如未經驗證，Tableau Server 在產品金鑰變為有效狀態之前，可能都會以降級狀態運作。請參閱[授權疑難排解](https://help.tableau.com/current/server-linux/zh-tw/unlicensed.htm)。

### 停用

您最多可以在三個環境中啟用同一組 Tableau Server 產品金鑰。這允許您測試 Tableau Server（例如，在沙箱或 QA 環境中）以及在生產中使用 Tableau。若要最大化啟用次數，從電腦移除 Tableau Server 或關閉 VM 時，您應停用產品金鑰，除非在同一台電腦上重新安裝 Tableau。這樣做可讓您在其他電腦上使用該啟用。例如，如果您將 Tableau Server 從一台電腦移至另一台電腦，請停用產品金鑰，然後從原來的電腦上移除 Tableau。當您在新的電腦上安裝 Tableau 時，您可以在這裡啟用該金鑰，而不會發生任何衝突。如果您移除 Tableau Server 後將其安裝在同一台電腦上，則不需要停用金鑰。重新安裝時 Tableau 將會使用金鑰，除非您使用「-l」選項來執行刪除命令

請參閱[停用產品金鑰](https://help.tableau.com/current/server-linux/zh-tw/license_deactivate.htm)。

### Tableau Server 授權和虛擬機器 (VM)

若您在 VM 環境執行 Tableau Server（無論是本機或雲端），請注意可能會有與授權相關的問題。若您只是在 VM 環境升級 Tableau Server，則無需採取任何與授權相關的額外動作。若您打算複製 VM 以建立新的生產或測試環境以進行升級，則需在複製前停用任何 Tableau Server 授權。若不執行此動作，新的 VM 環境會產生不信任授權，導致任何升級或啟動 Tableau Server 嘗試都會失敗。您在啟用新 VM 上的產品金鑰時，可能也會因此達到授權的啟用數量上限。

為避免發生 VM 的授權問題，請在複製 VM 前停用所有 Tableau 授權，或允許 VM 永久關閉。

## 登入型授權管理

基於登入的授權管理可協助您管理在 Tableau Server 和 Tableau Cloud 上具有 Creator 角色之使用者的授權。具有 Explorer 或 Viewer 角色的使用者無法使用此功能。如果您在 Tableau Server 或 Tableau Cloud 中使用基於角色的訂閱，則可以使用基於登入的授權管理來免除個別 Tableau Desktop 與 Tableau Prep Builder 的產品金鑰，從而簡化授權管理。針對內部部署 Tableau Server 或 Tableau Cloud，您只需要管理一個或數個產品金鑰，根本不需要管理所有產品金鑰。

請參閱[登入型授權管理](https://help.tableau.com/current/server-linux/zh-tw/license_lblm.htm)。

## 新增使用者

每個在 Tableau Server 存取資源的使用者都必須獲得授權。

- 如要瞭解使用者角色和授權，請參閱 [瞭解授權模式和產品金鑰](https://help.tableau.com/current/server-linux/zh-tw/license_product_keys.htm)。
- 如要瞭解如何新增使用者，請參閱[新增使用者到 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/users_add.htm)。
- 如要瞭解如何在新增已購買的新使用者授權後啟用產品金鑰，請參閱[將容量新增到 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/capacity_add.htm)。