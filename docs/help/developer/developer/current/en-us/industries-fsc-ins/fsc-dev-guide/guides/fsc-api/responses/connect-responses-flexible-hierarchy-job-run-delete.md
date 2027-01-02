---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1882e40b4786fedf2b58bed8355630068ae8905015d746eeea0aa2472df127f
title: Flexible Hierarchy Job Run Delete Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-job-run-delete.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-job-run-delete.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e072f4e782c8d57bd86f241363395b3eb3df5ceaf82da6d0c5560093a44e0ba
products:
  - Financial Services
---

# Flexible Hierarchy Job Run Delete Response

Output representation of the details when a flexible hierarchy job run is deleted.

## JSON Example


```nolang
{
  "status": "204",
  "message": "The flexible hierarchy job run was successfully deleted."
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`status`|String|HTTP status code for the delete operation.|Big, 68.0|68.0|
|`endDateTime`|String|Message describing that the job run ID is successfully deleted.|Big, 68.0|68.0|

