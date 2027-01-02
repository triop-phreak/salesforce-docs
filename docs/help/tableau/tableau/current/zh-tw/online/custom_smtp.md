---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: edbd6a9c3492a4d1304108882e5047128a9cd92a212cc6b2cb451962746e25f9
title: 使用自訂 SMTP 伺服器傳送電子郵件通知
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/custom_smtp.md
canonical_url: https://help.tableau.com/current/online/zh-tw/custom_smtp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a0446feae9b6ee5c3d6db9e3e52c1c22af2da2ce6de7884661046b0381eef29b
description: Route Tableau Cloud email notifications through your own custom SMTP server.
---
[跳至主要內容](#main-content)

# 使用自訂 SMTP 伺服器傳送電子郵件通知

使用者訂閱工作簿和檢視或接收資料驅動通知時，Tableau Cloud 會傳送電子郵件通知。預設情況下，這些電子郵件來自內建的 Tableau 電子郵件伺服器 (`@cloudmail.tableau.com`)。

您可以更新此設定，以透過您自己的簡易郵件傳輸通訊協定 (SMTP) 伺服器路由電子郵件。使用自訂伺服器，通知會來自您的網域，並且訂閱附件最大可達 10 MB，而不是預設的 2 MB。Tableau Cloud 支援基本驗證和適用於 Microsoft SMTP 的 OAuth 2.0。

## 必要條件

在使用自訂郵件伺服器之前，請確認您具有對站台的站台管理員存取權限。您組織的電子郵件閘道和垃圾郵件篩選器必須允許來自您在站台設定中設定的特定網域和寄件者值的電子郵件。

您的網路還必須允許來自這些專用 Tableau Cloud IP 位址的輸入流量：

- `155.226.128.24/32`
- `155.226.128.25/32`
- `155.226.128.26/32`

根據您的驗證方法，收集所需的資訊：

### 基本驗證要求

- **SMTP 伺服器位址。**例如，`mail.example.com`。
- **連接埠號碼。**使用連接埠 `587` 進行安全傳遞。
- **使用者名稱和密碼。**這是傳送信箱帳戶的身分。

### 適用於 Microsoft SMTP 的 OAuth 2.0 要求

- **SMTP 伺服器位址。**通常為 `smtp.office365.com`。
- **連接埠號碼。**使用連接埠 `587` 進行安全傳遞。
- **Microsoft Entra 應用程式認證和 API 權限。**您需要 `Tenant ID`、`Client ID` 和 `Client Secret`。Microsoft 管理員必須在 Microsoft Entra 管理中心註冊應用程式，並指派 SMTP 存取所需的特定郵件權限。若您的團隊尚未進行這些設定，請參閱 Microsoft Learn 上的[使用 OAuth 對 IMAP、POP 或 SMTP 應用程式進行驗證](https://help.tableau.com/current/online/zh-tw/%3Chttps://learn.microsoft.com/zh-tw/exchange/client-developer/legacy-protocols/how-to-authenticate-an-imap-pop-smtp-application-by-using-oauth#add-the- pop-imap-or-smtp-permissions-to-your-microsoft-entra-application>)，以瞭解確切的權限指派步驟。

**附註：**這些要求反映的是協力廠商應用程式的要求，可能會在未經我們知曉的情況下發生變更。若欄位名稱或標籤與 Microsoft Entra 管理中心不相符，請參閱 Microsoft 的文件。

## 在 Tableau Cloud 中設定自訂 SMTP 設定

若要為站台使用自訂 SMTP 伺服器：

1. 以站台管理員身分登入 Tableau Cloud 站台。
2. 在瀏覽窗格中，選取設定。
3. 在一般索引標籤上，捲動至自訂電子郵件通知部分。
4. 選取使用 SMTP 伺服器（連結指向您設定的網域）選項。
5. 在 SMTP 伺服器位址欄位中輸入您的郵件伺服器位址。
6. 在連接埠號碼欄位中輸入您的網路連接埠。
7. 為SMTP 驗證方法選取以下選項之一：
    
    - **基本驗證：**輸入郵件帳戶的使用者名稱和密碼。
    - **適用於 Microsoft SMTP 的 OAuth 2.0：**輸入您的 Microsoft 租用戶、用戶端 ID 和用戶端密碼值，這些值應與 Microsoft Entra 管理中心中顯示的內容完全一致。
8. 在用於連結的網域欄位中輸入您想要 Tableau Cloud 用於瀏覽超連結的網域名稱。
9. 輸入電子郵件寄件者名稱和電子郵件本機名稱或電子郵件地址，以自訂通知的「寄件者」行。
10. 若要包含返回 Tableau Cloud 的連結，選取在通知電子郵件中包含連結核取方塊。始終包含取消訂閱連結。
11. 選取「儲存」。

## SMTP 欄位參考

使用此表可將您的郵件設定對應到 Tableau Cloud 中的欄位：

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 30%;"><col style="width: 70%;"><col></colgroup><tbody><tr><th>欄位名稱</th><th>描述</th></tr><tr><td>SMTP 伺服器位址</td><td>輸出郵件伺服器的位址。例如，<code>smtp.office365.com</code>。</td></tr><tr><td>連接埠號碼</td><td>伺服器用於安全郵件的網路連接埠。</td></tr><tr><td>SMTP 驗證方法</td><td>信箱的安全性類型。<span class="uicontrol">基本驗證</span>，或<span class="uicontrol">適用於 Microsoft SMTP 的 OAuth 2.0</span>。</td></tr><tr><td>租用戶</td><td>Microsoft 應用程式註冊的租用戶 ID。此欄位僅針對 OAuth 2.0 顯示。</td></tr><tr><td>用戶端 ID</td><td>Microsoft 應用程式註冊的應用程式 ID。此欄位僅針對 OAuth 2.0 顯示。</td></tr><tr><td>用戶端密碼</td><td>為 Microsoft 應用程式註冊產生的密碼值，也稱為應用程式密碼。此欄位僅針對 OAuth 2.0 顯示。</td></tr><tr><td>用於連結的網域</td><td>網域名稱 <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 會新增至電子郵件內的巡覽連結。</td></tr><tr><td>電子郵件寄件者名稱</td><td>使用者在收件匣的「寄件者」行中看到的名稱。例如，<code>Internal Analytics Alerts</code>。</td></tr><tr><td>電子郵件本機名稱或電子郵件地址</td><td>傳送訊息的電子郵件地址，例如 <code>no-reply@yourdomain.com</code>。</td></tr><tr><td>在通知電子郵件中包含連結</td><td>將連結新增回電子郵件文字內檢視的選項。始終包含取消訂閱連結。</td></tr></tbody></table>

## 還原為預設 Tableau 電子郵件伺服器

若要停止使用自訂 SMTP 設定，請在站台設定中選取預設 Tableau 電子郵件伺服器選項。

確認組織的安全性原則允許來自這些位址的流量，以避免使用者帳戶被封鎖和傳遞失敗：

- **預設網域：** `@cloudmail.tableau.com`
- **預設 IP 位址：** `54.240.86.205`、`54.240.86.204`、`54.240.119.142` 和 `54.240.119.141`

## 自訂 SMTP 連線疑難排解

### 電子郵件附件遺失或不完整

自訂 SMTP 伺服器支援最大 10 MB 的訂閱附件。若工作簿超過此大小，Tableau Cloud 會嘗試傳送部分附件。若附件仍然太大而無法傳遞，訂閱者會收到錯誤通知。

### 電子郵件停止傳送

若您的自訂 SMTP 帳戶密碼發生變更或您的 Microsoft 用戶端密碼過期，則驗證交握會失敗，並且 Tableau Cloud 會停止傳送通知。為防止服務中斷，請定期檢閱認證生命週期。