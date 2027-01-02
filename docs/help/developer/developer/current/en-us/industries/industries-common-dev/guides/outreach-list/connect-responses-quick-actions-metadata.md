---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e173c99a87449e1af92928273c05ef78cc19f82719be2474bb3f37b8467df052
title: Quick Actions Metadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/outreach-list/connect-responses-quick-actions-metadata.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-quick-actions-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b7c23fca78144d8b96612f1d239b83462fee9f8382b9422a5d6c605d823a203
products:
  - Industry Solutions
---

# Quick Actions Metadata

Output representation of the quick actions metadata request.

## JSON Example



```nolang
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
  ]

```

## Properties

| Property Name                  | Type                                                      | Description                                                              | Filter Group and Version | Available Version |
| ------------------------------ | --------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `metadataDetailRepresentation` | [Metadata Detail[]](connect-responses-metadata-detail.md) | List of metadata details for each quick action.                          | Small, 58.0              | 58.0              |
| `quickActionType`              | String                                                    | Type of quick action.<br>Possible value is:<br><ul><li>`Phone`</li></ul> | Small, 58.0              | 58.0              |
