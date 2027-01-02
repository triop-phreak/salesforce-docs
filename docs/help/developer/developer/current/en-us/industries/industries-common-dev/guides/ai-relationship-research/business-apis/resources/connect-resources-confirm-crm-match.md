---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d0571d655de5465488e1bd32b503a13f34a842cd7740157d15d994cffa17a94
title: Confirm CRM Match (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-relationship-research/business-apis/resources/connect-resources-confirm-crm-match.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-confirm-crm-match.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ecd881e978f4854f29544618cbb409d82f9adfccd01d9cfab707f7abd5aeb44a
products:
  - Industry Solutions
---

# Confirm CRM Match (POST)

Confirm or override the CRM record match associated with an object in a Relationship Research insight. Improve object resolution accuracy and make sure objects are linked to the correct CRM records. This resource persists the user's match confirmation, override, or rejection and makes the updated match information available in subsequent insight retrievals and future insight generations.

## Resource



```nolang
/connect/relationship-research/insights/{insightId}/entities/{entityId}/crm-match
```

The {insightId} parameter is the ID of the insight.

The {entityId} parameter is the ID of the entity.

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/relationship-research/insights/rra-insight-000456/entities/rra-entity-001/crm-match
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
  "crmRecordId": "003xx0000000AAA",
  "crmRecordObject": "Contact",
  "matchOperation": "CONFIRM",
  "confidenceScore": 0.95,
  "additionalInfo": "Verified by the account owner."
}
```

### Properties

| Name              | Type   | Description                                                                                                                                                                                                                                                                                                             | Required or Optional | Available Version |
| ----------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `additionalInfo`  | String | Optional additional information or notes about the match confirmation. Administrators or support tooling typically use this field.                                                                                                                                                                                      | Optional             | 67.0              |
| `confidenceScore` | Double | Optional confidence score for the match, from 0.0 to 1.0. Higher values indicate greater confidence in the match accuracy.                                                                                                                                                                                              | Optional             | 67.0              |
| `crmRecordId`     | String | CRM record ID to match this object to, such as _003..._ for a Contact or _001..._ for an Account.                                                                                                                                                                                                                       | Required             | 67.0              |
| `crmRecordObject` | String | CRM record type, such as Contact or Account. If provided, the system validates that the record ID matches the specified type. If not provided, the system derives the type from the record ID prefix.                                                                                                                   | Optional             | 67.0              |
| `matchOperation`  | String | Action to apply to the CRM match. Valid values are:<ul><li>`CONFIRM` (default)</li><li>`OVERRIDE`</li><li>`REJECT`</li></ul><br>The default value is CONFIRM. Use CONFIRM to accept the suggested match, OVERRIDE to replace an existing match, or REJECT to indicate that no match must be associated with the object. | Optional             | 67.0              |

## Response Body for POST

[Confirm CRM Match](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-confirm-crm-match.md)
