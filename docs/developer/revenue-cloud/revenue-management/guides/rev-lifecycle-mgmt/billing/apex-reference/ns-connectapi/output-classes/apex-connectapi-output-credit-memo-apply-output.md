---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c31a2c5d4e99d28c218cda2f0793d46a855b20d44fb63f587967077eff0b769e
title: ConnectApi.ApplyCreditResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-credit-memo-apply-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-output-credit-memo-apply-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 238f6110865d809ba1db729abd3e3d8c553d55d46e7a8d12b001ee8bf62ae28e
products:
  - Revenue Cloud
---

# ConnectApi.ApplyCreditResult

Connect API representation of credit memo apply output result

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`appliedToId`|String|ID of the invoice record that the credit is applied to.|62.0|
|`errors`|List\<[ConnectApi.ErrorResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_error_response.htm)>|List of errors encountered during the processing of the API request.|62.0|
|`id`|String|ID of the credit memo invoice application.|62.0|
|`success`|Boolean|Indicates whether the credit memo is successfully applied (`true`) or not (`false`).|62.0|

