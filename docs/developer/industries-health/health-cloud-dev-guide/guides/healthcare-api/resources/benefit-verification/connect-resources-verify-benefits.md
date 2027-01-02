---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a41cb2d354b7bf77f1c01658ce5919a6caba89fa0533f68713758752ceb0640
title: Benefits Verification (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/resources/benefit-verification/connect-resources-verify-benefits.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-resources-verify-benefits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d5575399c1d508a00833cfdc21199cd03e206666cefe4edcc3b73a6ea3695d2
products:
  - Life Sciences
---

# Benefits Verification (POST)

The Verify Benefits API call is the main resource for checking which health benefits are available to a patient.

## Resource



```nolang
/connect/health/benefitsverification/verifyBenefits
```

## Available Version

53.0

## Requires Chatter

No

## HTTP Methods

POST

## Root XML tag

`inputData`

## Properties

| Name                           | Type                                                                                                | Description                            | Required or Optional | Available Version |
| ------------------------------ | --------------------------------------------------------------------------------------------------- | -------------------------------------- | -------------------- | ----------------- |
| `benefitsVerificationRequests` | [Benefits Verification Request](https://developer.salesforce.com/docs/industries/requests/connect-requests-benefits-verification-request.md)[] | List of Benefits Verification Requests |                      | 53.0              |

## Response Body for POST

[Benefits Verification Output](https://developer.salesforce.com/docs/industries/responses/connect-responses-benefits-verification-output.md)

**See Also**

- [Benefits Verification Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-benefits-verification-input.md)
- [Benefits Verification Request](https://developer.salesforce.com/docs/industries/requests/connect-requests-benefits-verification-request.md)
- [Benefits Verification Output](https://developer.salesforce.com/docs/industries/responses/connect-responses-benefits-verification-output.md)
- [Benefits Verification Response](https://developer.salesforce.com/docs/industries/responses/connect-responses-benefits-verification-response.md)
