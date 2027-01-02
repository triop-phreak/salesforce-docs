---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d710e114e0c2c3ec63244a2d222d8ced92c9136aff7dac831cdc59a26b209802
title: Designation Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/requests/connect-requests-designation-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-designation-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e7e493e2c43afd479f1d01900c3b539109fe8a53327d927bd073ebe5a566df9
products:
  - Nonprofit
---

# Designation Details Input

Input representation of the designations that are associated with the request.

## JSON Example



```nolang
{
  "designations": {
    "id": "0gd0030f0303xx4",
    "amount": 150.25,
    "percent": 10
  }
}
```

## Properties

| Name      | Type   | Description                                                                             | Required or Optional | Available Version |
| --------- | ------ | --------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `amount`  | Double | Transaction amount that's allocated to the designation, which is for gifts only.        | Optional             | 60.0              |
| `id`      | String | ID of the gift designation. This ID can also be passed as an `externalID`.              | Optional             | 60.0              |
| `percent` | Double | Percentage of the transaction or commitment amount that's allocated to the designation. | Optional             | 60.0              |

Example `externalID` format:



```nolang
{
  "externalId": {
    "fieldName": "<EXTERNAL_ID_FIELD_NAME>",
    "fieldValue": "<EXTERNAL_ID_FIELD_VALUE>"
  }
}
```
