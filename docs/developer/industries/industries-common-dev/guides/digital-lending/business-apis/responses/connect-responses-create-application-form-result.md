---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93cc3b699065888d5650db2de5971e164f14405d0c40ce004c876f37d1de3539
title: Create Application Form Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/business-apis/responses/connect-responses-create-application-form-result.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-create-application-form-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81a4379e04f8ccb3a9c5d9cf271dd8b6593e760fcad81bccc0dd120595243351
products:
  - Industry Solutions
---

# Create Application Form Result

Output representation of the created application form record.

| Property Name              | Type                                                                                                 | Description                                                      | Filter Group and Version | Available Version |
| -------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- | ------------------------ | ----------------- |
| `accountId`                | String                                                                                               | ID of the application form account.                              | Small, 61.0              | 61.0              |
| `applicants`               | [Create Application Form Applicant](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-create-application-form-applicant-output.md)[] | Details of the applicants related to the application form.       | Small, 61.0              | 61.0              |
| `application​FormId`       | String                                                                                               | ID of the application form.                                      | Small, 61.0              | 61.0              |
| `application​FormProducts` | [Create Application Form Product](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-create-application-form-product-output.md)[]     | Application form product related to the application form result. | Small, 61.0              | 61.0              |
