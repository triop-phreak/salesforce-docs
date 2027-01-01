---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7355fa00ad9ffd1717a6bfd84dd9345fc3deab94f70d3bec965f67391107e9b4
title: Create Contracts From Large Quotes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_create_contracts_from_large_quotes_378458.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_contracts_from_large_quotes_378458.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d27103e26984ead665fc9ff2f09ccd98d01199055a44fa28aac5402e128f84f
description: Create contracts asynchronously based on large quotes by completing the following procedure.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Create Contracts From Large Quotes

Create contracts asynchronously based on large quotes by completing the following procedure.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

This feature is available for ​Salesforce Industries Communications, Media, and Energy Fall '20 users only.

1. Create your multi-site quote.
    
    ![Create contracts form large quotes button and screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/createcontractinbatch.png)
2. Click **Create Contract In Batch**.
    
    Attention
    
    You cannot use this Vlocity action in Salesforce Classic. You can use it only in Salesforce Lightning.
    
    CLM launches the **clm/asyncQuoteToContract** Omniscript with the **Object Id** already populated.
    
    ![Multi site enter details Omniscript screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/multisiteosstep1.png)
3. Run the **clm/asyncQuoteToContract** Omniscript, which creates the contract. For details, see [Using the clm/asyncQuoteToContract Omniscript](https://help.salesforce.com/s/articleView?id=ind.v_contracts_using_the_clm_asyncquotetocontract_omniscript.htm&release=264.0.0&type=5 "This Omniscript creates contracts based on large quotes. Using the Object ID, you pick a template, and the Omniscript generates the document, which you can download or email as a Microsoft Word file or PDF file.").

After you create the contract, you can view the parent contract with all the contract lines, and if applicable, any sub-contracts associated with the parent contract.

If you need to edit or delete this parent contract or the sub-contracts, you can use the multi-site APIs to make the changes instead of doing it manually.

![Create contracts from large quotes subcontracts screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/contractswithsubcontracts.png)