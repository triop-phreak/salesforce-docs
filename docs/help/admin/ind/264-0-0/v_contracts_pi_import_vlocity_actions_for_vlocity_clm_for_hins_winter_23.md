---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 962b7338b4de211b3d869ae3f6faa6dd52e5111a011e36edef8568bf14a75549
title: Import Vlocity Actions for Vlocity CLM for HINS Winter '23 and Later Releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_pi_import_vlocity_actions_for_vlocity_clm_for_hins_winter_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_pi_import_vlocity_actions_for_vlocity_clm_for_hins_winter_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29bc035847af3a85c1cbd095c1fb5fb3ef7365f77913a0b849b24f689d9194a2
description: Import and activate the Vlocity actions you use for Vlocity CLM.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Import Vlocity Actions for Vlocity CLM for HINS Winter '23 and Later Releases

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