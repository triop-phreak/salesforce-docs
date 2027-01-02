---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb11f80814b51f74ef03b99119226955f15ab43d5137b82c550e0971838c7f48
title: ConnectApi.FlexibleHierarchyBulkValidationRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/output-classes/apex-connectapi-output-flexible-hierarchy-bulk-validation.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-bulk-validation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b76dd33dc231fa2f135a411a8d7ee2f867801c97435d2876fe26c0fb6b5e27f3
products:
  - Financial Services
---

# ConnectApi.FlexibleHierarchyBulkValidationRepresentation

Output representation to display the status of bulk validation enqueue request.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`asyncRequestId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Asynchronous request ID to track the bulk validation process.|67.0|
|`responseStatus`|[`ConnectApi.FlexibleHierarchyStatusRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-status.md)|Details of the status of Flexible Hierarchy API request.|66.0|

