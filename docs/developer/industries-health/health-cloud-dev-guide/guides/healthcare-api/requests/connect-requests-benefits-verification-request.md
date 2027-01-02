---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7dabc666ac127655c2f9528306da0308804c5726356a1997810389cdad2672ee
title: Benefits Verification Request
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-benefits-verification-request.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-benefits-verification-request.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d08cce40f6a7bf3325a001829cd3043aa58846e539d58e4706c30822dca92d3d
products:
  - Life Sciences
---

# Benefits Verification Request

This is what a Verify Benefits request looks like.

## Properties

| Name                       | Type     | Description                | Required or Optional | Available Version |
| -------------------------- | -------- | -------------------------- | -------------------- | ----------------- |
| `encounterDate`            | String   | Encounter Date             |                      | 53.0              |
| `memberAccountId`          | String   | Member Account Id          |                      | 53.0              |
| `memberPlanId`             | String   | Member Plan Id             |                      | 53.0              |
| `providerNpi`              | String   | Provider Npi               |                      | 53.0              |
| `providerOrganizationName` | String   | Provider Organization Name |                      | 53.0              |
| `providerType`             | String   | Provider Type              |                      | 53.0              |
| `serviceTypeCodes`         | String[] | Service Type Codes         |                      | 53.0              |

**See Also**

- [Benefits Verification (POST)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/resources/benefit-verification/connect-resources-verify-benefits.md)
- [Benefits Verification Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-benefits-verification-input.md)
- [Benefits Verification Output](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/responses/connect-responses-benefits-verification-output.md)
- [Benefits Verification Response](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/responses/connect-responses-benefits-verification-response.md)
