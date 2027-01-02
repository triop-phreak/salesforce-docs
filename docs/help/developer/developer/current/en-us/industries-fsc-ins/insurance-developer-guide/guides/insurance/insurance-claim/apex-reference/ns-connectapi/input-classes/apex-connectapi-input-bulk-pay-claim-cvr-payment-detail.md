---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35cb1a2b8689f692d371883ecd6b58ff1086622e4a5042e63828842470ae7a23
title: ConnectApi.BulkPayClaimCvrPaymentDetailInputRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-bulk-pay-claim-cvr-payment-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-bulk-pay-claim-cvr-payment-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8fa8bbf045d03ca6c6661abb8203a621477cf2b4265552175b52537d9e303eec
products:
  - Insurance
---

# ConnectApi.BulkPayClaimCvrPaymentDetailInputRep

Input representation to process bulk payments for the claim coverage payment detail records.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`options`|[ `ConnectApi.BulkPayClaimCvrPaymentDetailOptionsInputRep` ](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-bulk-pay-claim-cvr-payment-detail-options.md)|Optional toggles that control which pre-payment checks run for the bulk request.|Optional|68.0|
|`recordIds`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<String>|List of claim coverage payment detail records for which payments must be processed.|Required|67.0|
