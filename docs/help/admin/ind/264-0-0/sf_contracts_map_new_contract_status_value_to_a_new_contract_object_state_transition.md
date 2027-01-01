---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e6335b720f655beab82b46559716e6be6890854a9f1ef5df69132202432721e
title: Map New Contract Status Value to a New Contract Object State Transition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_map_new_contract_status_value_to_a_new_contract_object_state_transition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_map_new_contract_status_value_to_a_new_contract_object_state_transition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8eb9150889397ff9c9fdd5588d0e669aa1be47d70c4bb30e6a8b665860f9f5fe
description: You must associate the new contract status value to the new contract object state transition using the contract object state definition so that the new status values reflect in the contract states bar.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Map New Contract Status Value to a New Contract Object State Transition

You must associate the new contract status value to the new contract object state transition using the contract object state definition so that the new status values reflect in the contract states bar.

1. Using the App Launcher, open **Object State Definition**.
2. Select the contract state definition that you want to update.
    
    For example, select the default Contract Lifecycle Management.
3. From the **Related** tab, scroll to the Object State Transitions section, and click **New**.
4. Enter these details:
    1. **Name**: Name for the new state transition. For example, Draft\_To\_In Approval Process.
    2. **From State**: Select a From State value for the contract.
    3. **To State**: Select a To transition state value for the contract.
    4. Save your changes.
5. From the **Details** tab, select the **Active** checkbox and save your changes.
6. Test New Contract Status:
    1. Open a contract.
    2. From the **Details** tab, ensure that the **Is Associated with CLM** checkbox is selected.
        
        For more information, see [Is Associated with CLM](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_view_is_associated_with_clm.htm&release=264.0.0&type=5 "The Is Associated With CLM field is associated with the Contract object. It indicates whether the contract record is created using the Salesforce Contracts application. The Is Associated With CLM field is automatically enabled when you create, import, or check out a contract document version from UI or using APIs.").
    3. From the contract states bar, select the new transition state and click **Mark Status as Complete**. If the mapping is correct, the status change is successful.