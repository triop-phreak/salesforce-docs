---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1745407f4e0017afe94a8fe6c22d67b8a4039c2d69b42c79758a47d33ccf788
title: ConnectApi.ClaimCoverageRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-claim-coverage.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-claim-coverage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17d832e84b3ec10741f2b64d918f1188359f538cb05299641d94fda242bff174
products:
  - Insurance
---

# ConnectApi.ClaimCoverageRepresentation

Output representation for a claim coverage operation.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`coverageId`|String|ID of the claim coverage record.|65.0|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ErrorDetail`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-error-detail.md)>|Details of the errors that are associated with the API request.|65.0|
|`isSuccess`|Boolean|Indicates whether the API operation is successful (`true`) or not (`false`).|65.0|
|`warnings`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<String>|Warning messages that are generated when a claim coverage reserve amount exceeds the reserve amount defined at the claim level. The API operation still completes successfully. The messages identify which reserve limits are exceeded and by how much.|68.0|

