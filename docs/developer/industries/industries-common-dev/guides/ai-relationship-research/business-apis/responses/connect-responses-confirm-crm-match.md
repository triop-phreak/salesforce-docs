---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3fa207a22368f9eab99fafd59d7d55bd0a305f04e01bac7a0c2ada2289bcabcd
title: Confirm CRM Match
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-relationship-research/business-apis/responses/connect-responses-confirm-crm-match.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-confirm-crm-match.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7fccfc5c542e55d169564a67b218f23932b56a0a81aa13977d96fd497649a092
products:
  - Industry Solutions
---

# Confirm CRM Match

Output representation of the updated CRM match and resolution information for the specified object after the match confirmation, override, or rejection is processed. The response includes the object's current resolution status, CRM match details, and links for retrieving the updated relationship insight.

## JSON Example



```nolang
{
  "entity": {
    "entityId": "rra-entity-001",
    "resolutionStatus": "CONFIRMED",
    "confidenceScore": 0.95,
    "additionalInfo": "Verified by the account owner.",
    "crmMatch": {
      "crmRecordId": "003xx0000000AAA",
      "crmRecordObject": "Contact",
      "matchSource": "USER_CONFIRMED"
    }
  },
  "links": {
    "self": "/services/data/v67.0/connect/relationship-research/insights/rra-insight-000456/entities/rra-entity-001/crm-match",
    "insight": "/services/data/v67.0/connect/relationship-research/insights/rra-insight-000456"
  }
}
```

## Properties

| Property Name | Type                                                        | Description                                                                                                                                                                                                 | Filter Group and Version | Available Version |
| ------------- | ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `entity`      | [CRM Match Entity](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-crm-match-entity.md)[] | Information about the object's updated resolution state after the match confirmation, override, or rejection is processed. Includes the current resolution status, confidence score, and CRM match details. | Big, 67.0                | 67.0              |
| `links`       | [CRM Match Links](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-crm-match-links.md)[]   | Links related to the CRM match resource, including a self link and a link to retrieve the updated relationship insight.                                                                                     | Big, 67.0                | 67.0              |
