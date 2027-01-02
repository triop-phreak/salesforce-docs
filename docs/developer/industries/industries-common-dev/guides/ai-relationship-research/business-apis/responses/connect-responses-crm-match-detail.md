---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5b87c99a160d962b048de2b8783c095f2f85c6298b7f914ab0a817ab09e032d
title: CRM Match Detail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-relationship-research/business-apis/responses/connect-responses-crm-match-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-crm-match-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db0d7500cdaef953f9df5d1f83db00b9a17fea585fccbacbd9159c2045d0b054
products:
  - Industry Solutions
---

# CRM Match Detail

Output representation that contains information about the CRM record matched to the object, including the matched record ID, record type, and match source.

## JSON Example



```nolang

    "crmMatch": {
      "crmRecordId": "003xx0000000AAA",
      "crmRecordObject": "Contact",
      "matchSource": "USER_CONFIRMED"
    }

```

## Properties

| Property Name     | Type   | Description                                                          | Filter Group and Version | Available Version |
| ----------------- | ------ | -------------------------------------------------------------------- | ------------------------ | ----------------- |
| `crmRecordId`     | String | ID of the CRM record that's matched to the object.                   | Big, 67.0                | 67.0              |
| `crmRecordObject` | String | API name of the matched CRM record type, such as Contact or Account. | Big, 67.0                | 67.0              |
| `matchSource`     | String | Source of the match resolution, such as USER_CONFIRMED.              | Big, 67.0                | 67.0              |
