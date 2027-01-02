---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96a6eacf59346b27d7dee5c2cdfc46dd9dc605e189efd7bbc37af921225deaa8
title: Referral Form Configuration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-form-configuration.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-form-configuration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e8d4fa4564602d096ea6735df09cc06d6fdb87eeb1cb27cf18c7af4ccd1efa2
products:
  - Financial Services
---

# Referral Form Configuration

Output representation of a single referral form configuration record, including its display name, developer name, activation status, and audit fields.

## JSON Example


```nolang
{
      "id": "a0X5g000000ABcD",
      "name": "Standard Inbound Referral",
      "description": "Default form for inbound referrals",
      "isActive": true,
      "createdDate": "2026-01-15T10:30:00Z",
      "lastModifiedDate": "2026-02-20T14:45:00Z"
    }
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`createdDate`|Date|Date and time when the referral form configuration record was created.|Big, 67.0|67.0|
|`description`|String|Description that explains the purpose or scope of the referral form.|Big, 67.0|67.0|
|`developerName`|String|API name of the referral form configuration record. This value is auto-generated from the `name` field by replacing non-alphanumeric characters with underscores, and is read-only.|Big, 67.0|67.0|
|`id`|String|ID of the referral form configuration record.|Big, 67.0|67.0|
|`isActive`|Boolean|Indicates whether the referral form configuration record is currently active and available for use at runtime (`true`) or not (`false`).|Big, 67.0|67.0|
|`lastModifiedDate`|Date|Date and time when the referral form configuration record was last modified.|Big, 67.0|67.0|
|`name`|String|Display name of the referral form configuration record. This value is shown to admins when they select or edit a form.|Big, 67.0|67.0|

