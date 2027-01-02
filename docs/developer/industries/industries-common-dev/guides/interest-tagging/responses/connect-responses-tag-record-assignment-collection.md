---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aebb4056091d8e19bfc2f3c8278cee54a015fa7020eaf76a32f1f396ba9d0b95
title: Tag Record Assignment Collection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/interest-tagging/responses/connect-responses-tag-record-assignment-collection.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-tag-record-assignment-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8713a67f2863db8c411d390b9c81513e943478c890ff217072a71345b6c2a701
products:
  - Industry Solutions
---

# Tag Record Assignment Collection

Output representation of a collection of record assignments for an Interest Tag.

## JSON Example



```nolang
{
   "assignments":
   [
       {
           "recordId":"001i000001AWbWuabc",
           "objectName":"Account",
           "recordName":"Square Pizza"
       },
       {
           "recordId":"003i000001AWbWugpu",
           "objectName":"Contact",
           "recordName":"Steven Crowder"
       }
   ]
}
```

## Properties

| Property Name | Type                                                                 | Description                                     | Filter Group and Version | Available Version |
| ------------- | -------------------------------------------------------------------- | ----------------------------------------------- | ------------------------ | ----------------- |
| `assignments` | [Tag Record Assignment](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-tag-record-assignmen.md)[] | List of record assignments for an Interest Tag. | Small, 54.0              | 54.0              |
