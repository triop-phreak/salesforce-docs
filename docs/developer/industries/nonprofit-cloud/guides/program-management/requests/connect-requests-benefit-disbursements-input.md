---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc2b0381f8d356ccf33af0dfd0dd8c51fd41f57ef27cec1ea9b77796be55dd8b
title: Benefit Disbursements Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/program-management/requests/connect-requests-benefit-disbursements-input.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-benefit-disbursements-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4622a9f9e2a5912d8b87f9614aa5ac5699ea9dad0439723873be6a18eeb1975
products:
  - Nonprofit
---

# Benefit Disbursements Input

Input representation of the request to create benefit disbursements.

## Root XML Tag

`<BenefitDisbursementsInputRepresentation>`

## JSON Example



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

## Properties

| Name               | Type     | Description                                                                                                          | Required or Optional | Available Version |
| ------------------ | -------- | -------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `disbursementDate` | String   | The date on which the benefit is disbursed.                                                                          | Required             | 57.0              |
| `enrollees`        | String[] | The list of enrollees who will receive the benefit disbursement. The enrollee can either be a contact or an account. | Required             | 57.0              |
| `quantity`         | Double   | The quantity of the benefit to be disbursed.                                                                         | Required             | 57.0              |
| `status`           | String   | The status of the benefit disbursement.                                                                              | Required             | 57.0              |
