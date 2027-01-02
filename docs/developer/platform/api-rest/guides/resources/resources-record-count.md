---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a4db3256fdac14020d31a1445d98f6506f25d8347de70f53357ccde2da91421
title: Record Count
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-record-count.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-record-count.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d558c98d990defd3b8167e5f9a4e61be3de70afd984e32412495227b035e1b6e
products:
  - Salesforce Platform
---

# Record Count

Lists information about object record counts in your organization.

This resource is available in REST API version 40.0 and later for API users with the “View Setup and Configuration” permission. The returned record count is a cached snapshot in time that may not accurately represent the number of records in the object at the time of the request.

The record count value is updated automatically at variable time intervals, and there are no fixed schedules for these updates. It doesn’t include the following types of records:

-   Deleted records in the recycle bin
-   Archived records
-   Associated objects such as ChangeEvent, Feed, History, OwnerSharingRule, and Share objects

To get an accurate count, use the SOQL query `SELECT count() FROM sObject`. Results are limited to records visible to the user executing the query.

## Syntax

**URI:** `/services/data/vXX.X/limits/recordCount?sObjects=objectList`

**Formats:** JSON, XML

**HTTP Method:** GET

**Authentication:** `Authorization: Bearer token`

**Parameters**

|Parameter|Description|
|---------|-----------|
|`sObjects`|A comma-delimited list of object names. If a listed object isn’t found in the org, it’s ignored and not returned in the response. This parameter is optional. If this parameter isn’t provided, the resource returns record counts for all objects in the org.|

**Response body:** [Record Count Response Body](https://developer.salesforce.com/docs/platform/api-rest/guide/responses-record-count.md#record-count-response-body)

## Example

**Example Request**

```nolang
curl https://MyDomainName.my.salesforce.com/services/data/v68.0/limits/recordCount?sObjects=Account,Contact -H "Authorization: Bearer token"
```

**Example Response Body**

```nolang
{
   "sObjects" : [ {
     "count" : 3,
     "name" : "Account"
   }, {
     "count" : 10,
     "name" : "Contact"
   } ]
}
```

