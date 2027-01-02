---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 828f36b14dc481b93a1df8806a15d06c473d5bd9023667f0833cc35566716942
title: Person Employment Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/business-apis/requests/connect-requests-person-employment-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-person-employment-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7da3614bc0b0a2d1ebf3aebfc331c9eb60738c29035fe495d6ee9d90f891a44
products:
  - Industry Solutions
---

# Person Employment Input

Input representation of the details of the person employment.

## Properties

| Name                | Type                                                                                            | Description                                                                                               | Required or Optional | Available Version |
| ------------------- | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `currencyIso​Code`  | String                                                                                          | If multiple currencies are enabled, this field contains the currency ISO code associated with the record. | Optional             | 61.0              |
| `customFields`      | [Custom Fields Input](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-digital-lending-custom-fields-result.md)[] | Custom fields related to the person employment.                                                           | Optional             | 61.0              |
| `employer​Address`  | [Address Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-application-form-address-input.md)                             | Employer's address.                                                                                       | Optional             | 61.0              |
| `employer​Phone`    | String                                                                                          | Phone number of the employer.                                                                             | Optional             | 61.0              |
| `employment​Status` | String                                                                                          | Employment status of the applicant.                                                                       | Optional             | 61.0              |
| `employment​Type`   | String                                                                                          | Employment type for the party.                                                                            | Optional             | 61.0              |
| `endDate`           | String                                                                                          | Last date of employment at this job.                                                                      | Optional             | 61.0              |
| `hourlyWage`        | Double                                                                                          | Hourly wage for the party.                                                                                | Optional             | 61.0              |
| `name`              | String                                                                                          | Name for the record.                                                                                      | Optional             | 61.0              |
| `occupation`        | String                                                                                          | Person’s occupation.                                                                                      | Required             | 61.0              |
| `position`          | String                                                                                          | Last position of the person at this job.                                                                  | Optional             | 61.0              |
| `recordTypeId`      | String                                                                                          | ID of the record type assigned to this object.                                                            | Optional             | 61.0              |
| `relatedPerson`     | String                                                                                          | Indicates whether to associate the record to an Applicant or Party Profile record.                        | Required             | 61                |
| `startDate`         | String                                                                                          | Start date of employment at this job.                                                                     | Optional             | 61.0              |
| `weeklyHour​Count`  | Integer                                                                                         | Number of hours per week that the party works for the employer.                                           | Optional             | 61.0              |
| `workerType`        | String                                                                                          | Worker type for the party that's employed.                                                                | Optional             | 61.0              |
