---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ea929081b8b98a21f0f0f0bd93b63f37982fd544ccb94f3169feb2d020bbf8a
title: Import Vlocity Actions for Vlocity CLM for HINS Summer '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_import_vlocity_actions_for_vlocity_clm_for_hins_summer22_357385.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_import_vlocity_actions_for_vlocity_clm_for_hins_summer22_357385.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3af8d6f77593a9e3ec212bc6307f7278f8ac4bc0d607e358d4767c315e055eb5
description: Import and activate the Vlocity actions you use for Vlocity CLM.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Import Vlocity Actions for Vlocity CLM for HINS Summer '22

Import and activate the Vlocity actions you use for Vlocity CLM.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important

Every time you import static resources, CLM overwrites any customized actions. To prevent overwriting of your customized actions, clear the check box for the action when you’re importing the static resource.

1. From Setup, in the **Quick Find** box, enter **Static**.
2. Click **Static Resources**.
3. Click the letter **C**.
4. Find **ContractDocumentSeedActionsUpperCase** and click the name.
5. On the Static Resource Detail page, right-click **View file** and select **Save Link As...**.
6. Save and download the JSON file.
7. Go the Omnistudio app and the Omniscripts page.
8. Click the **Import** button to import the file and activate it.
9. Go to the Vlocity Actions tab and verify that the following actions appear in the list.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_tip.png)
    
    Tip
    
    Click the **Vlocity Action Name** header to alphabetize the list.
    
    - Add
    - Check In
    - Check Out To Customize
    - Check Out To Customize (Batch)
    - Check Out To Customize In Console
    - Check Out To Customize In Console (Batch)
    - Check Out To Generate
    - Checkout
    - Compare Versions
    - Continue Reconcile Word
    - Create Version
    - Customize
    - Customize (Batch)
    - Customize In Console
    - Customize In Console (Batch)
    - Delete
    - Disable Download
    - Generate
    - Lock
    - Reconcile Word Doc
    - Revoke eSignature
    - Send for eSignature
    - Unlock
    - Update Envelope Status
    - View
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    Selections you made in previous post-installation steps might have imported additional actions.