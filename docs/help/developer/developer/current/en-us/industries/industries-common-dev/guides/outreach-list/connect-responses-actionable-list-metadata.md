---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6e2b9ee529bc033803a3c83c8166e19fc9d3b7331d83bc1b09b548d7f999b43
title: Actionable List Metadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/outreach-list/connect-responses-actionable-list-metadata.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-actionable-list-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 193755e62f33eb2ab8dee55aa25290ce6f129c96d2719db3f19f9adbd5dc5c2b
products:
  - Industry Solutions
---

# Actionable List Metadata

Output representation of the actionable list metadata request.

## JSON Example



```nolang
{
  "quickActionList": [
    {
      "metadataDetailRepresentation": [
        {
          "column": "Phone",
          "label": "Account Phone"
        }
        {
          "column": "Home_Phone",
          "label": "Home Phone"
        }
      ],
      "quickActionType": "Phone"
    }
  ],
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
}

```

## Properties

| Property Name     | Type                                                                                  | Description                                                                                                                                      | Filter Group and Version | Available Version |
| ----------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `quickActionList` | [Quick Actions Metadata[]](connect-responses-quick-actions-metadata.md)               | List of quick actions with their metadata.                                                                                                       | Small, 58.0              | 58.0              |
| `statusCountList` | [Actionable List Member Status[]](connect-responses-actionable-list-member-status.md) | List of actionable list member statuses and count of actionable list members in each status for the actionable list ID specified in the request. | Small, 58.0              | 58.0              |
