---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b0a2904e4582fc2c5dcbbd53da39cb3ac7bcd23435c24473ba5c38a15862815
title: Assignments for Interest Tags and Records (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/interest-tagging/resources/interest-tagging/connect-resources-post-record-assignments-for-tag.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-post-record-assignments-for-tag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f986747528260469c36fe74da2e9920b8187c104417ff017f99848ebece2589f
products:
  - Industry Solutions
---

# Assignments for Interest Tags and Records (POST)

Create assignments for Interest Tags and Salesforce object records.

## Resource



```nolang
/connect/interest-tags/assignments
```

## Example for GET



```nolang
https://{yourInstance}.salesforce.com/services/data/vXX.X/connect/interest-tags/assignments
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

54.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

### JSON Example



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

### Properties

| Name            | Type                                                                       | Description                                                        | Required or Optional | Available Version |
| --------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------ | -------------------- | ----------------- |
| `recordsForTag` | [Records For Tag Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-records-for-ta.md) | List of Salesforce object record IDs to assign to an Interest Tag. | Optional             | 54.0              |
| `tagsForRecord` | [Tags For Record Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-tags-for-recor.md) | List of Interest Tags to assign to a Salesforce object record.     | Optional             | 54.0              |

## Response Body for POST

[Interest Tag Assignment Output](https://developer.salesforce.com/docs/industries/responses/connect-responses-interest-tag-assignment-output.md)
