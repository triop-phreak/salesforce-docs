---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6173963a03adb207d602dd04dbd3d411e71e15c86e82fd59286fbe3eec42d656
title: ConnectApi.InsuranceTransactionBillingOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-transaction-billing-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-transaction-billing-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3aba3588cb76d6bebee7cfc4decd08630cb2f1e10798a69795aab8fd73cc035c
products:
  - Insurance
---

# ConnectApi.InsuranceTransactionBillingOutputRepresentation

Output representation of the result of creating billing schedules from an insurance transaction.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ErrorResponseRepresentation`](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_error_response.htm)>|List of errors that are encountered during the API request.|65.0|
|`message`|String|Text message of the API request.|65.0|

