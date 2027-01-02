---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d34a76750c8e7a36a7698553fbe743fe785d39baabe634f4ae9f3929ed50a65
title: Flexible Hierarchy Bulk Validation Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-bulk-validation.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-bulk-validation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d45f0b88dfed926609fc38f185cf994ba5fe16324c7aad3261524abd4acfdcd
products:
  - Financial Services
---

# Flexible Hierarchy Bulk Validation Details

Output representation to display the status of bulk validation request.

## JSON Example


```nolang
{
  "asyncRequestId": "0Zvxx0000004CXXX",
  "responseStatus": {
    "message": "Hierarchies are enqueued for validation.",
    "statusCode": 200
  }
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`asyncRequestId`|String|ID to track the status of the asynchronous bulk validation request.|Big, 67.0|67.0|
|`responseStatus`|[Flexible Hierarchy Status](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-status.md)|Output representation to display the status of the API request.|Big, 66.0|66.0|

