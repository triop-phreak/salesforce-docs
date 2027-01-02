---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3cc790e723614dc9922ada7bd13ec9a26cbf448bfd5daf2ee0440ef20eb55657
title: Application Form
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/business-apis/resources/connect-resources-application-form.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-application-form.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 093b3f4d998f65a2ddeb1a3e12362bb3fe48cbeeb03fc6309be82c53dca4642a
products:
  - Industry Solutions
---

# Application Form

Create application form with details.

## Resource



```nolang
/connect/industries/application-forms
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/industries/application-forms/
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

61.0

## HTTP Methods

POST

## Request Body for POST

### Properties

| Name                       | Type                                                                                               | Description                                                           | Required or Optional | Available Version |
| -------------------------- | -------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- | -------------------- | ----------------- |
| `account`                  | [Application Form Account Input](https://developer.salesforce.com/docs/industries/industries-common-dev/requests/connect-requests-application-form-account-input.md)   | Application form account associated to the application form details.  | Optional             | 61.0              |
| `applicants`               | [Applicant Wrapper Input](https://developer.salesforce.com/docs/industries/industries-common-dev/requests/connect-requests-applicant-wrapper-input.md)[]               | Applicants associated to the application form details.                | Optional             | 61.0              |
| `applicationForm`          | [Application Form Input](https://developer.salesforce.com/docs/industries/industries-common-dev/requests/connect-requests-application-form-input.md)                   | Application form associated to the application form details.          | Required             | 61.0              |
| `application​FormProducts` | [Application Form Product Input](https://developer.salesforce.com/docs/industries/industries-common-dev/requests/connect-requests-application-form-product-input.md)[] | Application form products associated to the application form details. | Optional             | 61.0              |

## Response Body for POST

[Create Application Form](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-create-application-form-output.md)
