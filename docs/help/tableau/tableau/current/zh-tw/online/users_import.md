---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b2eaed29832406ec5c3673485fd9f2d3dfb2d0f6ea69287821965c1bbba9f9e3
title: 匯入使用者
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/users_import.md
canonical_url: https://help.tableau.com/current/online/zh-tw/users_import.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bdb5830c1bc32ce952823adfdedfdd6435d6f3320b62cf9c52d88ad673e138da
description: Import users to a Tableau Cloud site from a CSV file.
---
[跳至主要內容](#main-content)

# 匯入使用者

若要自動完成向網站新增使用者的過程，您可以建立一個包含使用者資訊的 CSV 檔案，然後匯入該檔案。匯入 CSV 檔案時，您還可指定使用者的驗證類型。

本主題面向站台管理員，討論如何將使用者匯入到特定站台。有關如何以雲端管理員身分在 Tableau Cloud 管理員中匯入租用戶層級的使用者的資訊，請參閱 [使用 Tableau Cloud Manager 管理使用者](https://help.tableau.com/current/online/zh-tw/cloud_manager_users.htm)。

**附註：**本主題包含匯入步驟，並且假定您已建立了該 CSV 檔案。如果您尚未建立該檔案，請參閱 [CSV 匯入檔案指導方針](https://help.tableau.com/current/online/zh-tw/csvguidelines.htm)，以檢視檔案格式要求和匯入選項的清單。

## 從 CSV 檔案新增使用者

1. 在登入 Tableau Cloud 站台時，選取 **\[使用者\]**。
2. 按一下「新增使用者」，然後按一下「從檔案匯入」。
    
    ![「站台管理員」可以透過電子郵件新增使用者或從檔案匯入。](/tableau/current/zh-tw/online/zh-tw/Img/users_add_online.png)
    
    \[匯入使用者\] 對話方塊中可用的選項取決於使用者登入網站的方式。
3. 如果尚未在站台中建立或啟用身分驗證設定，請跳至下一個步驟。
    
    如果在該站台中啟用了「建立 或 SAML 驗證」，則可以為新使用者選取驗證方法。
    
    - 如果已建立並啟用 Google、OIDC、SAML 或 Salesforce 驗證並希望匯入的使用者透過外部身分提供者 (IdP) 登入 Tableau Cloud，則請選擇驗證方法。
    - 如果希望這些使用者具有預設的使用者名稱（電子郵件地址）和密碼驗證，則選取「使用 MFA 的 Tableau」。
4. 對於 \[檔案名稱\] ，按一下 \[瀏覽\] ，巡覽到 CSV 檔案，並按一下 **\[開啟\]**。
5. 若要檢視帳戶特定資訊，請選取 \[檢視詳細資料\] 。
    
    若要繼續，請按一下 \[匯入使用者\] ，然後在最後的對話方塊中按一下 \[結束\] 。
    
    如果使用者在 Tableau Cloud 網站中已存在，並且匯入檔案為使用者定義了其他網站角色，則他們將獲得 CSV 檔案中定義的新網站角色，即使該網站角色比其當前網站角色限制性更大。這包括現有網站管理員。