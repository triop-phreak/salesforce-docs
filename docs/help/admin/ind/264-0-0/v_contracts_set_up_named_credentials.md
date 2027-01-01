---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89d51aba3a05a0d4b984dbf5d9e94bf5826e77fd6befe16717cb0155fcb46793
title: Set Up Named Credentials
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_set_up_named_credentials.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_named_credentials.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60ecd6af301cc7926b27b0df1ca236bbfb307dd52c727ca5a4a24e5c68ba1140
description: Complete the following procedure to set up named credentials for the connected app. Vlocity uses the named credential to create the content distribution record and respective URL to download the document.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Set Up Named Credentials

Complete the following procedure to set up named credentials for the connected app. Vlocity uses the named credential to create the content distribution record and respective URL to download the document.

This means that the user, such as an admin, who configures these named credentials sees a login screen and must log in as the appropriate user who is creating the content delivery.

1. In Setup, in the Quick Find box, enter **Security**.
2. Click **Named Credentials**.
3. Click **New Named Credential**.
4. In the **Label** field, enter the name.
    
    For example, ContentDistributionsForGuest.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)
    
    Important
    
    You must use this name in the **Setup Value** field for the custom setting in the following procedure.
5. In the **Name** field, use the same name.
6. In the **URL** field, provide the host URL.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)
    
    Important
    
    You must use **my.salesforce.com** in the URL and not use **lightning.force.com**. For example, use **https://vlocity.my.salesforce.com**.
7. Keep the **Certificate** field blank.
8. In the **Identity Type** field, select **Named Principal**.
9. In the **Authentication Protocol** field, select **OAuth 2.0**.
10. In the **Authentication Provider**, select the Auth. provider that you just created.
11. Select **Start Authentication Flow on Save**.
12. Keep all the other fields with the default settings.
13. Click **Save**.
14. At the login screen, log in as the authenticated user who manages the guest users.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)
    
    Important
    
    This user must be set up with the correct access to log in.
    
    If successful, the **Authentication Status** field displays **Authenticated** in the Named Credential details page.
    
    ![The Named Credentials page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/namedcredentials3.png)