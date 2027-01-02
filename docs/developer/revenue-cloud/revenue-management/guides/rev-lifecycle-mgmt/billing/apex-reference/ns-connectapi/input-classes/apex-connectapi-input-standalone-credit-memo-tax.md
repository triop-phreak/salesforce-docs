---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62d4ec48967f1387a584b95f0888f2a155a4b5befb3b5326afafa225a6647026
title: ConnectApi.StandaloneCreditMemoTaxInputRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-standalone-credit-memo-tax.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-input-standalone-credit-memo-tax.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1ce64c2ee20b13a86eebb588a748a4a3752b4c94e2512fc34bb293061ca6d72
products:
  - Revenue Cloud
---

# ConnectApi.StandaloneCreditMemoTaxInputRequest

Connect API representation of Tax input request

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`taxAmount`|Double|Amount of tax to be applied.|Required|62.0|
|`taxCode`|String|Tax code to be used to create the tax line.|Optional|62.0|
|`taxName`|String|Name of tax to be applied.|Optional|62.0|
|`taxRate`|Double|Tax rate to be used to create the tax line.|Optional|62.0|

