---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49b8db2bfc2db89ec4678d490d5710b3d5d7b1c5735c5f72f30b4aaf8209b9c3
title: Interest Tag Assignment Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/interest-tagging/requests/connect-requests-interest-tag-assignment-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-interest-tag-assignment-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf0e29b96b265e9474eae1f97e93c9d2861744f176d89cf21500356d8b1897b6
products:
  - Industry Solutions
---

# Interest Tag Assignment Input

Input representation for Interest Tag record assignment.

## JSON Example



```nolang
{
  "recordsForTag": {
    "tagId": "0TOi000001AWbWugta",
    "recordIds": [
      "001i000001AWbWuabc",
      "001i000001AWbWuabd"
    ]
  },
  "tagsForRecord": {
    "recordId": "001i000001AWbWuabc",
    "tagIds": [
      "0TOi000001AWbWugta",
      "0TOi000001AWbWugtb"
    ]
  }
}
```

## Properties

| Name            | Type                                                        | Description                                                        | Required or Optional | Available Version |
| --------------- | ----------------------------------------------------------- | ------------------------------------------------------------------ | -------------------- | ----------------- |
| `recordsForTag` | [Records For Tag Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-records-for-ta.md) | List of Salesforce object record IDs to assign to an Interest Tag. | Optional             | 54.0              |
| `tagsForRecord` | [Tags For Record Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-tags-for-recor.md) | List of Interest Tags to assign to a Salesforce object record.     | Optional             | 54.0              |
