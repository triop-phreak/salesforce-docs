---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b457ac3d353b5322e4bd68478e45e0625e1e0b90df12ee823c5657436959731
title: Filter Streaming Data Transform Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_streaming_transform_use_where_filter_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_streaming_transform_use_where_filter_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f57d7299a218a038c13b98a5dc73041d38114a8316df092d171016e42957a12d
description: Use the WHERE clause in the streaming data transform SQL statement to limit which source object records the streaming data transform reads and processes.
products:
  - Data 360
release: "264"
---
# Filter Streaming Data Transform Records

Use the `WHERE` clause in the streaming data transform SQL statement to limit which source object records the streaming data transform reads and processes.

For example, suppose you want to create a streaming data transform that reads and processes from the CRMContacts object only when the WorkPhone field has a non- `NULL` value.

In this SQL statement, the `WHERE ISNOTNULL(object.field)` clause filters out records that don’t contain a work phone number.

```
SELECT CONCAT(CRMContacts.CustomerId, "_1") as PhoneId,
    CRMContacts.CustomerId as CustomerId, 
    CRMContacts.MobilePhone as PhoneNumber,
    "Mobile" as PhoneType
FROM CRMContacts
WHERE ISNOTNULL(CRMContacts.WorkPhone) AND CRMContacts.WorkPhone <> ""
```

If a record in the source object is updated so that it no longer matches the `WHERE` filter, the record is deleted from the target object.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note

Don’t compare a field to null using `=,!=, or <>`. These comparisons don’t match null values, so rows with a null in that field will be silently excluded or included when you don’t expect it. Always use field `ISNULL(field)` or `field ISNOTNULL(field)` instead.