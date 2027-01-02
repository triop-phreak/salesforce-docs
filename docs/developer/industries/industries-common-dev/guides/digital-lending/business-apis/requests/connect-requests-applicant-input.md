---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0dc3303fa10b38165a8d8552970611c5356251f43f24715eda4fa66c1a2f3a3e
title: Applicant Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/business-apis/requests/connect-requests-applicant-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-applicant-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e94917e6b42a0e744aa4a95e170e32c1843446e8e85a68df1bd804438d45fadc
products:
  - Industry Solutions
---

# Applicant Input

Input representation of the applicant details.

## Properties

| Name                     | Type                                                                             | Description                                                                                               | Required or Optional | Available Version |
| ------------------------ | -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `accountId`              | String                                                                           | Account ID of the applicant.                                                                              | Optional             | 61.0              |
| `birthDate`              | String                                                                           | Birth date of the applicant.                                                                              | Optional             | 61.0              |
| `contactId`              | String                                                                           | Contact ID of the applicant.                                                                              | Optional             | 61.0              |
| `currencyIsoCode`        | String                                                                           | If multiple currencies are enabled, this field contains the currency ISO code associated with the record. | Optional             | 61.0              |
| `customFields`           | [Custom Fields Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-digital-lending-custom-fields-input.md)[] | Custom fields related to the applicant.                                                                   | Optional             | 61.0              |
| `email`                  | String                                                                           | Email address of the applicant.                                                                           | Optional             | 61.0              |
| `firstName`              | String                                                                           | First name of the applicant.                                                                              | Optional             | 61.0              |
| `groupExposure`          | Double                                                                           | Sum of all loans that an applicant has with the financial institution that they are applying for a loan.  | Optional             | 61.0              |
| `lastName`               | String                                                                           | last name of the applicant.                                                                               | Optional             | 61.0              |
| `middleName`             | String                                                                           | Middle name of the applicant.                                                                             | Optional             | 61.0              |
| `phone`                  | String                                                                           | Applicant's phone number.                                                                                 | Optional             | 61.0              |
| `phoneType`              | String                                                                           | Type of phone number provided by the applicant.                                                           | Optional             | 61.0              |
| `recordTypeId`           | String                                                                           | ID of the record type assigned to this object.                                                            | Optional             | 61.0              |
| `role`                   | String                                                                           | Role of the applicant.                                                                                    | Optional             | 61.0              |
| `salutation`             | String                                                                           | Salutation of the applicant.                                                                              | Optional             | 61.0              |
| `stage`                  | String                                                                           | Stage of the application for a product that’s submitted by the applicant.                                 | Optional             | 61.0              |
| `suffix`                 | String                                                                           | Suffix of the applicant.                                                                                  | Optional             | 61.0              |
| `uniqueReference​Number` | String                                                                           | Customer reference number of the applicant.                                                               | Optional             | 61.0              |
