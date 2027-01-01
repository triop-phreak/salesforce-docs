---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6460cf13eb74250dc8bac019972bfd200b8d56cbaa7c5b01e3ff143ef49d2984
title: "Optional: Set Up the Contract State Model for HINS Spring '22"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_optional_set_up_the_contract_state_model_for_hins_spring22_359088.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional_set_up_the_contract_state_model_for_hins_spring22_359088.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da3a62feab1d1b702f0d38dd9f23c6cf03d2f0d006d3bf36ba405ef4da1f3257
description: If you want to use the contract state model, you must enable the state model trigger and import the contract state model static resources.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: Set Up the Contract State Model for HINS Spring '22

If you want to use the contract state model, you must enable the state model trigger and import the contract state model static resources.

1. To turn on the state model trigger, perform these steps.
    1. From Setup, in the **Quick Find** box, enter custom settings
    2. Click **T**, find **Trigger Setup**, and click **Manage**.
    3. Click **Edit** next to Contract.EnableStateModel.
    4. Select the **Trigger On** checkbox.
    5. Click **Save**.
2. To install and activate the state model resources, perform these steps.
    1. From Setup, in the **Quick Find** box, enter static.
    2. Click **Static Resources**.
    3. Click the letter **C**.
    4. Find **ContractStateModelSampleData**
    5. On the Static Resource Details page, right-click **View file**, and select **Save Link As...**.
    6. Save and download the JSON file.
    7. Using the App launcher, open the Omnistudio app and the Omniscripts page.
    8. Import the JSON file and activate it.