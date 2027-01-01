---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b45415d27fc087afa431e592895cf868433c702cf6575cd2964d4236a8ca9b1c
title: "Optional: Set Up the Contract State Model for CME Winter '23 and Later Releases"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_optional__set_up_the_contract_state_model_for_cme_winter__23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__set_up_the_contract_state_model_for_cme_winter__23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9ace981a1cf59682cd42fe926b995d1ff5138fe9bdde2696738598199242c2e
description: If you want to use the contract state model, you must enable the state model trigger and import the contract state model static resources.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: Set Up the Contract State Model for CME Winter '23 and Later Releases

If you want to use the contract state model, you must enable the state model trigger and import the contract state model static resources.

1. To turn on the state model trigger, perform these steps.
    1. From Setup, in the **Quick Find** box, enter custom settings.
    2. Click **T**, find **Trigger Setup**, and click **Manage**
    3. Click **Edit** next to Contract.EnableStateModel.
    4. Select the **Trigger On** checkbox.
    5. Click **Save**.
2. To install and activate the state model resources, perform these steps.
    1. From Setup, in the **Quick Find** box, enter static
    2. Click **Static Resources**.
    3. Click the letter **C**.
    4. Find **ContractStateModelSampleData** and click the name.
    5. On the Static Resource Details page, right-click **View file**, and select **Save Link As...**.
    6. Save and download the JSON file.
    7. Using the App launcher, open the Omnistudio app and the Omniscripts page.
    8. Import the JSON file and activate it.
    9. Using the App launcher, open **Vlocity Actions** and verify that the following actions appear in the list.
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_tip.png)
        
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