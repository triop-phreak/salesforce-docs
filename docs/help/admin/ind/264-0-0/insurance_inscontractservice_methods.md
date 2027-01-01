---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17d19332bb1e9b159031190e6b9b4aaaf4d335b1e771d91e9166b969f5edfaed
title: InsContractService Methods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscontractservice_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscontractservice_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 450d4ffa1f597e8118a63739f1cffbe7d724eeb666e4ea7ddd04d65aa7dfe574
description: These are the available InsContractService methods.
products:
  - Insurance
release: "264"
---
# InsContractService Methods

These are the available InsContractService methods.

- **[InsContractService:createLargeSizeRenewQuoteInBatch](https://help.salesforce.com/s/articleView?id=ind.insurance_inscontractservice__createlargesizerenewquoteinbatch.htm&release=264.0.0&type=5)**  
    Use this service to allow for the control of how many Apex jobs to initiate, and the number of batches to run per Apex job, for contracts with a large number of root line items.
- **[InsContractService:createRenewQuotesInBatch](https://help.salesforce.com/s/articleView?id=ind.insurance_inscontractservice__createrenewquotesinbatch.htm&release=264.0.0&type=5)**  
    Use this service to allow you to control how many Apex jobs to initiate, and the number of batches to run per Apex job, for a large number of contract renewals.
- **[InsContractService:createUpdateContract](https://help.salesforce.com/s/articleView?id=ind.insurance_inscontractservice__createupdatecontract.htm&release=264.0.0&type=5)**  
    Use this service to create or update a contract using the output of the `InsQuoteService:getQuoteDetail` service.
- **[InsContractService:getContractDetail](https://help.salesforce.com/s/articleView?id=ind.insurance_inscontractservice__getcontractdetail.htm&release=264.0.0&type=5)**  
    Use this service to return a ProductJSON that you can use with the `InsQuoteService:createUpdateQuote` service to update the Contract JSON with, or to create a renewal quote with replacement products.
- **[InsContractService:invokeProductRules](https://help.salesforce.com/s/articleView?id=ind.insurance_inscontractservice__invokeproductrules.htm&release=264.0.0&type=5)**  
    Use this service in contract flows to invoke underwriting rules you've added to a product.