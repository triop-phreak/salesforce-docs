---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ebc3f4a9df4d9439381433128e764bc0ae7a149b707747362bb261ef890ab6d
title: Edit or Delete a Contract Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_edit_or_delete_a_contract_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_edit_or_delete_a_contract_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c17087aa3d0801b24f14dabddbc8fca58dcb4f3c14f3706de945d07e7bcfaab
description: You can modify a contract type by associating additional record types or you can replace the existing record type with another record type. You can also delete a contract type from Setup.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Edit or Delete a Contract Type

You can modify a contract type by associating additional record types or you can replace the existing record type with another record type. You can also delete a contract type from Setup.

One contract type can be mapped to multiple record types. However, one record type can only be mapped to a single contract type.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_important.png)

Important If you delete, add or modify a record type mapping with a contact type, the changes will only apply to the new contracts because new contracts take the updated mapping as default values. To update the existing contracts with out-of-sync contract types, the system admin can run a custom code. For more information, see [Sample Code To Update Out-of-Sync Contract Type Mapping](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_sample_code_to_update_out-of-sync_contract_type_mapping.htm&release=264.0.0&type=5 "If you delete, add or modify a record type mapping with a contact type, the changes will only apply to the new contracts. To update the out-of-sync contracts, the system admin can run a custom code.").

1. Modify a contract type:
    1. From **Setup**, in the **Quick Find** box, enter Contract Type.
    2. Click **Contract Type**.
    3. Click the down arrow next to the contract type that you want to edit and then click **Edit**.
    4. Enter record type names that you want to add.
        
        Sub Type is a comma-separated field that allows you to add multiple contract record types for a contract type. Enable **Is Default** to configure this contract type as the default contract type.
    5. Click **Continue**.
2. Delete a contract type:
    
    1. From **Setup**, in the **Quick Find** box, enter Contract Type.
    2. Click **Contract Type**.
    3. Click the down arrow next to the contract type that you want to delete and then click **Delete**.
    
    You can't delete a contract type if one or more contracts are associated with the contract type.