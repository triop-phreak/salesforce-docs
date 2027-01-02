---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9fb4c868e61fa82b0a9136e6ecf114a9f0181bb2e044031269bf54d4ac21b8fa
title: Referral Detail Card Layout Summary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-detail-card-layout-summary.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-detail-card-layout-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39ee17ed1a7ade2d5ceb938d4867b99a8871f802fba26811674dcaa4d6f3c198
products:
  - Financial Services
---

# Referral Detail Card Layout Summary

Output representation of a referral card layout summary, including the layout ID, name, API name, description, active state, and audit dates.

## JSON Example


```nolang
{
  "layoutId": "a0X5g000000ABcD",
  "name": "Standard Referral Detail",
  "description": "Default cards for the referral record page",
  "isActive": true,
  "createdDate": "2026-01-15T10:30:00Z",
  "lastModifiedDate": "2026-02-20T14:45:00Z",
  "developerName": "Standard_Referral_Detail"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`layoutId`|String|ID of the referral card layout record.|Big, 68.0|68.0|
|`name`|String|Display name of the card layout.|Big, 68.0|68.0|
|`description`|String|Purpose or scope of the card layout.|Big, 68.0|68.0|
|`isActive`|Boolean|Indicates whether the layout is active (`true`) or not (`false`).|Big, 68.0|68.0|
|`createdDate`|String|Date and time when the card layout was created.|Big, 68.0|68.0|
|`lastModifiedDate`|String|Date and time when the card layout was last modified.|Big, 68.0|68.0|
|`developerName`|String|API name of the card layout. This value is assigned when the layout is created and can't be changed.|Big, 68.0|68.0|
