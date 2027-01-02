---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5d1d8815596a89bda3270ea352c0470f7d0b614451a3a6f062be9401b92555e
title: Assign Actionable List Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/actionable-list-members/connect-requests-assign-actionable-list-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-assign-actionable-list-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58f2a256a2c7090f0702c20e8c54f7cff76082c45ab738b45e8cdd65d9a9f2fa
products:
  - Industry Solutions
---

# Assign Actionable List Input

Input representation for assigning an actionable list.

## JSON Example



```nolang

{
  "actionableListFields": {
    "priority": "medium",
    "omniScriptKey": "type/subtype/English",
    "sortField": "Phone",
    "sortOrder": "Ascending",
    "isAutoAssignmentAllowed": true
  },
  "actionableListMemberFields": {
    "assignee": {
      "type": "User",
      "name": "User1"
    }
  },
  "autoAssignee": {
    "type": "RecordOwner",
    "name": "RecordOwnerName"
  }
}
```

## Properties

| Name                         | Type                                                                                           | Description                                                                                        | Required or Optional | Available Version |
| ---------------------------- | ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `actionableListFields`       | [Actionable List Fields Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-actionable-list-fields-input.md)               | Details of the Actionable List fields                                                              | Required             | 57.0              |
| `actionableListMemberFields` | [Actionable List Member Fields Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-actionable-list-member-fields-input.md) | Details of the Actionable List Member fields                                                       | Required             | 57.0              |
| `autoAssignee`               | [Auto Assignee Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-auto-assignee-input.md)                                 | Details of the assignees to whom the new members in an actionable list are automatically assigned. | Optional             | 59.0              |
