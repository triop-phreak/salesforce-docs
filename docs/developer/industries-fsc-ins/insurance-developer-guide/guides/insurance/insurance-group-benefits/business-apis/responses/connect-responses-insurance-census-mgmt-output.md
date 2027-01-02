---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14418f85090cd9d11b332ff257b40ba59922803b71638436ec23575ba88f27c5
title: Insurance Group Census Member Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-census-mgmt-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-census-mgmt-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50f50a859262ba506775ced60a8ebe08c5fac64db804c8739a3c25b92fa3c2c5
products:
  - Insurance
---

# Insurance Group Census Member Management

Output representation for the details of the group census members.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Insurance Error](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-error-output.md)[]|List of errors that are associated with the API operation.|Small, 65.0|65.0|
|`isSuccess`|Boolean|Indicates whether the API operation is successful (`true`) or not (`false`).|Small, 65.0|65.0|
|`memberIds`|String[]|List of IDs for the group census members that are created, updated, or deleted.|Small, 65.0|65.0|

