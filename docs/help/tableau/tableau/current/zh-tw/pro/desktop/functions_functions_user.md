---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d77d4cbb3e2ca64b7bd5879aba0a786f49e86301a562d72c57b9e92c98b79628
title: 使用者函數
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/functions_functions_user.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/functions_functions_user.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3a20177bcfcae811b6d425e02c4fec78d360d5106e26b7c141040969815d2ada
description: Reference for user functions used to build user filters and row-level security.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[跳至主要內容](#main-content)

# 使用者函數

本文介紹 Tableau 中的使用者函數及其用途。它還使用範例來演示如何建立使用者計算。

## 為何使用使用者函數

使用者函數可用於建立使用者篩選器或列層級安全篩選器，這些篩選器會影響發佈到 Tableau Server 或 Tableau Cloud 的視覺效果，使得只有特定人員才能看到您的視覺效果。

舉例來說，如果您有一個發佈到 Tableau Server 或 Tableau Cloud 的視覺效果，該視覺效果顯示部門中每名員工的銷售業績。您可能希望只允許員工在存取該視覺效果時查看自己的銷售數字。

在這種情況下，您可以使用 ISMEMBEROF 函數建立一個欄位，如果登入到伺服器的人員的使用者名是（伺服器上）指定組（例如， \[Managers\] 組）的成員，則該欄位返回 true。然後，當您使用此計算欄位篩選檢視時，只有屬於該組的人員才能看到資料。

本例中的計算可能如下所示：

ISMEMBEROF('Managers')

附註：若您的群組或使用者名稱包含某些非英數字元，在使用函數時，必須對特殊字元使用 HTML URL 編碼。

某些特殊字元無需 HTML URL 編碼，例如底線、括號和驚嘆號。 `_ ( ) !` 許多其他字元必須進行編碼。

例如，函數 `ISMEMBEROF("USERS+")` 需要寫作 `ISMEMBEROF("USERS%2B")`，因為「%2B」是「+」符號的 HTML URL 編碼。有關 HTML URL 編碼的詳情，請參閱 W3schools Web Developer 網站的 [HTML URL編碼參考](https://www.w3schools.com/tags/ref_urlencode.asp)。

### 控制和自訂資料存取的使用者屬性函數

在 Tableau 的使用者函數中，有一個稱為使用者屬性函數的函數子集可用於根據存取內容的人員來隱藏或顯示資料。若要讓使用者屬性函數功能運作，必須在執行階段將使用者屬性傳遞給 Tableau，以此作為驗證工作流程的一部分。

製作時的注意事項：

- 使用者屬性函數可以包含在 Tableau Desktop、Tableau Cloud 或 Tableau Server 中製作的內容中。
- Tableau Cloud 和 Tableau Server 上支援透過 OIDC 或 SAML 單一登入 (SSO) 工作流程存取的內容中的使用者屬性函數。
- 在 Tableau Desktop、Tableau Cloud 或 Tableau Server 中製作時，無法預覽使用這些函數的內容。使用者屬性函數將傳回 NULL 或 FALSE 值。為確保使用者屬性函數按預期運作，我們建議您在提供內容後進行檢閱。有關包含這些使用者函數的工作流程的更多資訊，請參閱 [Tableau 內嵌 API v3](https://help.tableau.com/current/api/embedding_api/zh-tw/docs/embedding_api_user_attributes.html) 說明、Tableau Cloud [OIDC](https://help.tableau.com/current/online/zh-tw/openid_auth_server_config.htm#user_attributes) 或 [SAML](https://help.tableau.com/current/online/zh-tw/saml_config_site.htm#user_attributes) 主題，或 Tableau Server [OIDC](https://help.tableau.com/current/server/zh-tw/openid_auth_requirements.htm#user_attributes) 或 [SAML](https://help.tableau.com/current/server/zh-tw/config_saml.htm#user_attributes) 主題。
- 使用者屬性函數不能用於依賴 Tableau Bridge 的工作流程。

#### 工作流程 1：內嵌工作流程（使用 Tableau 已連線應用程式或統一存取權杖的 JWT）

內嵌內容中的使用者屬性函數（USERATTRIBUTE 和 USERATTRIBUTEINCLUDES）可以透過以下方式在 JSON Web 權杖 (JWT)中傳遞的使用者屬性來啟用：

- 在Tableau Cloud 上的 [Tableau 已連線應用程式](https://help.tableau.com/current/online/zh-tw/connected_apps.htm)
- Tableau Server 2025.1 及更高版本上的 [Tableau 已連線應用程式](https://help.tableau.com/current/online/zh-tw/connected_apps.htm)
- 從 2025 年 12 月開始 Tableau Cloud 上的[統一存取權杖](https://help.tableau.com/current/api/cloud-manager/zh-tw/docs/unified_access_tokens.html)

使用者屬性透過 JWT 傳遞時，使用這些函數製作的內嵌內容可以控制和自訂向使用者顯示的資料。

**附註：**

- 請查看 [Tableau 內嵌 API v3](https://help.tableau.com/current/api/embedding_api/zh-tw/docs/embedding_api_user_attributes.html#known-issues) 說明，以瞭解可能影響工作流程的_已知問題_和_限制_。
- 要讓使用者屬性可用：
    
    - 在 Tableau Cloud 中，站台管理員必須 1) 啟用在驗證工作流程中控制使用者存取設定；2) 使用 JWT 中的使用者屬性宣告值設定已連線應用程式或統一存取權杖；3) 內容作者必須建立使用者屬性函數（USERATTRIBUTE 或 USERATTRIBUTEINCLUDES）。
    - 在 Tableau Server 中，伺服器管理員必須 1) 使用 Tableau REST API 透過[更新站台](https://help.tableau.com/current/api/rest_api/zh-tw/REST/rest_api_ref_site.htm#update_site)方法啟用使用者屬性功能，並選擇性地啟用 [features.VizDataServiceClientEnable](https://help.tableau.com/current/server/zh-tw/cli_configuration-set_tsm.htm#uaf) TSM 選項；2) 使用 JWT 中的使用者屬性宣告值設定已連線應用程式；3) 內容作者必須建立[使用者屬性函數](https://help.tableau.com/current/pro/desktop/zh-tw/functions_functions_user.htm#user_attributes)。
        
        有關更多資訊，請檢閱 Tableau 內嵌 API v3 說明中的[使用使用者屬性自訂和控制資料存取](https://help.tableau.com/current/api/embedding_api/zh-tw/docs/embedding_api_user_attributes.html)。

#### 工作流程 2：使用直接 SAML 或 OIDC 登入的內容工作流程

除了上述內嵌工作流程之外，使用者屬性函數功能會擴充到其他內嵌和非內嵌工作流程。若使用者設定為使用 OIDC 或 SAML SSO 登入，則可以透過 OIDC 宣告或 SAML 斷言中傳遞的使用者屬性來啟用內容中的使用者屬性函數，這些屬性會在使用者登入以存取內容時進行擷取。屬性透過宣告或斷言傳遞時，使用這些函數（USERATTRIBUTE 和 USERATTRIBUTEINCLUDES）製作的內容可以控制和自訂向使用者顯示的資料。

**附註：**

- 有關可能影響工作流程的已知問題和限制，請參閱 Tableau Cloud [OIDC](https://help.tableau.com/current/online/zh-tw/openid_auth_server_config.htm#user_attributes_known_issues) 或 [SAML](https://help.tableau.com/current/online/zh-tw/saml_config_site.htm#user_attributes_known_issues) 主題，或 Tableau Server [OIDC](https://help.tableau.com/current/server/zh-tw/openid_auth_requirements.htm#user_attributes) 或 [SAML](https://help.tableau.com/current/server/zh-tw/config_saml.htm#user_attributes) 主題（從 Tableau Server 2026.2 開始）。
- 若要讓使用者屬性運作，管理員必須在 OIDC 宣告或 SAML 斷言中包含使用者屬性，且內容作者必須建立使用者屬性函數（USERATTRIBUTE 或 USERATTRIBUTEINCLUDES）。

## Tableau 提供的使用者函數

### FULLNAME( )

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>FULLNAME( )</code></td></tr><tr><td>輸出</td><td>字串</td></tr><tr><td>定義</td><td><p>返回目前使用者的全名。</p></td></tr><tr><td>範例</td><td><pre>FULLNAME( )</pre><p>這樣會傳回已登入的使用者的全名，例如「Hamlin Myrer」。</p><pre xml:space="preserve">[Manager] = FULLNAME( )</pre><p>如果經理「Hamlin Myrer」已登入，則僅檢視中的「經理」欄位包含「Hamlin Myrer」時，此範例才會傳回 TRUE。</p></td></tr><tr><td>說明</td><td><p>此函數會檢查：</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 和 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>：已登入的使用者的全名</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>：使用者的本機或網路全名</li></ul><p><b>使用者篩選器</b></p><p>用作篩選器時，計算欄位（例如 <code>[Username field] = FULLNAME( )</code>）可用於建立使用者篩選器，該篩選器僅顯示與登入伺服器的人員相關的資料。</p></td></tr></tbody></table>

### ISFULLNAME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>ISFULLNAME("User Full Name")</code></td></tr><tr><td>輸出</td><td>布林值</td></tr><tr><td>定義</td><td><p>如果目前使用者的全名與指定的全名相符，傳回 <code>TRUE</code>；如果不相符，則傳回 <code>FALSE</code>。</p></td></tr><tr><td>範例</td><td><pre>ISFULLNAME("Hamlin Myrer")</pre></td></tr><tr><td>說明</td><td><p><code>&lt;"User Full Name"&gt;</code> 引數必須為文字字串，而不是欄位。</p><p>此函數會檢查：</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 和 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>：登入使用者的全名</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>：使用者的本機或網路全名</li></ul></td></tr></tbody></table>

### ISMEMBEROF

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>ISMEMBEROF("Group Name")</code></td></tr><tr><td>輸出</td><td>布林值或 NULL</td></tr><tr><td>定義</td><td><p>若目前使用 Tableau 的人員是與指定字串相符的群組的成員，則傳回 <code>TRUE</code>；若不是成員，則傳回 <code>FALSE</code>；若未登入，則傳回 <code>NULL</code>。</p></td></tr><tr><td>範例</td><td><pre>ISMEMBEROF('Superstars')</pre><pre>ISMEMBEROF('domain.lan\Sales')</pre></td></tr><tr><td>說明</td><td><p><code>&lt;"Group Full Name"&gt;</code> 引數必須為文字字串，而不是欄位。</p><p>若使用者已登入 <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 或 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>，則群組成員資格由 Tableau 群組決定。若指定字串是「All Users」，則函數將傳回 TRUE</p><p><code>ISMEMBEROF( )</code> 函數也接受 Active Directory 網域。必須使用群組名稱在計算中宣告 Active Directory 網域。</p><p>若對使用者的群組成員資格進行變更，則基於群組成員資格的資料變更會反映在具有新工作階段的工作簿或檢視中。現有工作階段將反映過時資料。</p></td></tr></tbody></table>

### ISUSERNAME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>ISUSERNAME("username")</code></td></tr><tr><td>輸出</td><td>布林值</td></tr><tr><td>定義</td><td>若目前使用者的使用者名稱與指定的使用者名稱相符，則傳回 <code>TRUE</code>；若不相符，則傳回 <code>FALSE</code>。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">ISUSERNAME("hmyrer")</pre></td></tr><tr><td>說明</td><td><p><code>&lt;"username"&gt;</code> 引數必須為文字字串，而不是欄位。</p><p>此函數會檢查：</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 和 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>：登入使用者的使用者名稱</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>：使用者的本機或網路使用者名稱</li></ul></td></tr></tbody></table>

### USERDOMAIN( )

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>USERDOMAIN(&nbsp;)</code></td></tr><tr><td>輸出</td><td>字串</td></tr><tr><td>定義</td><td>傳回目前使用者的網域。</td></tr><tr><td>說明</td><td><p>此函數會檢查：</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 和 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>：登入使用者的使用者網域</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>：本機網域（若使用者位於網域上）</li></ul></td></tr></tbody></table>

### USERNAME( )

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>USERNAME( )</code></td></tr><tr><td>輸出</td><td>字串</td></tr><tr><td>定義</td><td>返回目前使用者的使用者名。</td></tr><tr><td>範例</td><td><pre xml:space="preserve">USERNAME( )</pre><p>此函數會傳回登入使用者的使用者名稱，例如「hmyrer」。</p><pre xml:space="preserve">[Manager] = USERNAME( )</pre><p>若經理「hmyrer」已登入，則僅當檢視中的「經理」欄位包含「hmyrer」時，此範例才會傳回 TRUE。</p></td></tr><tr><td>說明</td><td><p>此函數會檢查：</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 和 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>：登入使用者的使用者名稱</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>：使用者的本機或網路使用者名稱</li></ul><p><b>使用者篩選器</b></p><p>用作篩選器時，計算欄位（例如 <code>[Username field] = USERNAME( )</code>）可用於建立使用者篩選器，該篩選器僅顯示與登入伺服器的人員相關的資料。</p></td></tr></tbody></table>

### USERATTRIBUTE

**附註**：使用此功能前，請參閱 [控制和自訂資料存取的使用者屬性函數](#user_attributes)。有關詳細資訊，視您的工作流程而定，請參閱內嵌 API v3 說明中的 [驗證和內嵌檢視](https://help.tableau.com/current/api/embedding_api/zh-tw/docs/embedding_api_auth.html) 、Tableau Cloud [OIDC](https://help.tableau.com/current/online/zh-tw/openid_auth_server_config.htm#user_attributes) 或 [SAML](https://help.tableau.com/current/online/zh-tw/saml_config_site.htm#user_attributes) 主題或 Tableau Server [OIDC](https://help.tableau.com/current/server/zh-tw/openid_auth_requirements.htm#user_attributes) 或 [SAML](https://help.tableau.com/current/server/zh-tw/config_saml.htm#user_attributes) 主題。

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>USERATTRIBUTE('attribute_name')</code></td></tr><tr><td>輸出</td><td>字串或 NULL</td></tr><tr><td>定義</td><td><p>如果 <code>&lt;'attribute_name'&gt;</code> 是 JWT（透過已連線應用程式、UAT、OIDC 宣告）或 SAML XML 回應的一部分，則計算傳回 <code>&lt;'attribute_name'&gt;</code> 的第一個值。</p><p>若 <code>&lt;'attribute_name'&gt;</code> 不存在，則會傳回 NULL。</p></td></tr><tr><td>範例</td><td><p>假設「Region（區域）」是包含在 JWT 或 SAML 回應中並傳遞給 Tableau 的使用者屬性。</p><p>作為工作簿作者，可以將視覺效果設定為根據指定區域篩選資料。在該篩選器中，可以參考以下計算。</p><pre xml:space="preserve">[Region] = USERATTRIBUTE("Region")</pre><p>來自西部區域的使用者 2 檢視內嵌視覺效果時，Tableau 僅顯示西部區域的適當資料。</p></td></tr><tr><td>說明</td><td>若想要 <code>&lt;'attribute_name'&gt;</code> 傳回多個值，則可以使用 <code>USERATTRIBUTEINCLUDES</code> 函數。</td></tr></tbody></table>

### USERATTRIBUTEINCLUDES

**附註**：使用此功能前，請參閱 [控制和自訂資料存取的使用者屬性函數](#user_attributes)。有關詳細資訊，視您的工作流程而定，請參閱內嵌 API v3 說明中的 [驗證和內嵌檢視](https://help.tableau.com/current/api/embedding_api/zh-tw/docs/embedding_api_auth.html) 、Tableau Cloud [OIDC](https://help.tableau.com/current/online/zh-tw/openid_auth_server_config.htm#user_attributes) 或 [SAML](https://help.tableau.com/current/online/zh-tw/saml_config_site.htm#user_attributes) 主題或 Tableau Server [OIDC](https://help.tableau.com/current/server/zh-tw/openid_auth_requirements.htm#user_attributes) 或 [SAML](https://help.tableau.com/current/server/zh-tw/config_saml.htm#user_attributes) 主題。

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>語法</td><td><code>USERATTRIBUTEINCLUDES('attribute_name', 'expected_value')</code></td></tr><tr><td>輸出</td><td>布林值</td></tr><tr><td>定義</td><td><p>若以下兩個條件均為 TRUE，則傳回 <code>TRUE</code>：</p><ul><li><code>&lt;'attribute_name'&gt;</code> 是傳遞給 Tableau 的 JWT（透過已連線應用程式、UAT、OIDC 宣告）或 SAML XML 回應的一部分</li><li><code>&lt;'attribute_name'&gt;</code> 的其中一個值等於 <code>&lt;'expected_value'&gt;</code>。</li></ul><p>否則傳回 <code>FALSE</code>。</p></td></tr><tr><td>範例</td><td><p>假設「Region（區域）」是包含在 JWT 或 SAML 回應中並傳遞給 Tableau 的使用者屬性。</p><p>作為工作簿作者，可以將視覺效果設定為根據指定區域篩選資料。在該篩選器中，可以參考以下計算。</p><pre xml:space="preserve">USERATTRIBUTEINCLUDES('Region', [Region])</pre><p>若來自西部區域的使用者 2 存取內嵌視覺效果，Tableau 將檢查 Region 使用者屬性是否與 [Region] 欄位值之一相符。若為 true，可視化會顯示適當資料。</p><p>來自北部區域的使用者 3 存取相同的視覺效果時，她無法看到任何資料，因為與 [Region] 欄位值不相符。</p></td></tr></tbody></table>

## 建立使用者計算

使用者計算直接對您在 Tableau Server 或 Tableau Cloud 上設定的使用者和群組起作用。您可以建立使用者計算來用作篩選器，以便使用者只看到與其相關的資料。

舉例來說，如果您有一個類似於如下的地圖視覺效果，其中顯示 48 個美國州的銷售額資料，則您可以建立一個使用者計算以僅顯示與每個使用者相關的地圖部分，例如區域經理的相關資料與全國經理的相關資料。（全國經理應能夠看到全國的資料，而區域經理應該只能看到他們管理的區域的資料）。

全國經理登入後會看到以下視覺效果：

![美國的填充地圖，顯示按區域劃分的總銷售額。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/userfunctions1.png)

西部區域經理登入後，將只會看到其區域的銷售額：

![美國西部的色彩編碼地圖，其中加州的銷售數量最高。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/userfunctions2.png)

若要執行所執行功能類似於此範例的使用者函數，請執行下面的步驟。

### 開始之前

若要執行此範例的步驟，您必須具有 Tableau Server 或 Tableau Cloud 的存取權限。您還必須是伺服器管理員或網站管理員。

### 步驟 1：建立使用者和群組

1. 登入到 Tableau Server 或 Tableau Cloud。
2. 在 Tableau Server 或 Tableau Cloud 中，新增以下使用者：
    
    - Sadie Pawthorne
    - Chuck Magee
    - Fred Suzuki
    - Roxanne Rodriguez
    
    有關詳情，請參閱 Tableau Server 說明中的[向網站新增使用者](http://onlinehelp.tableau.com/current/server/zh-tw/sites_addusers.htm)。
3. 建立一個名為 \[**National Managers**\] （全國經理）的新群組。
    
    有關詳情，請參閱 Tableau Server 說明中的[建立本機群組](http://onlinehelp.tableau.com/current/server/zh-tw/groups_create_local.htm)。
4. 將自己新增到 \[National Managers\] （全國經理）群組。
    
    有關詳情，請參閱 Tableau Server 說明中的[向組新增使用者](http://onlinehelp.tableau.com/current/server/zh-tw/users_add_group.htm)。

### 步驟 2：建立視覺效果

1. 開啟 Tableau Desktop，並連線到 Tableau 附帶的 **\[Sample - Superstore\]** 資料來源。
2. 在工作區的左下角，按一下 \[資料來源\] 索引標籤。
3. 在 \[資料來源\] 頁面上，從左側的 \[連線\] 窗格中，將 \[People\] （人員）工作表拖到聯接區域。
4. 按一下聯接圖示，並選取 \[左側\] 。
    
    ![建立左聯結。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/user_functions1.gif)
5. 巡覽到新工作表。
6. 在 \[**資料**\] 窗格中的 \[維度\] 下，按兩下 \[State\] （縣/市）。
    
    將建立一個地圖檢視。
7. 從 **\[資料\]** 窗格中的 \[度量\] 下，將 \[Sales\] （銷售額）拖到 \[標記\] 卡上的 \[色彩\] 。
8. 在 \[欄\] 架上，選取 \[經度\] 欄位，並按住鍵盤上的 Ctrl 鍵（在 Mac 上為 Command 鍵）複製該欄位。將副本拖到 \[欄\] 架上原始欄位的右側。
    
    ![在 Tableau 中建立雙軸地圖。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/user_functions2.gif)
9. 在 \[標記\] 卡上，按一下第二個（底部的） \[**經度**\] 索引標籤。
10. 從 **\[資料**\] 窗格中，將 \[Region\] （區域）拖到 \[標記\] 卡上的 \[顏色\] 。
    
    右側的地圖檢視將更新為新顏色。
    
    ![已套用新色彩調色盤的地圖檢視。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/user_functions3.png)
11. 在 \[標記\] 卡上，按一下標記類型下拉清單，並選取 **\[地圖\]** 。
    
    ![已選取地圖的標記卡。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/user_functions4.png)
12. 在 \[標記\] 卡上，按一下 \[**顏色**\] ，並在 \[不透明度\] 下將滑塊調整到 \[50%\] 。
13. 在 \[標記\] 卡上，按一下第一個 \[**經度**\] 索引標籤。
14. 在 \[標記\] 卡上，按一下 \[顏色\] \> \[編輯顏色\] ，然後從調色板下拉清單中選取 \[**灰色**\] 。
    
    左側的地圖檢視將更新。
    
    ![已套用新色彩調色盤的地圖檢視。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/user_functions5.png)
15. 在 \[欄\] 架上，按右鍵右側的 **\[經度\]** 欄位，並選取 \[雙軸\] 。
    
    ![已選取雙軸的欄功能表。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/user_functions7.png)

地圖如以下所示：

![已套用新欄的地圖檢視。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/user_functions6.png)

### 步驟 3：建立使用者計算

1. 選取 \[分析\] \> \[建立計算欄位\]。
2. 在開啟的計算編輯器中，執行以下操作：

- 將計算欄位命名為 \[User Filter\] （使用者篩選器）。
- 輸入以下公式：
    
    `[Regional Manager] = USERNAME() OR ISMEMBEROF("National Managers")`
    
    此計算檢查某個人員是否包括在 \[Region (People)\] （區域(人員)）欄位中，或者某個人員是否包括在 \[National Managers\] （全國經理）群組中。如果包括在其中，則該計算返回 true。
- 完成後，按一下 \[確定\]。

新的使用者計算欄位會顯示在 \[資料\] 窗格中的 \[維度\] 下。就像其他欄位一樣，您可以在一個或多個視覺效果中使用該欄位。

### 步驟 4：將使用者計算新增到 \[篩選器\] 架

1. 從 \[資料\] 窗格中的 \[維度\] 下，將 \[User Filter\] （使用者篩選器）拖到 \[篩選器\] 架。
2. 在開啟的 \[篩選器\] 對話方塊中，選取 \[True\] ，然後按一下 \[確定\] 。
    
    **附註：**如果您未登入到 Tableau Server 或 Tableau Cloud，則看不到 \[True\] 選項。在 Tableau Desktop 中，登入到 Tableau Server 或 Tableau Cloud 以將其選定。有關詳情，請參閱[從 Tableau Desktop 登入至 Tableau Server 或 Tableau Cloud](https://help.tableau.com/current/pro/desktop/zh-tw/sign_in_server.htm)。

### 步驟 5：測試計算

1. 在 Tableau Desktop 中工作區的右下角，按一下 \[篩選為使用者\] 下拉清單，並將使用者變更為 \[Sadie Pawthorne\] 。
    
    地圖將更新以僅顯示美國的西部區域，因為已在 \[People\] （人員）工作表中將 Sadie 指派到西部區域。
2. 再次選取 \[篩選為使用者\] 下拉清單，並將使用者變更為 \[Roxanne Rodriguez\] 。
    
    地圖將更新以僅顯示美國的中部區域，因為已在 \[People\] （人員）工作表中將 Roxanne 指派到中部區域。
3. 再次選取 \[篩選為使用者\] 下拉清單，並將使用者變更為 \[Chuck Magee\] 。
    
    地圖將更新以僅顯示美國的東部區域，因為已在 \[People\] （人員）工作表中將 Chuck 指派到東部區域。
4. 再次選取 \[篩選為使用者\] 下拉清單，並將使用者變更為 \[Fred Suzuki\] 。
    
    地圖將更新以僅顯示美國的南部區域，因為已在 \[People\] （人員）工作表中將 Fred 指派到南部區域。
5. 再次選取 \[篩選為使用者\] 下拉清單，並將使用者變更回您自己。
    
    地圖將更新為顯示所有資料，因為您是伺服器上 \[National Managers\] （全國經理）群組的成員。

當您將檢視發佈到 Tableau Server 或 Tableau Cloud 時，此視覺效果為將保留。未列在 \[National Managers\] （全國經理）群組中或 \[Sample Superstore\] 資料來源的 \[People\] （人員）工作表中的使用者只會看到空白視覺效果。

## 另請參閱

[Tableau 中的函數](https://help.tableau.com/current/pro/desktop/zh-tw/functions.htm)

[Tableau 函數（按類別）](https://help.tableau.com/current/pro/desktop/zh-tw/functions_all_categories.htm)

[Tableau 函數（按字母順序）](https://help.tableau.com/current/pro/desktop/zh-tw/functions_all_alphabetical.htm)