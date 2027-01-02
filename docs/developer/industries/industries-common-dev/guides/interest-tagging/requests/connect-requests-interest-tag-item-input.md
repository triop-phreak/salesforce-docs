---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7289f5d48dd0c45af10cbaa12298a38a6dde8170317e9096101bfe9cc31d8d13
title: Interest Tag Item Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/interest-tagging/requests/connect-requests-interest-tag-item-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-interest-tag-item-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd3bbde0b9f6202450e530027c8b463a9408b7ad1ce44b1fb13adc6fee64e056
products:
  - Industry Solutions
---

# Interest Tag Item Input

Input representation for the details of the interest tags.

## JSON Example



```nolang
{
  "tags": [
    {
      "tagName": "Budgeting",
      "tagDescription": "Budgeting description.",
      "recordId": "001xx000003DGQyAAO",
      "tagId": "0qOxx0000004CKKEA2"
    }
  ]
}
```

## Properties

| Name             | Type   | Description                                          | Required or Optional                   | Available Version |
| ---------------- | ------ | ---------------------------------------------------- | -------------------------------------- | ----------------- |
| `recordId`       | String | ID of the record to associate with the interest tag. | Optional                               | 65.0              |
| `tagDescription` | String | Description of the interest tag.                     | Optional                               | 65.0              |
| `tagId`          | String | ID of the interest tag.                              | Required if `tagName` isn't specified. | 65.0              |
| `tagName`        | String | Name of the interest tag.                            | Required if `tagId` isn't specified.   | 65.0              |
