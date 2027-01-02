---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ef25e84c560b582dc32a4acf104e5d09396b991acf7878415cb7c0bceefa8fdf
title: 設定 Tableau Pulse Lightning Web 元件
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/lwc_tableau_pulse.md
canonical_url: https://help.tableau.com/current/online/zh-tw/lwc_tableau_pulse.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2729e5c7a275dfdc16c9d5083ed8bf2e71685765a3471702fd58587fc047d680
description: Configure a Tableau Pulse Lightning web component on Salesforce Lightning pages.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 設定 Tableau Pulse Lightning Web 元件

Tableau Pulse Lightning Web 元件 (LWC) 讓 Salesforce 客戶將內嵌的 Tableau Pulse 指標從 Tableau Cloud 拖曳到 Salesforce Lightning 頁面上。Tableau Pulse LWC 支援在應用程式、首頁和記錄頁面以及 Experience Cloud 和 Salesforce 公用程式列上內嵌。

有關開啟 Tableau LWC、新增信任的 URL、設定無縫驗證和主機對應以及將元件新增至 Lightning 頁面的說明，請參閱[設定 Tableau Lightning Web 元件](https://help.tableau.com/current/online/zh-tw/lwc_seamless_auth.htm)。

將 Tableau Pulse LWC 新增至 Lightning 頁面後，設定元件欄位。

元件欄位描述<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>元件欄位</strong></td><td><strong>描述</strong></td></tr><tr><td>Tableau Pulse URL</td><td>這個欄位是必需的。輸入要內嵌的 Tableau Pulse 頁面或指標的 URL。</td></tr><tr><td>網站 ID</td><td>如果沒有為 <strong>Tableau Pulse URL</strong> 欄位中使用的 URL 指定主機對應，則無縫驗證需要此欄位。如果 Tableau 站台存在主機對應，則該欄位的內容將被忽略。</td></tr><tr><td>高度</td><td>高度（以像素為單位）。設定為預設值 0 時，高度會自動調整以最適合選取的配置。</td></tr><tr><td>配置</td><td>確定顯示的大小和詳細資料層級。有完整、壓縮或迷你可供選擇。</td></tr><tr><td>UAF 定義名稱</td><td><p><strong>應用程式、首頁和記錄頁面</strong></p><p>從 Tableau UAF 宣告定義設定中設定的 UAF 宣告定義中選取。</p><p>若要新增定義：</p><ol><li value="1"><p>選取<span class="uicontrol">選取…</span>。</p></li><li value="2"><p>使用箭頭將可用的定義移動至<span class="uicontrol">已選取</span>欄位。</p></li><li value="3"><p>選取<span class="uicontrol">「確定」</span>。</p></li></ol><p><strong>Experience Cloud 頁面與 Salesforce 公用程式列</strong></p><p>輸入 UAF 宣告定義名稱的逗號分隔清單。若要複製定義名稱，從 Salesforce 應用程式中瀏覽至 <span class="uicontrol">Tableau UAF 宣告定義</span>設定頁面，然後選取<span class="uicontrol">複製</span>。</p></td></tr><tr><td>偵錯模式</td><td>核取該方塊以開啟偵錯模式。</td></tr><tr><td>強制重新整理切換</td><td>進行疑難排解時，可以切換此核取方塊以僅重新整理此元件，而不是重新整理整個 Lightning 應用程式產生器頁面或 Lightning 頁面上的所有元件。</td></tr><tr><td>設定元件可見性：篩選器</td><td><p>建立篩選器以決定何時顯示元件。例如，可以根據特定使用者、權限或裝置外形規格進行篩選。</p><p>要新增篩選器：</p><ol><li value="1">選取<span class="uicontrol">「新增篩選器」</span>。</li><li value="2">選擇<span class="uicontrol">「選取」</span>以挑選要篩選的欄位。</li><li value="3">完成您的選取，然後選取<span class="uicontrol">「完成」</span>。</li><li value="4">選取<span class="uicontrol">「完成」</span>以儲存篩選器。</li></ol><p><strong>重要提示</strong>：必須輸入資料來源中定義的欄位名稱。例如，若資料來源為英文，但資料來源欄位已為使用者翻譯為日文，則使用者必須輸入原始英文欄位名稱。</p></td></tr><tr><td>靜態篩選器</td><td>將靜態篩選器新增到 Tableau Pulse 指標（例如，區域=北部）。</td></tr></tbody></table>

### 僅在記錄頁面上可用的欄位

透過以下欄位，可以動態篩選最多兩個欄位。例如，可以使用核取方塊按「帳戶 ID」進行篩選，並使用進階篩選器按「州/省」進行篩選。

元件欄位描述

<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>元件欄位</strong></td><td><strong>描述</strong></td></tr><tr><td>按記錄 ID 篩選</td><td>用於使用記錄 ID 對檢視進行動態篩選。Pulse 指標資料來源中的欄位名稱必須符合格式「記錄類型 ID」，並且區分大小寫。例如，若 Lightning 頁面用於帳戶記錄，則 Pulse 指標中的欄位必須命名為「帳戶 ID」。</td></tr><tr><td>Tableau 動態篩選器名稱</td><td>用於使用目前記錄中的特定欄位進行動態篩選。輸入 Pulse 指標資料來源中的欄位名稱。</td></tr><tr><td>Salesforce 動態篩選器值</td><td>用於使用目前記錄中的特定欄位進行動態篩選。在 Salesforce 記錄中選取對應的欄位。</td></tr></tbody></table>

## Tableau Pulse 元件疑難排解

從包含 Tableau Pulse Lightning Web 元件的頁面中，選取齒輪圖示，然後選取「編輯頁面」。

1. 按一下 Tableau Pulse Lightning Web 元件以開啟屬性編輯器。
2. 確認 **Tableau Pulse URL** 欄位包含 Tableau Pulse 頁面或指標的有效 URL。
3. 驗證**站台 ID** 欄位填入 Tableau 站台的站台識別碼。若要尋找站台識別碼，請從 Tableau 站台開啟工作簿或檢視的「共用」對話。

有關其他 Tableau LWC 和無縫驗證資訊以及疑難排解，請參見[設定 Tableau Lightning Web 元件](https://help.tableau.com/current/online/zh-tw/lwc_seamless_auth.htm)。