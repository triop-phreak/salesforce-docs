---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13c358c890ba8dbf224a6fd8ce4925263f469d154bf9c876484b61738456803a
title: Record Count Response Body
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/responses-record-count.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/responses-record-count.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20ae39c4c423255cf667532bd8bbde9596e329095e8048bfc160811e984263f9
products:
  - Salesforce Platform
---

# Record Count Response Body

Describes the result of a Record Count request.

## Record Count Results

**Properties**

|Name|Type|Description|
|----|----|-----------|
|`sObjects`|[Record Count sObject Result](#record-count-sobject-result)[]|Collection of sObject record count results. The order of objects in the collection is not guaranteed to match the order of objects in the request.|

**JSON example**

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

## Record Count sObject Result

**Properties**

|Name|Type|Description|
|----|----|-----------|
|`count`|Integer|The number of records for the object in the org. This is an approximate count and does not include soft-deleted or archived records.|
|`name`|String|The name of the object.|

**JSON example**

```nolang
{
   "count" : 10,
   "name" : "Contact"
}

```

