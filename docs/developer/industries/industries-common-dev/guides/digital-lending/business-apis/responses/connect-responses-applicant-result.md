---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ae5129e1e6b7b6887d407c857750bf9c634d93bc6ec9cab50f23de9319645eb
title: Applicant Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/business-apis/responses/connect-responses-applicant-result.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-applicant-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d7e7fab96e26f2c1be26056201f731985b0187aee468f51c3e8aa8f82d08ea22
products:
  - Industry Solutions
---

# Applicant Result

Output representation of the applicant result.

| Property Name            | Type                                                                                | Description                                                                                               | Filter Group and Version | Available Version |
| ------------------------ | ----------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `accountId`              | String                                                                              | Account ID of the applicant.                                                                              | Small, 61.0              | 61.0              |
| `birthDate`              | String                                                                              | Birth date of the applicant.                                                                              | Small, 61.0              | 61.0              |
| `contactId`              | String                                                                              | Contact ID of the applicant.                                                                              | Small, 61.0              | 61.0              |
| `createdById`            | String                                                                              | ID of the user who created the applicant.                                                                 | Small, 61.0              | 61.0              |
| `createdDate`            | String                                                                              | Created date of the applicant detail.                                                                     | Small, 61.0              | 61.0              |
| `currencyIsoCode`        | String                                                                              | If multiple currencies are enabled, this field contains the currency ISO code associated with the record. | Small, 61.0              | 61.0              |
| `customFields`           | [Custom Fields Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-digital-lending-custom-fields-result.md)[] | Custom fields related to the applicant.                                                                   | Small, 61.0              | 61.0              |
| `email`                  | String                                                                              | Email address of the applicant.                                                                           | Small, 61.0              | 61.0              |
| `firstName`              | String                                                                              | First name of the applicant.                                                                              | Small, 61.0              | 61.0              |
| `groupExposure`          | Double                                                                              | Sum of all loans that an applicant has with the financial institution that they are applying for a loan.  | Small, 61.0              | 61.0              |
| `id`                     | String                                                                              | ID of the applicant.                                                                                      | Small, 61.0              | 61.0              |
| `lastModified​ById`      | String                                                                              | Unique identifier of the user who modified the record.                                                    | Small, 61.0              | 61.0              |
| `lastModified​Date`      | String                                                                              | Date when the record was last modified.                                                                   | Small, 61.0              | 61.0              |
| `lastName`               | String                                                                              | Last name of the applicant.                                                                               | Small, 61.0              | 61.0              |
| `middleName`             | String                                                                              | Middle name of the applicant.                                                                             | Small, 61.0              | 61.0              |
| `name`                   | String                                                                              | Unique number that represents the applicant.                                                              | Small, 61.0              | 61.0              |
| `ownerId`                | String                                                                              | ID of the user who owns this record.                                                                      | Small, 61.0              | 61.0              |
| `partyProfileId`         | String                                                                              | Party profile ID of the applicant.                                                                        | Small, 61.0              | 61.0              |
| `phone`                  | String                                                                              | Applicant's phone number.                                                                                 | Small, 61.0              | 61.0              |
| `phoneType`              | String                                                                              | Type of phone number provided by the applicant.                                                           | Small, 61.0              | 61.0              |
| `recordTypeId`           | String                                                                              | ID of the record type assigned to this object.                                                            | Small, 61.0              | 61.0              |
| `role`                   | String                                                                              | Role of the applicant.                                                                                    | Small, 61.0              | 61.0              |
| `salutation`             | String                                                                              | Salutation of the applicant.                                                                              | Small, 61.0              | 61.0              |
| `stage`                  | String                                                                              | Stage of the application for a product that is submitted by the applicant.                                | Small, 61.0              | 61.0              |
| `suffix`                 | String                                                                              | Suffix of the applicant.                                                                                  | Small, 61.0              | 61.0              |
| `uniqueReference​Number` | String                                                                              | Customer reference number of the applicant.                                                               | Small, 61.0              | 61.0              |
