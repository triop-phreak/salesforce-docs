---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93a0ebafb7005f3cb5b1688f001056a43ccc6811b5f46055db626cfc34013e7e
title: Dismiss Relationship
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-relationship-research/business-apis/responses/connect-responses-dismiss-relationship.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-dismiss-relationship.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aaacb485f9bd5836969982fddec1814e35fd4eea770c2cb42b679b3c0d10b1d1
products:
  - Industry Solutions
---

# Dismiss Relationship

Output representation that contains information about the dismissed relationship and links to retrieve the associated relationship insight.

## JSON Example



```nolang
{
  "relationshipId": "rra-rel-100",
  "dismissed": true,
  "lastUpdated": "2026-01-16T02:25:12.000Z",
  "links": {
    "self": "/services/data/vXX.X/connect/rra/relationship-insights/rra-insight-000456/relationships/rra-rel-100/dismiss",
    "insight": "/services/data/vXX.X/connect/rra/relationship-insights/rra-insight-000456"
  }
}

```

## Properties

| Property Name    | Type                                                      | Description                                                                                                                          | Filter Group and Version | Available Version |
| ---------------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `dismissed`      | Boolean                                                   | Indicates whether the relationship is dismissed (true) or not (false). This value is always true for a successful dismissal request. | Big, 67.0                | 67.0              |
| `lastUpdated`    | String                                                    | Date and time when the relationship dismissal record was last updated.                                                               | Big, 67.0                | 67.0              |
| `links`          | [CRM Match Links](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-crm-match-links.md)[] | Links related to the dismissed relationship resource, including a self link and a link to the associated relationship insight.       | Big, 67.0                | 67.0              |
| `relationshipId` | String                                                    | Unique identifier of the dismissed relationship.                                                                                     | Big, 67.0                | 67.0              |
