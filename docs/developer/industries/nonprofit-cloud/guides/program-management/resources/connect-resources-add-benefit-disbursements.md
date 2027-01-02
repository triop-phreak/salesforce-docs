---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83e388cd3221f8eb231c2a417459961d4b026877db34ac2d59d6f4006c57c9cf
title: Benefit Disbursements (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/program-management/resources/connect-resources-add-benefit-disbursements.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-resources-add-benefit-disbursements.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e01aed7781805c37a4b4cf8023393b3e7f4118e190682cea51b5818779da1c7a
products:
  - Nonprofit
---

# Benefit Disbursements (POST)

Create benefit disbursements for ad hoc walk-in participants.

## Resource



```nolang
/connect/program-mgmt/benefit/${benefitId}/benefit-disbursements
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect​​/program-mgmt/benefit/${benefitId}/benefit-disbursements
```

## Available Version

57.0

## HTTP Methods

POST

## Request Body for POST

`<BenefitDisbursementsInputRepresentation>`

### JSON Example



```nolang

{
  "enrollees": {
    "enrolleeList": [
      "003T1000001U6axIAC"
    ]
  },
  "quantity": 2.5,
  "status": "Enrolled",
  "disbursementDate": "2022-12-18T14:30:00.000"
}
```

### Properties

| Name               | Type     | Description                                                                                                          | Required or Optional | Available Version |
| ------------------ | -------- | -------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `disbursementDate` | String   | The date on which the benefit is disbursed.                                                                          | Required             | 57.0              |
| `enrollees`        | String[] | The list of enrollees who will receive the benefit disbursement. The enrollee can either be a contact or an account. | Required             | 57.0              |
| `quantity`         | Double   | The quantity of the benefit to be disbursed.                                                                         | Required             | 57.0              |
| `status`           | String   | The status of the benefit disbursement.                                                                              | Required             | 57.0              |

## Response Body for POST

[Benefit Disbursements Output](https://developer.salesforce.com/docs/industries/nonprofit-cloud/responses/connect-responses-benefit-disbursements-output.md)
