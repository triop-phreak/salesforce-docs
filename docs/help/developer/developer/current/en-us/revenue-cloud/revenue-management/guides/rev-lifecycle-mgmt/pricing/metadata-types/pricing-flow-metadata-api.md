---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5d3df3abc8f1234429e0f502920b97417ea2d94b63905b485879039b1571c5a
title: Flow for Salesforce Pricing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/metadata-types/pricing-flow-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/pricing-flow-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b440459f5ad7595d0065a7196bb4e22c663223ed6c94961ccbba3c18f203a0c
products:
  - Revenue Cloud
---

# Flow for Salesforce Pricing

Represents the metadata associated with a flow. With Flow, you can create an application that navigates users through a series of screens to query and update records in the database. You can also execute logic and provide branching capability based on user input to build dynamic applications.

## FlowActionCall

Salesforce Pricing exposes additional actionType values for the FlowActionCall Metadata type.

|Field Name|Field Type|Description|
|----------|----------|-----------|
|`actionType`|InvocableActionType (enumeration of type string)|Required. The action type. Additional valid values only for Salesforce Pricing include `runSalesforcePricing`—Invoke the Pricing Connect API by providing the context, pricing procedure, and price waterfall details or `runSalesforceHeadlessPricing`—Invoke the Pricing Connect API by providing the pricing data and details of a context, pricing procedure, and price waterfall.|

