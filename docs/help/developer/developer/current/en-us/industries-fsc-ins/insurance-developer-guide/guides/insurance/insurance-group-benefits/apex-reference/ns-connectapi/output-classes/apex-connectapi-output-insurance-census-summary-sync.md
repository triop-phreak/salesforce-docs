---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50390d5b14d7571e0938bfd7a6d54a8e6dff832ef2bffa5bf3b4c33464d73aa3
title: ConnectApi.InsuranceCensusSummarySyncOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-census-summary-sync.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-census-summary-sync.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e50e934db4471b3e42374e11759b3f9f6016738440393a69f6eac496e70c8ca
products:
  - Insurance
---

# ConnectApi.InsuranceCensusSummarySyncOutputRepresentation

Output representation for the insurance employee census summary synchronization process.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|List\<[ConnectApi.ErrorResponseRepresentation](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_error_response.htm)>|List of errors that occurred during synchronization.|65.0|
|`groupCensus`|[`ConnectApi.InsuranceGroupCensusOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-group-census.md)|Details of the synchronized group census summary.|65.0|
|`isSuccess`|Boolean|Indicates whether the synchronization is successful (`true`) or not (`false`).|65.0|

