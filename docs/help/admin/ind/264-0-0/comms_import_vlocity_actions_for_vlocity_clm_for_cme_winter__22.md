---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33824892774a872aaf047dcb3d91bb51eb1e23fc9c8673e8ee607cf222fb7e1b
title: Import Vlocity Actions for CLM for CME Winter '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_import_vlocity_actions_for_vlocity_clm_for_cme_winter__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_import_vlocity_actions_for_vlocity_clm_for_cme_winter__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ac5ca8068a607de906bf9d84f423a91746e78ded9fb926124a659075e59aed1
description: Import and activate the Vlocity actions you use for CLM.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Import Vlocity Actions for CLM for CME Winter '22

Import and activate the Vlocity actions you use for CLM.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png)

Important

If you import static resource and you’ve customized the static resource without saving and renaming it with a different name, CLM overwrites the actions. You’ll lose any customization to those actions. To prevent overwriting, clear the check box for the action when you import the static resource.

1. From Setup, in the **Quick Find** box, enter static .
2. Click **Static Resources**.
3. Click the letter **C**.
4. Find **ContractDocumentSeedActionsUpperCase** and click the name.
5. On the Static Resource Detail page, right-click **View file** and select **Save Link As..**.
6. Save and download the JSON file.
7. Using the App launcher, open the OmniStudio app and the OmniScripts page.
8. Click the **Import** button to browse for the file, then import and activate it.
9. Using the App launcher, open **Vlocity Actions** and verify that the following actions appear in the list.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_tip.png)
    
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
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
        
        Note
        
        Selections you made in previous post-installation steps might have imported additional Vlocity Actions. When you Import the Contract State Model static resource, additional Vlocity Actions are added.