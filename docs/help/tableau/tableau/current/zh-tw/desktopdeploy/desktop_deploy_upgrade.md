---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a13cbaa03909a232bc4f4162be7c33c3705dd8ce0b28da187df4768a493a9b0d
title: 升級 Tableau Desktop 與 Tableau Prep Builder
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/desktopdeploy/desktop_deploy_upgrade.md
canonical_url: https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d9dc64bd4fd4d7f266cf9a7c14b003d0b7e228ca0a8031144b44fdfbae134306
description: Upgrade Tableau Desktop and Prep Builder to the latest release, with pre-upgrade considerations.
products:
  - Tableau Desktop
  - Tableau Prep
---
[跳至主要內容](#main-content)

# 升級 Tableau Desktop 與 Tableau Prep Builder

Tableau 會定期發佈 Tableau Desktop、Tableau Prep Builder 與 Tableau Desktop Public Edition 的新版本。預設情況下，Tableau Desktop 設定為您自動安裝維護升級。

**附註：**請使用 [Tableau 版本導覽](https://public.tableau.com/shared/2SXYP5TNG?:display_count=n&:origin=viz_share_link)搜尋 Tableau Desktop、Server 和 Prep 中的功能，或者在將目前版本的 Tableau 與更高版本進行比較時查看功能的完整清單。

## 升級之前

- **您的組織中是否有任何高級使用者？**如果有，則他們應先於其他使用者安裝和測試新版本。Tableau 對每個新版本進行了徹底測試，但每個環境都獨一無二，進行一下試執行絕對沒錯。
- **您的組織是否還使用 Tableau Server？**嘗試在不同版本的 Tableau Desktop 以及在 Tableau Desktop、Tableau Server 與 Tableau Cloud 之間共用檔案時，可能會遇到相容性問題。確保您所安裝的 Tableau Desktop 版本及後續更新與所使用的 Tableau Server 版本相容。例如，若您使用的 Tableau Desktop 版本比您的 Tableau Server 版本新，則無法從 Tableau Desktop 發佈到 Tableau Server。有關詳細資訊，請參閱 [Tableau 版本相容性](https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_version_compat_top.htm)。
- **您的組織是否已準備好升級所有工作簿？**安裝發佈升級之後，您在較新版本中開啟並隨後儲存的任何現有工作簿將會升級。之後，除非降級工作簿，否則這些工作簿（以及使用新版本建立的任何新工作簿）無法使用較早版本的 Tableau Desktop 開啟。有關版本兼容性和降級工作簿的更多資訊，請參閱[查找和解決相容性問題](https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_compatibility.htm)。
- **是否將 Tableau Desktop 設定為安裝最新的維護版本？**預設情況下，Tableau Desktop 會設定為自動為您安裝最新的維護升級（例如 2025.3.3），除非管理員已停用此功能。
- **要保留舊版本嗎？**可以並排安裝多個版本的 Tableau Desktop 和 Tableau Prep Builder。每個版本共用的已安裝項目（例如檔案類型動作、登錄項目等）未建立版本，因此它們會指派給已安裝產品的最新版本。一次只能安裝 Tableau Desktop Public Edition 的一個版本。
- **要安裝最新的維護版本還是版本升級？**Tableau 產品並不總是同時發佈。安裝新版本的 Tableau Desktop 時，請確保其與 Tableau Server 相容。有關詳細資訊，請參閱 [Tableau 版本相容性](https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_version_compat_top.htm#versionDiff)。

若要升級 ：

- 如果是 Tableau Desktop 與 Tableau Prep Builder，請下載維護或升級版本。請前往[下載](http://www.tableau.com/zh-tw/support/esdalt)頁面查看最新版本。
- 如果是Tableau Desktop Public Edition，請移至[Tableau Public](https://www.tableau.com/zh-tw/products/public/download)查找最新的安裝程式。
- 按照 [從使用者介面安裝](https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_download_and_install.htm) 和 [使用命令列安裝](https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_automate.htm) 啟用。
- 對於自動產品升級，安裝程式會下載到 `Downloads/TableauAutoUpdate` 資料夾。如果 `Downloads` 資料夾不存在，則此安裝程式會下載到 `TEMP/TableauAutoUpdate` 資料夾中。

## 需要瞭解的版本升級相關資訊

有關最近版本升級中新增的新功能的資訊，請參閱[版本導覽](https://public.tableau.com/app/profile/tableau.core.product.marketing/viz/shared/GYP3SDD2Z)。有關所有 Tableau 產品版本中安全性問題解決方案、錯誤修復和其他詳情的資訊，請參閱[已知問題](https://issues.salesforce.com/)頁面。

### 現有工作簿和資料來源的變更（僅限於 Tableau Desktop）

升級到新的 Tableau Desktop 發行版本後，您所使用的書籤、工作簿和資料來源（即電腦上本機 Tableau 存放庫中的書籤、工作簿和資料來源）在新版本中仍然可用。有關 Tableau 存放庫的資訊，請參閱 Tableau Desktop 說明中的[檔案和資料夾](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#environ_filesandfolders.htm)。您啟動 Tableau Desktop 的新版本時，會自動匯入任何近期工作簿、近期連線清單，以及貴組織在「探索」窗格中進行的任何自訂項目。

使用 Tableau Desktop 的升級版本開啟並儲存工作簿或資料來源之後，您不再能夠用較舊版本將其開啟。相反，您需要降級工作簿才能開啟它。

**附註：**如果您在參與 Tableau Software 測試版計畫，則還會可以使用 Tableau 存放庫的測試版。測試版存放庫在您安裝新的主要版本後仍然存在，但 Tableau Desktop 將不再使用它。為了能夠在新的發行版本中存取測試版工作簿，請將這些工作簿從測試版存放庫複製到新的存放庫。

### 樣本資料來源及加速器工作簿的變更

發佈升級後，新的樣本資料來源和加速器工作簿將取代舊的樣本，除非您已修改並將所有樣本資源或加速器儲存至其他位置。（在 2022.2 版本前，這些加速器被稱為樣本工作簿。）將保留修改的資料來源和工作簿，並且不會安裝等效的新樣本資源來源或加速器工作簿。此操作視具體情況而定。例如，如果已修改\[範例 - 超級市場\]資料來源，但未修改任何其他樣本資料來源或加速器，則安裝程式將取代所有其他樣本資料來源和加速器，但不會取代\[範例 - 超級市場\]資料來源。

### 在同一電腦上安裝發行版本升級

通常，您會在執行上一個發行版本的同一台電腦上升級到新的發行版本號。不必在安裝新版本之前卸載較舊版本。

可以在同一台電腦上安裝 Tableau Desktop 與 Tableau Prep Builder 的多個升級版本。升級到較新的維護版本會覆寫較舊的版本。

要確定升級版本是否會覆寫目前版本，可以查看產品的版本編號。以下範例顯示升級是否會覆寫目前安裝的產品版本。

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td>目前版本</td><td>升級版本</td><td>是否覆寫？</td></tr><tr><td>2021.3.1</td><td>2021.4.1</td><td>否</td></tr><tr><td>2021.4.1</td><td>2021.4.2</td><td>是</td></tr></tbody></table>

在您使用了較新版本一段時間並升級了所有工作簿或流程之後，解除安裝較舊版本是一個不錯的做法，能夠避免混淆和雜亂。

### 在其他電腦上安裝發行版本升級

如果在與您安裝較舊版本的電腦不同的其他電腦上安裝 Tableau Desktop 或 Tableau Prep Builder 的發行版本升級，則必須首先在原始電腦上停用 Tableau Desktop 或 Tableau Prep Builder 的產品金鑰。然後，您可以使用該產品金鑰在新電腦上啟動 Tableau Desktop。在轉移授權之前，您將無法使用新版本。如果需要這樣做，請參閱[移動或停用產品金鑰](https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_move_or_deactivate.htm)。

如果您正在使用具有 以登入為基礎的授權管理 的 Tableau Cloud 或 Tableau Prep Builder 的環境中安裝 Tableau Desktop 或 Tableau Server 的發行版本升級，只需要登入以啟動 Tableau Desktop 或 Tableau Prep Builder 的新安裝。不需要解除安裝較舊的版本。舊版本如果未使用，會由 以登入為基礎的授權管理 自動回收。有關詳情，請參閱[以登入為基礎的授權管理](https://help.tableau.com/current/server/zh-tw/license_lblm.htm)。

> [!IMPORTANT]
> 
> **重要**：Tableau Prep Builder 設計為可與 Tableau Desktop 搭配使用。建議將 Tableau Prep Builder 安裝在與 Tableau Desktop 相同的電腦上。

### 升級工作簿主題（僅限於 Tableau Desktop）

如果從 Tableau 的早期版本升級，並且開啟使用「預設」主題的工作簿，則您的工作簿將自動獲取任何主題更新。如果工作簿設定為不是「預設」的其他主題，它將會保持該設定。相反，您可以將工作簿的主題從「預設」變更為之前的其他主題。有關詳細資訊，請參閱 Tableau 說明中的[在工作簿層級設定格式](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#formatting_workbook.htm)。

### 升級自訂地理編碼（僅限於 Tableau Desktop）

升級之後，最好重新整理自訂地理編碼，以便能夠利用對 Tableau 中的地理編碼資料的任何修正之處。請參閱 Tableau Desktop 說明中的[資料混合與自訂地理編碼](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#maps_customgeocode_datablend.htm)。

## 需要瞭解的維護升級相關資訊（僅限於 Tableau Desktop）

透過帶點（維護）版本，您的 Tableau Desktop 副本將保持最新，包含最新的功能、安全解決方法以及修正。預設將 Tableau Desktop 設定為使用名為「自動產品更新」的功能自動為您安裝帶點版本。在帶點版本可用後第一次啟動 Tableau Desktop 時，會看到一個提示，要求在退出 Tableau Desktop 之後下載該帶點版本。您可以選取推遲或跳過更新。（「產品更新」功能將不會自動安裝主要升級。）

您也可以透過從「說明」功能表中選取 「檢查產品更新」來隨時檢查產品更新。如果有新維護版本可用，Tableau 將為您提供下載和安裝最新版本的機會。

**附註：**若管理員已關閉此功能，則自動產品更新和檢查產品更新不可用

### 現有工作簿和資料來源的變更（僅限於 Tableau Desktop）

對於帶點版本，Tableau 存放庫中的工作簿、資料來源和其他檔不會發生變化，並且 Tableau Desktop 中的所有內容看起來應和以前相同。一個例外是 Tableau 有時會隨維護版本提供新的資料來源連線器。

有關任何帶點版本中的單獨安全解決方法、錯誤修正和其他變更的資訊，請參閱[版本說明](http://www.tableau.com/zh-tw/support/releases)頁面。另一個資源是[訂閱和維護政策](http://mkt.tableau.com/files/Tableau-Maintenance-Policy.pdf)，其中提供了有關產品維護的基本資訊。

### 如果維護版本未自動安裝（僅限於 Tableau Desktop）

如果維護更新未在您的電腦上安裝，則您的 Tableau 副本可能未設定為自動更新，或者更新可能存在問題。有關詳細資訊，請參閱本指南的「疑難排解」一文中的[維護更新疑難排解（僅限 Tableau Desktop）](https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_troubleshoot.htm#Maintenance_updates)部分。

您可以在 Tableau Desktop 中關閉或開啟「產品更新」：

- 選取「說明」\>「設定和效能」\>「啟用自動產品更新」。

只有當在產品安裝過程中啟用了產品更新，此選項才可用。如果在安裝過程中停用了該功能，則此功能表項目也會被停用。