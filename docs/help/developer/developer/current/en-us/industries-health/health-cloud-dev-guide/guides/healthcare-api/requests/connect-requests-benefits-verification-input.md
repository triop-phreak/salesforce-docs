---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de20879d155e0fe0bbb954d6531ff62ecd44e440060633f984b112fd3ad22368
title: Benefits Verification Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-benefits-verification-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-benefits-verification-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2cd908a0bf304a06b7b2061fd8c34043741bfef1cff9405b4efccd68efad5ee4
products:
  - Life Sciences
---

# Benefits Verification Input

This is the input structure of a Verify Benefits API call.

## Root XML tag

`inputData`

## Properties

| Name                           | Type                                                                                 | Description                            | Required or Optional | Available Version |
| ------------------------------ | ------------------------------------------------------------------------------------ | -------------------------------------- | -------------------- | ----------------- |
| `benefitsVerificationRequests` | [Benefits Verification Request](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-benefits-verification-request.md)[] | List of Benefits Verification Requests |                      | 53.0              |

**See Also**

- [Benefits Verification (POST)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/resources/benefit-verification/connect-resources-verify-benefits.md)
- [Benefits Verification Request](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-benefits-verification-request.md)
- [Benefits Verification Output](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/responses/connect-responses-benefits-verification-output.md)
- [Benefits Verification Response](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/responses/connect-responses-benefits-verification-response.md)
