---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ebec70966e0164809c7ae65697f085147be29ff0f8e3851efd6950fbbbab1047
title: Kerberos
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/kerberos.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cb244510128ece2ed6793a850b64123f2c1f533c3b09f8ce76a5fd3da872bebe
description: Understand Kerberos, a three-way authentication protocol used with Tableau Server.
---
[跳至主要內容](#main-content)

# Kerberos

Kerberos 是一種三向的驗證協定，它依賴於使用名為 \[金鑰分發中心\] (KDC) 的受信任協力廠商網路服務來驗證電腦的身分，以及透過交換 _\[票證\]_ 在電腦之間提供安全的連線。這些票證在電腦或服務之間提供相互驗證，並驗證某電腦或服務是否有權存取另一電腦或服務。

Tableau Server 支援 Active Directory Kerberos 環境中的 Kerberos 驗證（Tableau Server 使用者的驗證由 Kerberos 處理）。

**附註**： 

- Tableau Server 中的 Kerberos 支援是針對使用者驗證的。它並不處理與 Tableau Server 內容（例如工作簿）有關的內部權限和授權。
- 身分識別汲取是一款工具，旨在補充與支援您在組織中可能需要的其他使用者佈建與驗證選項，僅支援 OpenID Connect (OIDC) 驗證。有關詳情，請參閱[使用身分集區佈建和驗證使用者](https://help.tableau.com/current/server-linux/zh-tw/identity_pools.htm)。

## Kerberos 的工作原理

當在 Active Directory (AD) 環境中將 Tableau Server 設定為使用 Kerberos 時，AD 網域控制站還充當 Kerberos 金鑰分發中心 (KDC)，並向域中的其他節點頒發票證授予票證。由 KDC 驗證身分的使用者在連線到 Tableau Server 時不必接受進一步的驗證。

下面是驗證工作流的圖示。

![演示 Tableau Server 使用者驗證流程的圖表。](/tableau/current/zh-tw/server-linux/zh-tw/Img/kerb_client_server.png)

<table><tbody><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/1ball.png" alt="中心有一個白色數字 1 的藍色圓圈。"></td><td>使用者登入到其 Active Directory 域。</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/2ball_32x32.png" style="width: 32;height: 32;" alt="中心有一個白色數字 2 的藍色圓圈。"></td><td>Kerberos KDC 驗證使用者的身分並將 [票證授予票證] (TGT) 傳送到使用者的電腦。</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/3ball.png" alt="中心有一個白色數字 3 的藍色圓圈。"></td><td>使用者在 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 或 Web 瀏覽器中連線到 Tableau Server。</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/4ball.png" alt="中心有一個白色數字 4 的藍色圓圈。"></td><td><p>Tableau Server 驗證使用者。</p></td></tr></tbody></table>

## 此區段的其他文章