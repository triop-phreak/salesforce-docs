---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b95e927210a0af47f377315771c48bfe1aff9c801bf0930354cb38c6c0986b04
title: ConnectApi.InsGetRatingInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-ins-get-rating-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-get-rating-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49b15f9406cc6cafdd7fd10958477587afcbd606203e8a6a3c83e85cc4685c15
products:
  - Insurance
---

# ConnectApi.InsGetRatingInputRepresentation

Output representation that contains the generated sample rating input payload as a JSON string, or errors if generation fails.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`additionalDetails`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Advisory note about using the sample payload. For example, the sample can omit `transactionType`, which you must supply (a `TransactionProcessingType` developer name configured in the org) before you send the payload to the rating API; otherwise the quote-level pricing procedure doesn’t resolve.|68.0|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsDesignAdvisor​Error​Response​Representation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-design-advisor-error-response.md)>|List of errors encountered during rating input generation. Empty or null when the operation has no error. Each item provides an error code and a message.|68.0|
|`ratingInput`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Serialized JSON string containing a complete sample rating request body to use with the `insurance/product-rating` API. The JSON string includes product hierarchy, product codes, instance keys, and attribute codes with sample values. Parse this string before you submit it to the rating API, and replace sample values with real data.|68.0|

