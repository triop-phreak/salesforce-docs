---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27de7bc17c003c4a7519367c4e8dff9dc68346b7ae218cc1b9a44f2255cbcfec
title: Flow for Salesforce Contracts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/metadata-apis/clm-flow-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/clm-flow-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61eaa6da191c927206a75df2a9a06547e4bf6306d7b57cdf6c5393ed6afb8b96
products:
  - Salesforce Contracts
---

# Flow for Salesforce Contracts

Represents the metadata associated with a flow. With Flow, you can create an application that navigates users through a series of screens to query and update records in the database. You can also execute logic and provide branching capability based on user input to build dynamic applications.

## FlowActionCall

Salesforce Contracts exposes additional actionType values for the FlowActionCall Metadata type.

|Field Name|Field Type|Description|
|----------|----------|-----------|
|`actionType`|InvocableActionType (enumeration of type string)|Required. The action type. Additional valid values only for Salesforce Contracts includes `searchContractDocument`—Search the latest contract document version based on the user's query.|

