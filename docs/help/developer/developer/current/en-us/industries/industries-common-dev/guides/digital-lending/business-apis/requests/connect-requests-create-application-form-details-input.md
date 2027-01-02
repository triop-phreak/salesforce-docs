---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ab167840e54827184d9cf537e51c81641ee4a6b78dd2802eed3602d6b72f735
title: Create Application Form Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/business-apis/requests/connect-requests-create-application-form-details-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-create-application-form-details-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 82bb3990adba37d45a17e41cf8bb01efa4ca935edfe5b67a97626acaae8ec6bc
products:
  - Industry Solutions
---

# Create Application Form Details Input

Input representation of the request to create an application form with details.

## Properties

| Name                       | Type                                                                                   | Description                                                           | Required or Optional | Available Version |
| -------------------------- | -------------------------------------------------------------------------------------- | --------------------------------------------------------------------- | -------------------- | ----------------- |
| `account`                  | [Application Form Account Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-application-form-account-input.md)   | Application form account associated to the application form details.  | Optional             | 61.0              |
| `applicants`               | [Applicant Wrapper Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-applicant-wrapper-input.md)[]               | Applicants associated to the application form details.                | Optional             | 61.0              |
| `applicationForm`          | [Application Form Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-application-form-input.md)                   | Application form associated to the application form details.          | Required             | 61.0              |
| `application​FormProducts` | [Application Form Product Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-application-form-product-input.md)[] | Application form products associated to the application form details. | Optional             | 61.0              |
