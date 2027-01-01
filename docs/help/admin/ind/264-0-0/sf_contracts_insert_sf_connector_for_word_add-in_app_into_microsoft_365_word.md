---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d2085a5ddcc39e31b113df50edbe5e1608407dfc4d2349e2a670af2c15984dd
title: Insert Salesforce Contracts Connector for Word Add-In App Into Microsoft 365 Word
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_insert_sf_connector_for_word_add-in_app_into_microsoft_365_word.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_insert_sf_connector_for_word_add-in_app_into_microsoft_365_word.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd91db3c830f9d5a9ebfc937f411e19640890bca451584c473a53c3047d6e7a0
description: After your Salesforce admin deploys the Salesforce Contracts Connector for Word add-in, you can insert the app from Admin Managed.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Insert Salesforce Contracts Connector for Word Add-In App Into Microsoft 365 Word

After your Salesforce admin deploys the Salesforce Contracts Connector for Word add-in, you can insert the app from Admin Managed.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

 
| USER PERMISSIONS NEEDED |   |
| --- | --- |
| To add the add-in to your Microsoft 365 Word: | Microsoft365WordUser |

1. Log in to your Microsoft 365 account.
2. Open a blank Microsoft 365 Word document.
3. From the menu, click **Home**, then **Add-ins**.
4. Click **Admin Managed**.
5. Select **Salesforce Contracts Connector for Word Add-in**, and click **Add**.
    
    The add-in panel opens within the Microsoft 365 Word document. Since your Microsoft 365 account isn't linked with your Salesforce account, you would see an error message.
6. Link your Microsoft 365 account with your Salesforce account.
    1. From the App Launcher, find and select **Contracts**.
    2. Click **New**.
    3. Enter the contract information and save your changes.
    4. To generate a document using Microsoft 365 editor, from the contract document page, click **Create Contract in Microsoft 365.**
    5. Click **Next**.
    6. Click **Link user account** and then click **Link Account**.
    7. Click **Go To Salesforce** and click **Retry** and then click **OK**.
        
        The Microsoft 365 editor opens.
    8. Click **Home**, and then click **Add Ins**.
    9. Select **Salesforce Contracts Connector for Word**.
        
        This completes the integration setup.