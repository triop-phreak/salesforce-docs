---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05dce0707ea0d7f2341d25f127270e53bf479ada0e6d8dbf9194e252c50f990d
title: Associating a Contract Type with the Contract State Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_associating_a_contract_type_with_the_contract_state_model_370333.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_associating_a_contract_type_with_the_contract_state_model_370333.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c9024c43490dd95247ba74424e0cf05ac23a05f96a6533a4dbd2a3b1eee5ad6
description: You can associate a contract type with a Contract State Model.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Associating a Contract Type with the Contract State Model

You can associate a contract type with a Contract State Model.

When a Contract Document record is created, and its contract type automatically assigned, Vlocity CLM assigns the Contract State Model using this association.

To associate a contract type with the Contract State Model:

1. Using the App Launcher, open **Vlocity State Models**.
2. Click **Contract State Model**.
3. On the Contract State Model record detail page, click **Edit**.
    
    ![The Edit Contract State Model dialog.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/contractstatemodeledit.png)
4. In **Type Field Name**, enter the API name of the Contract Type.
5. In **Type Field Value**, enter the common name for the contract type or **Default**.
6. Click **Save**.
    
    ![The Contract State Model record page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/contractstatemodelfinal.png)