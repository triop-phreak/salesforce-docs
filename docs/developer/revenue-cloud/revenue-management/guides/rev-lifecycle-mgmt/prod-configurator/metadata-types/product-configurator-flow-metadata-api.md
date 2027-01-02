---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d52f86b971541b5bd02131a1b58373776dec38724b4d4f59ac040feb4d651107
title: Flow for Product Configurator
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/metadata-types/product-configurator-flow-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/product-configurator-flow-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8dc9dce04ae684647ef589c1c352b5d29a3ea39895f43b41105cd247630c5df2
products:
  - Revenue Cloud
---

# Flow for Product Configurator

Represents the metadata associated with a flow. With Flow, you can create an application that navigates users through a series of screens to query and update records in the database. You can also execute logic and provide branching capability based on user input to build dynamic applications.

## FlowActionCall

Product Configurator exposes additional actionType values for the FlowActionCall Metadata type.

|Field Name|Field Type|Description|
|----------|----------|-----------|
|`actionType`|InvocableActionType (enumeration of type string)|Required. The action type. Additional valid values only for Product Configurator include `runConfigRules`—Run rules for a specific quote or order based on a context ID or transaction ID, and process other steps that are part of the configuration directly within a Flow. This action decouples rule execution from configurations to enable independent execution of rules and for easier retrieval of responses.|

