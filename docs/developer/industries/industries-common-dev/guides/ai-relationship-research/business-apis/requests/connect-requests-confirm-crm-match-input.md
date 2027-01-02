---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a13113f93735f7711214f7ba7cc3ec6ab75f8f405b0efd2a643902e0a349235b
title: Confirm CRM Match Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-relationship-research/business-apis/requests/connect-requests-confirm-crm-match-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-confirm-crm-match-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71198a28ae4e5a0f735fb3479d2b6fb535a3cabf7dbdfc8fba4ee140cfcacb1b
products:
  - Industry Solutions
---

# Confirm CRM Match Input

Input representation to update CRM match for an object. (CONFIRM, OVERRIDE, REJECT).

## JSON Example



```nolang
{
  "crmRecordId": "003xx0000000AAA",
  "crmRecordObject": "Contact",
  "matchOperation": "CONFIRM",
  "confidenceScore": 0.95,
  "additionalInfo": "Verified by the account owner."
}
```

## Properties

| Name              | Type   | Description                                                                                                                                                                                                                                                                                                             | Required or Optional | Available Version |
| ----------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `additionalInfo`  | String | Optional additional information or notes about the match confirmation. Administrators or support tooling typically use this field.                                                                                                                                                                                      | Optional             | 67.0              |
| `confidenceScore` | Double | Optional confidence score for the match, from 0.0 to 1.0. Higher values indicate greater confidence in the match accuracy.                                                                                                                                                                                              | Optional             | 67.0              |
| `crmRecordId`     | String | CRM record ID to match this object to, such as _003..._ for a Contact or _001..._ for an Account.                                                                                                                                                                                                                       | Required             | 67.0              |
| `crmRecordObject` | String | CRM record type, such as Contact or Account. If provided, the system validates that the record ID matches the specified type. If not provided, the system derives the type from the record ID prefix.                                                                                                                   | Optional             | 67.0              |
| `matchOperation`  | String | Action to apply to the CRM match. Valid values are:<ul><li>`CONFIRM` (default)</li><li>`OVERRIDE`</li><li>`REJECT`</li></ul><br>The default value is CONFIRM. Use CONFIRM to accept the suggested match, OVERRIDE to replace an existing match, or REJECT to indicate that no match must be associated with the object. | Optional             | 67.0              |
