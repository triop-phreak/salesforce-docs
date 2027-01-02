---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb0f361e6a0b51c70228abe59bd26407b59ab104c3bf99e92715c76e335e3c7c
title: Actionable List Member Status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/outreach-list/connect-responses-actionable-list-member-status.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-actionable-list-member-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9cf523ea4d37fb7182ca7ec6f07ba56e8962507272e811691760c34736a3bf11
products:
  - Industry Solutions
---

# Actionable List Member Status

Output representation of the actionable list member status request.

## JSON Example



```nolang
"statusCountList": [
    {
      "count": 0,
      "iconName": "action:approval",
      "id": "0x5SG00000000XtYAI",
      "status": "Closed"
    },
    {
      "count": 0,
      "iconName": "action:preview",
      "id": "0x5SG00000000XuYAI",
      "status": "Triage"
    },
    {
      "count": 3,
      "iconName": "action:call",
      "id": "0x5SG00000000XvYAI",
      "status": "Call"
    },
    {
      "count": 0,
      "iconName": "action:new_event",
      "id": "0x5SG00000000XwYAI",
      "status": "Follow up"
    },
    {
      "count": 64,
      "iconName": "action:fallback",
      "id": "0x5SG00000000XxYAI",
      "status": "Lead"
    },
    {
      "count": 1,
      "iconName": null,
      "id": null,
      "status": null
    }
  ]

```

## Properties

| Property Name | Type    | Description                                                           | Filter Group and Version | Available Version |
| ------------- | ------- | --------------------------------------------------------------------- | ------------------------ | ----------------- |
| `count`       | Integer | Count of actionable list members in an actionable list member status. | Small, 58.0              | 58.0              |
| `iconName`    | String  | Name of an actionable list member status icon.                        | Small, 58.0              | 58.0              |
| `id`          | String  | ID of an actionable list member status.                               | Small, 58.0              | 58.0              |
| `status`      | String  | Name of an actionable list member status.                             | Small, 58.0              | 58.0              |
