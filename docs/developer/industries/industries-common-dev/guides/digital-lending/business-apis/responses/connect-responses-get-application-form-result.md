---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 31011ccf5e4085e453db75aba6e4bbd59a3e31452c39023ccdc2716b96db9c14
title: Get Application Form Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/business-apis/responses/connect-responses-get-application-form-result.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-get-application-form-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd17f80dfe789635aa104d85fa9348b835af4c4be3efb47dea453b759cfb1ef2
products:
  - Industry Solutions
---

# Get Application Form Result

Output representation of the result from the get application form request.

| Property Name              | Type                                                                                                | Description                                          | Filter Group and Version | Available Version |
| -------------------------- | --------------------------------------------------------------------------------------------------- | ---------------------------------------------------- | ------------------------ | ----------------- |
| `applicants`               | [Applicant Wrapper Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-applicant-wrapper-result.md)[]                         | Details of the applicant wrapper result.             | Small, 61.0              | 61.0              |
| `applicationForm`          | [Application Form Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-application-form-result.md)                             | Details of the application form result.              | Small, 61.0              | 61.0              |
| `applicationForm​Products` | [Application Form Product Wrap Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-application-form-product-wrap-result.md)[] | Details of the application form product wrap result. | Small, 61.0              | 61.0              |
