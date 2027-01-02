---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22ece0dae195d1c18b8aa1ad0d3b0104de8f4a7b51afb0ac132a439cb401750c
title: ConnectApi.UnapplyCreditResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-credit-memo-unapply-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-output-credit-memo-unapply-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7663c206f7fda238248ebd6874c5a9f805bb3b05e6093b0a0fa5630329762b85
products:
  - Revenue Cloud
---

# ConnectApi.UnapplyCreditResult

Output representation of the details of the credit memo invoice application record with the status of the request.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|List\<[ConnectApi.ErrorResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_error_response.htm)>|List of errors encountered during the processing of the API request.|62.0|
|`id`|String|ID of the credit memo invoice application record.|62.0|
|`success`|Boolean|Indicates whether the credit memo is successfully unapplied (`true`) or not (`false`).|62.0|

