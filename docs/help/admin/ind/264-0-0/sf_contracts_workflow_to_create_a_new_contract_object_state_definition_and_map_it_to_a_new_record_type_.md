---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b464749064ce780e1f31d7f851d1f01d7bccf06839bd45cf3ae23971cf0489f3
title: Workflow to Create a New Contract Object State Definition and Map it to a New Record Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_workflow_to_create_a_new_contract_object_state_definition_and_map_it_to_a_new_record_type_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_workflow_to_create_a_new_contract_object_state_definition_and_map_it_to_a_new_record_type_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7136701bf3d6e744021d31c1e1848aae1605dcef9fa63d2f69f075592775ea8
description: You can create a new Object State Definition with specific Object State Values and Object State Transitions. Then create a record type and edit the picklist values of a record type to include only certain states for a contract. When you create a contract, the contract states only includes states that you kept in the record type status.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Workflow to Create a New Contract Object State Definition and Map it to a New Record Type

You can create a new Object State Definition with specific Object State Values and Object State Transitions. Then create a record type and edit the picklist values of a record type to include only certain states for a contract. When you create a contract, the contract states only includes states that you kept in the record type status.

1. Create an Object State Definition.
    1. From the App Launcher, find and select **Object State Definition**.
    2. Click **New**.
    3. Enter these details:
        
        - Name: Name for your Object State Definition.
        - Reference Object: Contract.
        - Reference Field: Status.
        - Additional Field: ContractType.
        - Additional FIeld Value: Name of the contract type that you want to map to this object state definition.
    4. Save your changes.
        
        The Object State Definition that you created has no default state values or state transitions. You need to configure these values.
2. Create Object State Values.
    1. From the App Launcher, find and select **Object State Definition**.
    2. Click the object state definition that you created in the previous step.
    3. Click the **Related** tab.
    4. From the Object State Values section, click **New**.
    5. Enter these details:
        
        - Name: Name for your state value. For example, Draft.
            
            ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_important.png)
            
            Important The one-to-one mapping between the status picklist and the object state value must be maintained. For example, if you make changes to the status picklist values, i.e. modify Draft to New, then the mapping goes out of sync with the object state value and the Object State Definition won't work.
        - Description: Description for the state value.
        - Reference Record Access Type: ReadOnly.
        - Object State Definition: The field is populated by default.
    6. Save your changes.
    7. Repeat steps a to f to add additional object state values.
3. Create Object State Transitions.
    1. From the App Launcher, find and select **Object State Definition**.
    2. Click the object state definition you created.
    3. Click the Related tab.
    4. From the Object State Transitions section, click **New**.
    5. Enter these details:
        
        - Name: Name for your state transitions value. For example, Draft\_To\_InApprovalProcess.
        - From State: Enter the From state. For example, Draft.
        - To State: Enter the To state. For example, In Approval Process.
        - Description: Description for the object state transition value.
        - Object State Definition: The field is populated by default.
    6. Save your changes.
    7. Repeat steps a to f to add additional object state transitions.
    8. Select **Active** on the Object State Definition and save your changes.
4. Create a Record Type.
    1. From Setup, click Object Manager.
    2. Type Contract in the Quick Find box.
    3. Click Contract and then click Record Types.
    4. Click New.
    5. Enter these details:
        
        - Existing Record Type: Master.
        - Name: Name of the contract record type.
        - Active: Select the Active checkbox.
        - Make Available: Select the user profiles that you want to provide the ability to create and clone records of this record type, or assign this record type to existing records. To make the new record type the default for a profile, select Make Default. Users assigned to this record type can still view and edit records associated with record types not available for their profiles.
    6. Click Next.
    7. Select Contract Layout in Apply one layout to all profiles.
    8. Save your changes.
    9. Click the record type you created. Click Edit next to Status.
    10. Using the left arrow, remove all the values that you don’t want from Selected Values to Available Values.
        
        For example, only keep Draft, In Approval Process, Canceled, and Activated.
    11. Save your changes.
5. Test the new Object State Definition with custom state values and transitions.
    1. Create a contract and select the record type that you created.
        
        The contract only has four states that you mapped in the record type: Draft, In Approval Process, Canceled, and Activated.