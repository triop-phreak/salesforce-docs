---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c68eb02d3ef7228617dd392a51efbac0f6d44d6fe3de7654e4801f7439433ccb
title: "Optional: Set Up the Contract State Model for HINS Winter '23 and Later Releases"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_pi_optional_set_up_the_contract_state_model_for_hins_winter_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_pi_optional_set_up_the_contract_state_model_for_hins_winter_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e225e6c4fa31f41505799260246672b135522766ae3f7bd6394b8ce15e90d8ae
description: If you want to use the contract state model, you must enable the state model trigger and import the contract state model static resources.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: Set Up the Contract State Model for HINS Winter '23 and Later Releases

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