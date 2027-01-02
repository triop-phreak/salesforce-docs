---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 597cebc55a7914ca8a08ba90e2ebfbca2deb1ffc6aa3fbb34eefcee84e27cfce
title: 雲端中的安全性
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/to_security.md
canonical_url: https://help.tableau.com/current/online/zh-tw/to_security.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b6036f66fb3ba03f80d5b8df35d85c522af1ce0c71a63ba999a181b22c8c2a22
description: Overview of security features in Tableau Cloud.
---
[跳至主要內容](#main-content)

# 雲端中的安全性

Tableau 深知資料是組織擁有的最具戰略意義的資產之一。我們將保證客戶資料的安全性和保密性視為我們的頭等大事。Tableau 企業級安全功能可管理運營安全性、使用者安全性、應用程式安全性、網路安全性和資料安全性。

若要瞭解詳情，請參閱 Tableau 網站 ([https://www.tableau.com](https://www.tableau.com/zh-tw/)) 上的以下資源：

- [Tableau Cloud 的雲端安全性](http://www.tableau.com/zh-tw/learn/whitepapers/tableau-online-security-cloud)白皮書。
- [Tableau Cloud 提示：向雲端發佈資料時的安全檢查表](https://www.tableau.com/zh-tw/about/blog/2016/3/tableau-online-tips-4-things-consider-when-publishing-data-cloud-51950)

如果使用 TableauID 認證登入到 Tableau Cloud，則也可以使用這些認證登入到 Tableau 網站。

## 運營安全性

Tableau Cloud 基礎架構託管在符合 SAS-70 標準的資料中心中，可對客戶資料進行諸多控制和保護。

您的資料屬於您本人，即使存儲在 Tableau Cloud 中也是如此。只有您的授權使用者才有權存取存儲在 Tableau Cloud 中的資料或工作簿 — Tableau 員工及其他 Tableau 客戶無權存取。

Tableau 可以存取與系統利用率、帳戶狀態和效能相關的指標，並且可以監視這些指標。

## 使用者安全性

唯一擁有您站台與內容存取權限的人員是站台管理員或雲端管理員明確新增的使用者。如果在您的系統不再為某個使用者授權，只需移除其使用者帳戶即可撤銷其對 Tableau Cloud 以及您儲存在那裡內容的存取權限。

Tableau Cloud 強制實施 2 小時的閒置使用者工作階段逾時。即，如果在 2 小時內未使用 Tableau Cloud，使用者需要重新驗證。閒置工作階段逾時值是一項系統設定，無法修改。

### Tableau 帳戶

Tableau 帳戶可對 Tableau 的網站和服務提供安全、統一的驗證。

Tableau 帳戶的一些安全功能包括：

- 由 HTTPS 提供保護的使用者登入。
- 在失敗的登入嘗試重複幾次後帳戶鎖定一段時間。
- 透過使用者電子郵件驗證帳戶以證明身分。
- 使用加密保護儲存密碼。Tableau 員工和承包商無法存取純文字密碼。
- 可以為使用 Tableau 驗證的帳戶啟用多因素驗證 (MFA)。

Tableau Cloud 站台管理員與雲端管理員可以選擇使用組織的身分識別提供者以增加使用者控制力和便利性。如需詳細資訊，請參閱[驗證](https://help.tableau.com/current/online/zh-tw/security_auth.htm)與 [Tableau Cloud Manager 驗證](https://help.tableau.com/current/online/zh-tw/cloud_manager_auth.htm)。

### 角色和權限

角色是一組應用於專案、工作簿、檢視或資料來源以管理使用者交互的權限。適用於每個資產的特定權限有多種：檢視、建立、編輯、修改、刪除等。

## 網路安全

**重要資訊：**從 2025.2 (Tableau Desktop)、2025.3 (Tableau Server) 以及 2025 年 6 月 (Tableau Cloud) 開始，Tableau 採用 OpenSSL 3.4.x 和 2 級安全性。2 級安全要求 2048 位或更長的密鑰。所有現有 1 級安全密錀將無法工作，而您需要產生並部署一個新密錀對。如果已根據建議產生至少 2048 位長的密錀，則無需採取任何動作。有關詳情，請請參閱伺服器說明中的 [產生 SSL 密錀](https://help.tableau.com/current/server/zh-tw/ssl_cert_create.htm#generate-a-key)，。

使用者與 Tableau Cloud 之間的所有通訊都使用 SSL 加密以實現安全的資料傳輸。Tableau Cloud 支援 TLS 1.2和更高版本。有關 TLS 支援的詳細資訊，請參閱 [Tableau 社群](https://community.tableau.com/s/question/0D54T00000C5Q4mSAF/important-as-of-january-18th-2019-tableau-online-will-only-support-encrypted-connections-over-tls-12)。各種加密技術能確保瀏覽器與伺服器層以及存放庫間來回傳輸的安全性。此外，在遷移到 Salesforce 後，Tableau Cloud 不再支援 HTTP/1.0 [超力量](https://help.salesforce.com/s/articleView?id=000388902&type=1)；客戶必須使用 HTTP/1.1 或更高版本來增強效能和安全性。最後，Tableau 還具有許多內置安全機制可幫助防止假冒、劫持和 SQL 注入攻擊，並且它可透過每月更新主動測試和回應新威脅。

## 應用程式安全性

Tableau Cloud 環境託管於多租戶設定中，可跨客戶分離使用者、資料和中繼資料。

### 電子郵件通知

Tableau 採用基於網域的訊息驗證、報告和一致性 (DMARC) 來增強電子郵件安全性。DMARC 是一種電子郵件驗證系統，可保護電子郵件寄件者和收件者免受垃圾郵件、網路釣魚和欺騙的侵害，它與 SPF（寄件者政策框架）和 DKIM（網域金鑰識別郵件）通訊協定協作，以指示電子郵件伺服器如何處理未經驗證的電子郵件。例如，DMARC 有助於防止未經授權的寄件者傳送虛假聲稱來自 Tableau 的電子郵件，從而在 Tableau 的電子郵件通知可信任且可靠地傳遞的同時保護使用者。

所有 Tableau 電子郵件通知（包括 Tableau Cloud Manager 和站台邀請、指標、資料驅動通知、重新整理失敗等）預設啟用 DMARC。

## 資料安全性

Tableau Cloud 可消除在公司環境中實施 VPN 或隧道的需要。許多資料來源都可作為擷取進行捕獲，然後定期重新整理。為了使用自動重新整理，您需要將認證嵌入在資料來源的連線資訊中。對於 Google 和 Salesforce.com 資料來源，您可以採用 OAuth 2.0 存取權杖的形式嵌入認證。

您可以透過新增使用者和資料來源篩選器在工作簿和資料來源中定義其他安全性。Tableau 還提供使用者篩選器功能，可使用使用者名、群組或當前使用者的全名啟用列層級資料安全性。使用使用者篩選器，您可以基於檢視資料的人的身分對您的資料設定篩選器。例如，西部銷售總監可看到西部銷售的結果，但看不到其他區域的結果。可在從 Tableau Desktop 發佈工作簿和資料來源時設定使用者篩選器。

有關可用於在 Tableau 中實作資料列層級安全性之替代方法的資訊，請參閱 [Tableau 中的列層級安全性選項概觀](https://help.tableau.com/current/online/zh-tw/rls_options_overview.htm)。

### HIPAA 合規性

Tableau Cloud 符合健康資訊和便攜性責任法案 (HIPAA)，可以以符合 HIPAA 的方式提供，以滿足醫療保健和生命科學使用者的需求。有關詳情，請查看 [Salesforce 信任|合規性](https://compliance.salesforce.com/en/services/tableau)站台上的「Tableau Cloud 和 HIPAA 安全性規則」白皮書。

### PCI-DSS 合規性

Tableau Cloud 符合支付卡行業資料安全標準（PCI-DSS）4.0 合規性。Tableau 的 PCI-DSS 合規性基於共同責任模型。此模型要求 Tableau Cloud、服務提供者和客戶在此模型下遵循自己的責任，使環境完全符合 PCI-DSS。有關 Tableau Cloud 的承諾和責任的詳情，以及您必須在共同責任模型中進行的關鍵考慮才能完全合規，請參閱[針對 Tableau Cloud 的 PCI-DSS 合規性保持支付和持卡人資料安全](https://www.tableau.com/zh-tw/blog/tableau-cloud-pci-dss-compliant)部落格文章和 [Salesforce Trust | 合規性](https://compliance.salesforce.com/en/services/tableau)站台上的「Tableau Cloud PCI DSS 白皮書（EN）」。

## 資料位置

Tableau Cloud 託管在 Salesforce 的 [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1) 上。

Tableau Cloud 的結構使您可以選擇儲存站台及其資料的區域。作為新顧客，您可以在站台設定過程中選取以下區域之一： 

<table style="width: 90%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="2">片区</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">區域</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="6">亞洲</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="6">亞太地區</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">澳大利亞</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">印度</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">印尼</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">日本</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">新加坡</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">韓國</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">歐洲</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">歐洲</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">德國</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">瑞士</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">英國</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">北美</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">加拿大</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">魁北克</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">美國東部</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">維吉尼亞州</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">美國西部</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">奧勒岡州</td></tr></tbody></table>

如有需要，您可以透過網站移轉程序將站點移轉至不同區域。請聯絡您的 Tableau 銷售客戶經理，以請求此變更。

會定期在選定區域中備份站台。您可以登入 Tableau Cloud 來驗證站台位置，記下 URL 開頭的主機名稱，然後將其與[用於資料提供者授權的 IP 位址](https://help.tableau.com/current/online/zh-tw/to_keep_data_fresh.htm#safelist)中的**站台位置**欄進行比較。例如，以 **10ax**、**10ay**、**10az**、**us-west-2b**、**prod-uswest-c** 開頭的 URL 對應美國西部 - 俄勒岡地區。與美國-西俄勒岡州地區的站點對應的資料在俄勒岡州儲存和備份。

- 要申請新站台，請參閱 [Tableau Cloud](https://www.tableau.com/zh-tw/products/cloud-bi) 產品頁面。
- 有關 Tableau Cloud 維護排程的更多資訊，請參閱 [Tableau Cloud 系統維護](https://help.tableau.com/current/online/zh-tw/to_maintenance_schedule.htm)。

## 另請參閱

[使資料保持最新](https://help.tableau.com/current/online/zh-tw/to_keep_data_fresh.htm#tableau-online-ip-addresses-for-data-provider-authorization)

[OAuth 連線](https://help.tableau.com/current/online/zh-tw/protected_auth.htm)

[權限](https://help.tableau.com/current/online/zh-tw/permissions.htm)

[SAML 驗證的工作原理](https://help.tableau.com/current/online/zh-tw/saml.htm)

[使用者篩選](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#publish_userfilters.htm)（Tableau 說明）