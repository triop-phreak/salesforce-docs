---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e32c740555ca1f3a2e32071b2bbeac69aad8412dd47178c838e7c951bd1617d3
title: "Optional: Set Up the Contract State Model for CME Spring '22"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/optional__set_up_the_contract_state_model_for_cme_spring__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.optional__set_up_the_contract_state_model_for_cme_spring__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80152a1a72690573b79ebd48db18a469dc8dcdcd09f3920311f7d1145330855f
description: If you want to use the contract state model, you must enable the state model trigger and import the contract state model static resources.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Optional: Set Up the Contract State Model for CME Spring '22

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