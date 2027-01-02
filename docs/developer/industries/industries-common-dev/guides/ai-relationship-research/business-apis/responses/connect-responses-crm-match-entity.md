---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92ae43c6ea5857b32b4554ac2ebbb3b40d0ca8f702303c963a70040f532dfb6d
title: CRM Match Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-relationship-research/business-apis/responses/connect-responses-crm-match-entity.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-crm-match-entity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c001365e52c877b6428a229dac78c86d257267627c4744d2bdf87e8ad2e679f9
products:
  - Industry Solutions
---

# CRM Match Object

Output representation for the CRM match operation. Contains the object's updated resolution status, CRM match information, and related links for retrieving the updated relationship insight.

## JSON Example



```nolang
{
    "entityId": "rra-entity-001",
    "resolutionStatus": "CONFIRMED",
    "confidenceScore": 0.95,
    "additionalInfo": "Verified by the account owner.",
    "crmMatch": {
      "crmRecordId": "003xx0000000AAA",
      "crmRecordObject": "Contact",
      "matchSource": "USER_CONFIRMED"
    }
  }
```

## Properties

| Property Name      | Type                                                        | Description                                                                                                       | Filter Group and Version | Available Version |
| ------------------ | ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `additionalInfo`   | String                                                      | Additional information or notes associated with the match confirmation, override, or rejection.                   | Big, 67.0                | 67.0              |
| `confidenceScore`  | Double                                                      | Confidence score for the match, from 0.0 to 1.0. Higher values indicate greater confidence in the match accuracy. | Big, 67.0                | 67.0              |
| `crmMatch`         | [CRM Match Detail](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-crm-match-detail.md)[] | Details about the CRM record associated with the object, including the matched record and match source.           | Big, 67.0                | 67.0              |
| `entityId`         | String                                                      | Unique identifier of the object within the relationship insight.                                                  | Big, 67.0                | 67.0              |
| `resolutionStatus` | String                                                      | Current resolution status of the object, such as \`CONFIRMED\`, \`REJECTED\`, or another supported status value.  | Big, 67.0                | 67.0              |
