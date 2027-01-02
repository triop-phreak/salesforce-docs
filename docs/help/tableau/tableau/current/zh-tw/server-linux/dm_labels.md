---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 88db6f968f6ad476fe0e0f5a2c42452adcc13a8fd9ea0c0884667a658372d457
title: 資料標籤
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/dm_labels.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/dm_labels.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 922858fbd93e38bb9c04834f9d1539ab9ef443e4f0745d6f9c96987e2fd463f7
description: Use data labels to classify data assets and pass information like certification to users.
products:
  - Tableau Cloud
  - Tableau Data Management
---
[跳至主要內容](#main-content)

# 資料標籤

資料標籤是可以附加到資料資產的中繼資料。資料標籤有助於對資料進行分類並將資訊傳遞給使用者。例如：

- 一個已發佈資料來源比其他名稱相似的資料來源更具權威性。Certification 資料標籤可以幫助您告知使用者推薦使用哪個資料來源。
- 資料庫中的欄包含過期的資訊。警告資料標籤可以幫助您告知工作簿作者和檢視者資料不是最新的。
- 員工收入表包含不應共用的敏感資訊。敏感度資料標籤可以告知使用者在使用表中的資料時必須小心。
- 一些已發佈資料來源可以根據發佈它們的部門進行分組。具有自訂標籤的自訂標籤類別可以識別負責資料來源的部門。

附註：資料標籤是一種更新的、可擴充的中繼資料分類方式。認證和資料品質警告，這是 資料管理 早在「資料標籤」一詞出現之前就已經存在的授權，現在與 Tableau Cloud 2023 年 6 月和 Tableau Server 2023.3 中發佈的敏感度標籤一起被視為更廣泛的資料標籤概念中的類別。

除與已發佈資料來源認證相關的資料標籤作業外，所有資料標籤作業都需要 資料管理 授權。

## 您可以標記的資產

可以在以下 Tableau 內容和外部資產中新增標籤：

- 資料庫
- 表
- 行（certification 除外） _（Tableau Cloud 2022 年 10 月/Server 2022.3 中引入的行標籤）_
- 資料來源
- 流程
- 虛擬連線
- 虛擬連線表

## 標籤名稱和類別

每個標籤都有名稱和類別。Tableau 內建的名稱和類別包括：

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><strong>名稱</strong></td><td><strong>類別</strong></td></tr><tr><td>已認證</td><td>認證</td></tr><tr><td>已棄用</td><td>資料品質警告</td></tr><tr><td>陳舊資料</td><td>資料品質警告</td></tr><tr><td>維護中</td><td>資料品質警告</td></tr><tr><td>警告</td><td>資料品質警告</td></tr><tr><td>擷取重新整理失敗</td><td>資料品質警告</td></tr><tr><td>流程執行失敗</td><td>資料品質警告</td></tr><tr><td>敏感資料<sup>1</sup></td><td>敏感度</td></tr></tbody></table>

1_在 Tableau Cloud 2023 年 3 月/Server 2023.1 及更早版本中，敏感資料標籤使用資料品質警告類別。_

從 Tableau Cloud 2023 年十月和 Tableau Server 2023.3 開始，管理員可以使用「資料標籤」頁面上的標籤管理器或 REST API 自訂內建標籤或建立新的標籤名稱和類別。（自 2023 年 6 月起，Tableau Cloud 管理員可以使用 REST API 修改一些內建標籤並在某些類別中新增其他標籤。）有關詳情，請參閱[管理資料標籤](https://help.tableau.com/current/server-linux/zh-tw/dm_labels_manage.htm)。

## 標籤類別

標籤的類別會影響標籤的顯示位置和方式、是否顯示在下游資產上以及哪些部分是可自訂的等。

### 認證

在具有多個發佈者和大量資產的自助環境中，可能很難找到建議的內容。可使用認證將資產標記為受信任，並且資產會在 Tableau 的不同位置顯示徽章。完整資訊請參閱[使用認證來幫助使用者尋找受信任的資料](https://help.tableau.com/current/server-linux/zh-tw/datasource_certified.htm)。

### 缺少資料品質警告

確定有問題的資料對於與使用者建立信任非常重要。資料品質警告允許您標記存在已知問題的資料資產。將資料品質警告附加到資產後，該資產以及使用該資產的任何下游資產上都會顯示警告，從而使資料使用者意識到來源資料的問題。例如，如果您將資料庫表標記為已棄用，則查看基於該表的工作簿的使用者可能會看到警告。

此外，當資料擷取刷新或流程執行失敗時，可以自動設定資料品質警告，並在成功時再次移除。使用資料標籤頁面或 REST API，管理員可以建立新的自訂資料品質警告標籤，為使用者可以選擇的警告新增細微差別和特異性。有關詳情，請參閱[設定資料品質警告](https://help.tableau.com/current/server-linux/zh-tw/dm_dqw.htm)。

### 敏感度標籤

有些資料需要以不同的方式處理。可以使用 Sensitivity 標籤將資料敏感度資訊轉發給該資料的使用者。將資產標記為敏感時，瀏覽 Tableau Cloud 的使用者會看到該資產以及使用該資產的任何下游資產上的徽章。例如，若您將資料表欄標記為敏感，則基於該資料表製作新工作簿的使用者可能會看到警告。此外，使用資料標籤頁面或 REST API，管理員可以建立自訂敏感度標籤，為使用者在使用敏感度標籤時可以選擇的分類範圍新增細微差別和特異性。

附註：敏感度標籤在 Tableau Cloud 2023 年 6 月和 Tableau Server 2023.3 中引入。早期版本的 Tableau Cloud 和 Tableau Server 透過「敏感資料」資料品質警告來傳遞資料敏感度，而不是使用專用的敏感度類別。

有關完整資訊，請參閱 [敏感度標籤](https://help.tableau.com/current/server-linux/zh-tw/dm_labels_sensitivity.htm)。

### 自訂標籤類別

有時，您需要以認證、資料品質警告或敏感度標籤未涵蓋的方式對資料進行分類。使用管理員定義的自訂類別，您可以使用標籤以組織認為合適的任何方式對資產進行分類。例如，您組織中的管理員可能會建立一個名為「部門」的類別，其中包含銷售、行銷和其他部門的標籤，準備好套用於站台上的資產。有關詳情，請參閱[具有自訂類別的標籤](https://help.tableau.com/current/server-linux/zh-tw/dm_labels_custom_categories.htm)。

注意：Tableau Cloud 2023 年 10 月和 Tableau Server 2023.3 發佈管理員透過標籤管理器建立標籤名稱和類別的功能。Tableau Cloud 管理員可以在 2023 年 6 月以更有限的方式使用 REST API 建立具有內建類別的自訂標籤名稱。

## 資料標籤出現的位置

資料標籤會出現在多個位置，例如

- 資產頁面的頂部（工作簿、資料來源、資料表等）  
    ![資產頁面上的標籤](/tableau/current/zh-tw/server-linux/zh-tw/Img/dm_label_labels_masthead.png)
- 資產清單（探索頁面、外部資產頁面等）  
    ![資產頁面上的標籤](/tableau/current/zh-tw/server-linux/zh-tw/Img/dm_label_labels_list_view.png)
- Desktop 資料窗格  
    ![Desktop 資料窗格中的標籤](/tableau/current/zh-tw/server-linux/zh-tw/Img/dm_label_labels_desktop_data_pane.png)
- Web 製作目錄詳細資料視窗  
    ![Web 製作目錄詳細資料中的標籤](/tableau/current/zh-tw/server-linux/zh-tw/Img/dm_label_labels_web_authoring_catalog_details.png)
- 資料詳細資訊窗格  
    ![「資料詳細資訊」窗格中的標籤](/tableau/current/zh-tw/server-linux/zh-tw/Img/dm_label_labels_data_details_pane.png)

顏色表示標籤的類別和可見度等級：

- **綠色**表示該資產已認證
- **藍色**表示標準可見度品質警告
- **黃色**表示高可見度品質警告
- **灰色**表示標準可見度敏感度標籤或具有自訂類別的標籤
- **紫色**表示高可見度敏感度標籤

選取標籤徽章，以查看資產上該類別標籤的詳細資訊。對於品質警告標籤和敏感度標籤，詳細資訊將包括從上游資產繼承的標籤。若您正在檢查表上的品質警告標籤或敏感度標籤，詳細資訊將包括下游欄上的標籤。若要前往相關資產的頁面，請進行選取。認證標籤和自訂類別標籤不是繼承自上游資產。

每個標籤類別都有一個指示器，無論資產上有多少或資產繼承多少該類別的標籤。如果指示器所代表的一個或多個標籤是高可見度標籤，則該指示器會被著色以實現高可見度。例如，假設某表中有一個標準可見度品質警告，並且該表的上游資料庫上有一個高可見度品質警告。您會看到一個黃色品質警告 (2) 指示器，因為該指示器代表兩個品質警告，其中之一是高可見性品質警告。

![帶有標籤並由其繼承的資產](/tableau/current/zh-tw/server-linux/zh-tw/Img/dm_label_labels_on_asset_and_inherited.png)

影響檢視和 Web 製作工作階段的高可見性品質警告和高可見性敏感度標籤會導致顯示通知。

![高可見性敏感度標籤通知](/tableau/current/zh-tw/server-linux/zh-tw/Img/dm_label_sensitivity_hv_alert.png)

這些通知會告知使用者需要小心處理他們看到的資料。選取「開啟資料詳細資訊」連結會顯示有關影響資料之標籤的更多資訊。

## 資料標籤對話方塊

從 Tableau Cloud 2024 年 2 月以及 Tableau Server 2024.2 開始，可以使用合併的「資料標籤」 對話方塊新增、移除與修改資產上的資料標籤。（資料提取重新整理監控和流程重新整理監控仍然透過單獨的對話方塊進行控制。）

若要開啟資產的「資料標籤」對話方塊，請選取資產旁的動作 (...) 功能表，然後選取「資料標籤」。選擇「認證」、「資料品質警告」、「敏感度標籤」或「所有標籤」，以開啟「資料標籤」對話方塊，並顯示對應的索引標籤。

![資料標籤對話方塊](/tableau/current/zh-tw/server-linux/zh-tw/Img/dm_label_data_labels_dialog.png)

對話方塊左側的垂直索引標籤對應資料標籤類別，但清單頂部的「所有標籤」和「選定標籤」索引標籤除外。

- 「所有標籤」索引標籤會列出站台所有類別的所有資料標籤。檢查為資產選取的每個標籤。這包括開啟對話方塊時為資產選取的資料標籤，以及此後選取的任何標籤。
- 這個「選取的標籤」索引標籤列出了已為資產選取的所有資料標籤。這包括開啟對話方塊時為資產選取的資料標籤，以及此後選取的任何標籤。
- 其他索引標籤對應資料標籤類別。這些索引標籤可列出與該類別關聯的所有資料標籤。檢查為資產選取的每個標籤。這包括開啟對話方塊時為資產選取的資料標籤，以及此後選取的任何標籤。

對話方塊頂部的搜尋列會傳回與您提供的搜尋字詞相符的資料標籤。您可以從結果中選取或取消選取所需的任何標籤。

要變更資產的資料標籤：

1. 使用搜尋列或垂直索引標籤巡覽至標籤以尋找標籤。
2. 要在資產中新增資料標籤，請選取其旁邊的方塊。
3. 選取可見性層級（若適用）和訊息（若需要）。
4. 要從資產中移除資料標籤，請取消選取其旁邊的方塊。
5. 重複這些步驟新增、移除或修改資產的更多標籤
6. 要將變更提交到資產的資料標籤並關閉對話方塊，請按一下「儲存」。或者，如果要放棄開啟對話方塊後的所有變更，請按一下「取消」並確認要放棄變更。

附註：選取資料標籤而不是其旁邊的核取方塊將顯示有關標籤的詳細資訊，而不變更核取方塊的狀態。此動作對於查看標籤描述或變更訊息而不變更資產上標籤的狀態非常有用。

合併的資料標籤對話方塊在 Tableau Server 中不可用。

有關特定類別標籤的詳細資訊，請參閱相應的主題：

- [使用認證來幫助使用者尋找受信任的資料](https://help.tableau.com/current/server-linux/zh-tw/datasource_certified.htm)
- [設定資料品質警告](https://help.tableau.com/current/server-linux/zh-tw/dm_dqw.htm#dm_dqw)
- [敏感度標籤](https://help.tableau.com/current/server-linux/zh-tw/dm_labels_sensitivity.htm)
- [具有自訂類別的標籤](https://help.tableau.com/current/server-linux/zh-tw/dm_labels_custom_categories.htm)

## 與資產上的資料標籤交互所需的權限

檢視、新增、更新和刪除資產標籤所需的權限如下：

- 要檢視資料標籤，您必須擁有讀取關聯資產的權限。
- 要新增、更新或刪除 certification 標籤以外的資料標籤，必須擁有 寫如相關資產的權限。
- 要新增、更新或刪除 certification 標籤，您必須是管理員，或者必須是資產所在專案的專案負責人或產品擁有者。
- 新增、更新或刪除_不是_在專案中的外部資產 certification 標籤，則必須擁有 變更權限相關資產的權限。

## 資料標記與標籤的比較

Tableau Cloud 和 Tableau Server 還提供另一種資產分類解決方案：標記。資料標籤和標記有顯著的區別：

<table class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><td><strong>區域</strong></td><td><strong>資料標籤</strong></td><td><strong>標記</strong></td></tr><tr><td>結構與控制</td><td>管理員控制資料標籤的範圍</td><td>對使用者新增的標籤範圍沒有管理控制</td></tr><tr><td>權限</td><td>新增/更新/移除資料標籤的功能透過資產權限進行控制</td><td>Explorer 與 Creator 可以標記他們可以檢視的任何資產</td></tr><tr><td>外觀</td><td>資料標籤圖示易於查看，並按類別和可見性級別進行顏色編碼</td><td>標記出現的位置比資料標籤少，且沒有圖像</td></tr><tr><td>繼承</td><td>下游資產上顯示一些資料標籤（例如 warning 和 sensitivity 標籤）</td><td>無繼承權</td></tr><tr><td>搜尋/篩選</td><td>認證和品質警告可以在某些資產清單中用作篩選器</td><td>搜尋結果會傳回具有相符標記的資產，並且標記可以在某些資產清單中用作篩選器</td></tr><tr><td>可存取 API</td><td>可以透過 REST API 和中繼資料 API 進行存取</td><td>可以透過 REST API 和中繼資料 API 進行存取</td></tr><tr><td>授權要求</td><td>需要 <span class="mc-variable Variables.DM_sku variable">資料管理</span> 授權（已發佈資料來源的認證除外）</td><td>無授權要求</td></tr><tr><td>使用</td><td>結構化分類側重於提供可以影響使用者對資料使用的重要資訊</td><td>開放式資產分類方法</td></tr></tbody></table>

有關標記的更多資訊，請參閱 Tableau Desktop 和 Web 製作説明中的[使用標記](https://help.tableau.com/current/pro/desktop/zh-tw/tags.htm)。

## 此區段的其他文章