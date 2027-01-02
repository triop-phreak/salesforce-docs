---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05b93677fce20319a85b19d483bd8c6e3a3ac9ebeaed1963df319228d11be6e5
title: ConnectApi.ContractItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-contract-ite.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-contract-ite.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dec0fd4f7fbe7c8f254d1d31fb0da1c6f721135a97fcb8af5104c34540dcc5b3
products:
  - Insurance
---

# ConnectApi.ContractItem

Addition fields to be added to the contract items.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`entity`|String|API name of the entity to add fields to, such as ContractGroupPlan.|Optional|65.0|
|`fields`|List\<[`ConnectApi.InsuranceApexStringRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-apex-string-representatio.md)>|List of key-value pairs that represent the fields and their values for the entity.|Optional|65.0|
|`instanceKey`|String|Unique instance key of the Quote Line Item.|Optional|65.0|

