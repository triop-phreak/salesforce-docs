---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2a43190bff8fd2bf0c6324f5d255066acc9dccf14524ecd117b8db0cc3343a4
title: Context Tag Data Leaner
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/responses/connect-responses-context-tag-data-leaner.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-tag-data-leaner.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab3b46a680c03b4ff16da7ff9416001fa03b5147f71faf0460fa64e205f69fae
products:
  - Industry Solutions
---

# Context Tag Data Leaner

Output representation of the leaner context tag data. It stores only the metadata required to reconstruct tag values and the index references instead of full path strings.

## JSON Example



```nolang
{
  "nodeLevelTag": false,
  "recordIdIndexesForPath": [
    0,
    2
  ],
  "tagValue": "Blue"
}
```

## Properties

| Property Name             | Type      | Description                                                                                                                                                                                                                                                                          | Filter Group and Version | Available Version |
| ------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `nodeLevel​Tag`           | Boolean   | Indicates whether the tag is at node level (`true`) or not. (`false`)                                                                                                                                                                                                                | Small, 66.0              | 66.0              |
| `recordId​IndexesForPath` | Integer[] | List of integer indexes referencing the recordIds array to reconstruct the data path.For example, if `recordIds` is ["r4", "r2", "r10", "r1"] and `recordIdIndexesForPath` is [3, 1], the reconstructed path would be contextId/r1/r2 (where r1 is at index 3 and r2 is at index 1). | Small, 66.0              | 66.0              |
| `tagValue`                | Object    | Value of the tag. For attribute-level tags, this is a primitive value. For node-level tags, this is a map containing nested tag data.                                                                                                                                                | Small, 66.0              | 66.0              |
