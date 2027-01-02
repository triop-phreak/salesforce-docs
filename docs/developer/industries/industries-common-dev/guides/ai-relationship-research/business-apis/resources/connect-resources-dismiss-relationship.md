---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f75826b3b34ca5a0f194571016e62b573ef0ca8f5484d4892108dff60bb97bab
title: Dismiss Relationship (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-relationship-research/business-apis/resources/connect-resources-dismiss-relationship.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-dismiss-relationship.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 577d49bb09c654b13e49812a38e0ae13d26da7182e9e4aeb282dfba1abc05bbe
products:
  - Industry Solutions
---

# Dismiss Relationship (POST)

Dismiss a relationship from a relationship insight. Use this resource to indicate that a relationship is not relevant, incorrect, not actionable, or otherwise must not be shown.

## Resource



```nolang
/connect/relationship-research/insights/{insightId}/relationships/{relationshipId}/dismiss
```

The {insightId} parameter is the ID of the insight.

The {relationshipId} parameter is the ID of the relationship.

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/relationship-research/insights/rra-insight-000456/relationships/rra-rel-100/dismiss
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

67.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example



```nolang
{
  "reasonCode": "NOT_RELEVANT",
  "comment": null,
  "clientContext": { "surface": "RecordPage", "component": "RraInsightPanel" }
}

```

### Properties

| Name            | Type                 | Description                                                                                                                                                              | Required or Optional | Available Version |
| --------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- | ----------------- |
| `clientContext` | Map\<String, Object> | Optional UI context used for telemetry, such as page, component, or sessionId. The system doesn't persist this information in the relationship record.                   | Optional             | 67.0              |
| `comment`       | String               | Optional note that explains the reason for the dismissal of the relationship. Administrators or support tooling typically use this field.                                | Optional             | 67.0              |
| `reasonCode`    | String               | Reason to dismiss the relationship. Possible values include:<ul><li>`INCORRECT`</li><li>`NOT_RELEVANT`</li><li>`DUPLICATE`</li><li>`SENSITIVE`</li><li>`OTHER`</li></ul> | Optional             | 67.0              |

## Response Body for POST

[Dismiss Relationship](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-dismiss-relationship.md)
