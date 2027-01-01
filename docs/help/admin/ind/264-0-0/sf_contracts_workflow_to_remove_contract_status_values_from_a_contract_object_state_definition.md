---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5cce93f66424dcfe89aedd6b121bfa4a3ff4af12e93b821b12c8ad189a9a827
title: Workflow to Remove Contract Status Values From A Contract Object State Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_workflow_to_remove_contract_status_values_from_a_contract_object_state_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_workflow_to_remove_contract_status_values_from_a_contract_object_state_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00881251a6f67f2a3758d2a0d843b7020704047f547b7dbfd6f4b339cead78f3
description: You can edit the picklist values of a record type to include only certain states for a contract. For example, you can remove record type values that are specific to e-signature.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Workflow to Remove Contract Status Values From A Contract Object State Definition

You can edit the picklist values of a record type to include only certain states for a contract. For example, you can remove record type values that are specific to e-signature.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_warning.png)

Warning When you remove certain states from the status picklist, the corresponding actions are still be visible on the UI and work as per the default lifecycle states. Therefore, the actions may break as it will not find the corresponding states.

1. Create a record type without e-signature values.
    1. From **Setup**, click **Object Manager**. Type Contract in the **Quick Find** box.
    2. Click **Contract** and then click **Record Types**.
        
        Contract Lifecycle Management is the default contract record type.
    3. Click **New**.
    4. Enter these details:
        
        - **Existing Record Type**: Master
        - **Name**: Name of the contract record type.
        - **Active**: Select checkbox.
        - **Make Available**: Select the user profiles that you want to provide the ability to create and clone records of this record type, or assign this record type to an existing record. To make the new record type the default for a profile, select **Make Default**. Users assigned to this record type can still view and edit records associated with record types not available for their profiles.
    5. Click **Next**.
    6. Select **Contract Layout** to Apply one layout to all profiles.
    7. Save your changes.
    8. Click the record type you created. Click **Edit** next to **Status**.
    9. Using the left arrow, remove values from Selected Values to Available Values.
        
        For example, remove all e-signature values, i.e. Awaiting Signature, Signed, Signature Declined from Selected Values to Available Values.
    10. Save your changes.
2. Map default contract type with a new record type.
    1. From **Setup**, in the **Quick Find** box, enter Contract Type.
    2. Click **Contract Type**.
    3. Click the down arrow next to the default contract type that you want to edit and then click **Edit**.
    4. Enter the record type name that you created. Click **Continue**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
        
        Note Sub Type is a comma-separated field, you can add multiple contract record types mapped to a contract type. Enable Is Default to configure this contract type as the default contract type.
    5. Save your changes.
3. Test the modified contract states.
    
    When you create a contract, the contract states won't include e-signature states as we removed them from the record type that we created in the previous steps.
    
    1. Create a contract and select the record type that you created without e-signature values.
    2. Verify the contract states, it doesn't include the e-signature states.