---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5617463aec39d5bc917ae793eb170487f3b53fa7ce2288a24c609cdf385059a4
title: Assigned Actionable List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/outreach-list/connect-responses-assigned-actionable-list.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-assigned-actionable-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29ee32f24ae21ac56be534cc0b6e69f1a2b936270a699bc146400fa8449b1b72
products:
  - Industry Solutions
---

# Assigned Actionable List

Output representation of the assigned actionable list request.

## JSON Example



```nolang
{
      "id": "0woSG00000000knYAA",
      "memberSortBy": "ReferenceRecord.Industry",
      "memberSortOrder": "Ascending",
      "name": "Sales List",
      "objectName": "Account",
      "priority": "High"
    }

```

## Properties

| Property Name     | Type   | Description                                                                                                                                            | Filter Group and Version | Available Version |
| ----------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `id`              | String | ID of the actionable list.                                                                                                                             | Small, 58.0              | 58.0              |
| `memberSortBy`    | String | Actionable list field that is used to sort the actionable list members in Outreach List.                                                               | Small, 58.0              | 58.0              |
| `memberSortOrder` | String | Order that is used to sort the actionable list members in Outreach List.<br>Possible values are:<br><ul><li>`Ascending`</li><li>`Descending`</li></ul> | Small, 58.0              | 58.0              |
| `name`            | String | Name of an actionable list.                                                                                                                            | Small, 58.0              | 58.0              |
| `objectName`      | String | Name of the object configured in an actionable list, such as Account, Contact, or Lead.                                                                | Small, 58.0              | 58.0              |
| `priority`        | String | Priority of an actionable list.<br>Possible values are:<br><ul><li>`High`</li><li>`Medium`</li><li>`Low`</li></ul>                                     | Small, 58.0              | 58.0              |
