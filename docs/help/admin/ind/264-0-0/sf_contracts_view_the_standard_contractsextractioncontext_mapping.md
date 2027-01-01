---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9662d72ade147d3543ae053e326fdcd417ac935f41f63845acc698181fe2585b
title: View the Standard ContractsExtractionContext Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_view_the_standard_contractsextractioncontext_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_view_the_standard_contractsextractioncontext_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ca57dbef58a22ebb55549250f3d76ee94b3c681e8854830c092ad10ef48b8f9
description: After you turn on the Context Service for Salesforce Contracts setting, the default ContractsExtractionContext mapping is available. Use the predefined definition to extract contract details from a file. The definition includes a default DocExtrctPersistenceMapping that persists data by pushing the extracted document data from the document into the contract fields.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# View the Standard ContractsExtractionContext Mapping

After you turn on the Context Service for Salesforce Contracts setting, the default ContractsExtractionContext mapping is available. Use the predefined definition to extract contract details from a file. The definition includes a default DocExtrctPersistenceMapping that persists data by pushing the extracted document data from the document into the contract fields.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

 
| USER PERMISSIONS NEEDED |   |
| --- | --- |
| To view context definitions: | Context Service Run Time User |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_important.png)

Important You can’t edit or delete a standard context definition that’s shipped with Salesforce Contracts. You can extend or clone it and make your modifications.

1. From Setup, in the Quick Find box, enter Context Service, and then select **Context Definitions**.
2. To view the predefined context definitions, go to the Standard Definitions tab.
3. Click **ContractsExtractionContext**.
4. To view the ContractCache node and associated attributes, go to the Structure tab. By default, seven fields are mapped.
    
    ![The seven predefined fields are FirstParty, ThirdParty, ContractStartDate, ContractEndDate, ContractTerm, ContractName, and ThirdPartyAddress.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_extraction_template_3.png)
5. To view the default DocExtrctPersistenceMapping, go to the Map Data tab.
    
    ![To create contract records, view the default persistence mapping.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_extraction_template_4.png)
6. To view the cache and node details, click the down arrow next to the persistence mapping source and select **View Input Mapping**.
    
    You can see the logical mapping of fields from the document to the corresponding fields in the ContractCache node.
    
    ![View the node name and input mapping for ContractCache.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_extraction_template_5.png)
7. To view the mapping details of fields from the Contract object to the corresponding fields in the ContractCache, click the down arrow next to DocExtrctPersistenceMapping and select **View sObject Mapping**.
    
    ![View the mapping between the contract and the ContractCache.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_extraction_template_6.png)

**See Also**

[Create a Custom Source Field for Contract Object](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_custom_source_field_for_contract_object.htm&language=en_US)