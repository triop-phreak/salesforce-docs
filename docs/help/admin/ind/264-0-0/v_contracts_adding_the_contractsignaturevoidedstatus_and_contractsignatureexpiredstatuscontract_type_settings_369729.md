---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d2041e31e415ef083d6e68e6965c7b47c9cf625d8ce3c6453d36aa905aa8165
title: Adding the ContractSignatureVoidedStatus and ContractSignatureExpiredStatus Contract Type Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_adding_the_contractsignaturevoidedstatus_and_contractsignatureexpiredstatuscontract_type_settings_369729.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_adding_the_contractsignaturevoidedstatus_and_contractsignatureexpiredstatuscontract_type_settings_369729.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf01568cb9e8e600ce34e81c1f5950b419ed25c94f6372fdf567f2536eedd3cc
description: When an envelope is created in DocuSign, if there is no customer action, the envelope may expire or become voided. If this happens, the ContractSignatureVoidedStatus and ContractSignatureExpiredStatus settings on the Contract Type determine what happens to the contract.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Adding the ContractSignatureVoidedStatus and ContractSignatureExpiredStatus Contract Type Settings

When an envelope is created in DocuSign, if there is no customer action, the envelope may expire or become voided. If this happens, the ContractSignatureVoidedStatus and ContractSignatureExpiredStatus settings on the Contract Type determine what happens to the contract.

You must manually create these settings on the default contract type, as well as any contract types you use.

To add the ContractSignatureVoidedStatus and ContractSignatureExpiredStatus contract type settings:

1. Go to the Contract Types tab.
2. Click the contract type name to which to add the setting.
3. In the **Contract Type Settings** related list, click **New Contract Type** setting.
4. Enter the following information:
    
    - **Feature Name** is ContractSignatureVoidedStatus.
    - **Setup Value** is Voided.
    
    ![The ContractSignatureVoidedStatus page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_contracttypesetting_contractsignaturevoidedstatus.jpg)
5. Click **Save**.
6. In the **Contract Type Settings** related list, click **New Contract Type** setting.
7. Enter the following information:
    
    - **Feature Name** is ContractSignatureExpiredStatus .
    - **Setup Value** is Expired.
8. Click **Save**.