---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9cc879537cc1bc621318f2eb7777eebbeaa6c94564ac8239d19ac9f21959ab9a
title: "Optional: Set Up the Contract State Model for CME Winter '22"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_optional__set_up_the_contract_state_model_for_cme_winter__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_optional__set_up_the_contract_state_model_for_cme_winter__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b08e0489493939753abc93691cf8831102303d5e33c03c610b877a35e157f296
description: If you want to use the contract state model, you must enable the state model trigger and import the contract state model static resources.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Optional: Set Up the Contract State Model for CME Winter '22

If you want to use the contract state model, you must enable the state model trigger and import the contract state model static resources.

1. To turn on the state model trigger, perform these steps.
    
    - From Setup, in the **Quick Find** box, enter custom settings.
    - Click **T**, find **Trigger Setup**, and click **Manage**.
    - Click **Edit** next to Contract.EnableStateModel.
    - Select the **Trigger On** checkbox.
    - Click **Save**.
2. To install and activate the state model resources, perform these steps.
    
    - From Setup, in the **Quick Find** box, enter static.
    - Click **Static Resources**.
    - Click the letter **C**.
    - Find **ContractStateModelSampleData** and click the name.
    - On the Static Resource Details page, right-click **View file**, and select **Save Link As..**.
    - Save and download the JSON file.
    - Using the App launcher, open the OmniStudio app and the OmniScripts page.
    - **Import** the JSON file and activate it.
    - Using the App launcher, open **Vlocity Actions** and verify that the following actions appear in the list.
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_tip.png)
        
        Tip
        
        Click the **Vlocity Action Name** header to alphabetize the list.
        
        - Activate Contract
        - Amend Contract
        - Cancel Approval
        - Cancel Contract
        - Re-Draft Contract
        - Renew Contract
        - Revoke eSignature
        - Send for eSignature
        - Submit for Approval
        - Terminate Contract
        - Update Envelope Status