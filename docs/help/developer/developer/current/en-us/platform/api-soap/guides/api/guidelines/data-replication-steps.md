---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db5157e20e9b74f6f4ca08fdd53fff918d482384ff8b68cdeb703aa5cff664f9
title: Data Replication Steps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/guidelines/data-replication-steps.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/data-replication-steps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 927eb0e156d2261de5d429f86c56dea52e108324b66656711ca6a3e55c4e99db
products:
  - Salesforce Platform
---

# Data Replication Steps

The following is a typical data replication procedure for an object:

1.  Optionally, determine whether the structure of the object has changed since the last replication request, as described in [Checking for Structural Changes in the Object](https://developer.salesforce.com/docs/platform/api/guide/checking-for-structural-changes-in-the-object.md).
2.  Call [`getUpdated()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-getupdated.md), passing in the object and timespan for which to retrieve data.

    Note that [`getUpdated()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-getupdated.md) retrieves the IDs for data to which the logged in user has access. Data that is outside of the user’s sharing model is not returned. The API returns the ID of every changed object that is visible to you, regardless of what change occurred in the object. For information on IDs, see [ID Field Type](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/field_types.htm#i1435616).

3.  Pass in all IDs in an array. For each ID element in the array, call [`retrieve()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-retrieve.md) to obtain the latest information you want from the associated object. You must then take the appropriate action on the local data, such as inserting new rows or updating existing ones with the latest information.
4.  Call [`getDeleted()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-getdeleted.md), passing in the object and timespan for which to retrieve data. Like `getUpdated()`, `getDeleted()` retrieves the IDs for data to which the logged-in user has access. Data that is outside of the user’s sharing model is not returned. The API returns the ID of every changed object that is visible to you, regardless of what change occurred in the object, based on `SystemModstamp` field information if available. For information on IDs, see [ID Field Type](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/field_types.htm#i1435616).
5.  Iterate through the returned array of IDs. Your client application must then take the appropriate action on the local data to remove (or flag as deleted) the deleted objects. If your client application cannot match rows in the local data using the retrieved object ID, then the local data rows either were deleted or were never created, in which case there is nothing to do.
6.  Optionally, save the request time spans for future reference. You can do this with the [`getDeleted()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-getdeleted.md) [latestDateCovered](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-getdeleted-getdeletedresult.md) value or the [`getUpdated()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-getupdated.md) [latestDateCovered](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-getupdated-getupdatedresult.md) value.
