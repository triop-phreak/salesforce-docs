---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4db79cbe35868ae4ac3a71c9bcef6d7385e808a10a703c5b5d86fd465c19dc51
title: Assigned Actionable Lists
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/outreach-list/connect-responses-assigned-actionable-lists.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-assigned-actionable-lists.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62150217976e1cca51d3b8d8f668688846b7973f1abc65b39765efe59393eedd
products:
  - Industry Solutions
---

# Assigned Actionable Lists

Output representation of the assigned actionable lists request.

## JSON Example



```nolang
{
  "actionableLists": [
    {
      "id": "0woSG00000000knYAA",
      "memberSortBy": "ReferenceRecord.Industry",
      "memberSortOrder": "Ascending",
      "name": "Sales List",
      "objectName": "Account",
      "priority": "High"
    },
    {
      "id": "0woSG00000000mPYAQ",
      "memberSortBy": "ReferenceRecord.Industry",
      "memberSortOrder": "Ascending",
      "name": "Patient List",
      "objectName": "Account",
      "priority": "High"
    },
    {
      "id": "0woSG00000000zJYAQ",
      "memberSortBy": "ReferenceRecord.BillingCity",
      "memberSortOrder": "Ascending",
      "name": "Target List",
      "objectName": "Account",
      "priority": "High"
    }
}

```

## Properties

| Property Name     | Type                                                                        | Description                                    | Filter Group and Version | Available Version |
| ----------------- | --------------------------------------------------------------------------- | ---------------------------------------------- | ------------------------ | ----------------- |
| `actionableLists` | [Assigned Actionable List[]](connect-responses-assigned-actionable-list.md) | List of actionable lists assigned to an agent. | Small, 58.0              | 58.0              |
