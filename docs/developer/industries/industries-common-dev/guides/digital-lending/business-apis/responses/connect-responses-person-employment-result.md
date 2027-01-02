---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4dfbe6d5ea9eb1d646ece47d3737bd2d290c463a87af791593f004314efaba1
title: Person Employment Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/business-apis/responses/connect-responses-person-employment-result.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-person-employment-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: afc3f4363ba002cca1d53bd70e382b31bc8a8fa5ec5f5d8c2a3be6559817dbcc
products:
  - Industry Solutions
---

# Person Employment Result

Output representation of the person employment result.

| Property Name       | Type                                                                                | Description                                                                                               | Filter Group and Version | Available Version |
| ------------------- | ----------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `createdById`       | String                                                                              | ID of the user who created the record.                                                                    | Small, 61.0              | 61.0              |
| `createdDate`       | String                                                                              | Date when the record was created.                                                                         | Small, 61.0              | 61.0              |
| `currencyIsoCode`   | String                                                                              | If multiple currencies are enabled, this field contains the currency ISO code associated with the record. | Small, 61.0              | 61.0              |
| `customFields`      | [Custom Fields Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-digital-lending-custom-fields-result.md)[] | Custom fields related to the person employment.                                                           | Small, 61.0              | 61.0              |
| `employerAddress`   | [Address Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-address-result.md)                               | Details of the employer’s address.                                                                        | Small, 61.0              | 61.0              |
| `employerPhone`     | String                                                                              | Phone number of the employer.                                                                             | Small, 61.0              | 61.0              |
| `employmentStatus`  | String                                                                              | Employment status of the applicant.                                                                       | Small, 61.0              | 61.0              |
| `employmentType`    | String                                                                              | Employment type for the party.                                                                            | Small, 61.0              | 61.0              |
| `endDate`           | String                                                                              | Last date of employment at this job.                                                                      | Small, 61.0              | 61.0              |
| `hourlyWage`        | Double                                                                              | Hourly wage details.                                                                                      | Small, 61.0              | 61.0              |
| `id`                | String                                                                              | Unique identifier of the person employment record.                                                        | Small, 61.0              | 61.0              |
| `lastModified​ById` | String                                                                              | ID of the user who last modified this record.                                                             | Small, 61.0              | 61.0              |
| `lastModified​Date` | String                                                                              | Date and time when a user last modified this record.                                                      | Small, 61.0              | 61.0              |
| `name`              | String                                                                              | Name for the record.                                                                                      | Small, 61.0              | 61.0              |
| `occupation`        | String                                                                              | Person’s occupation details.                                                                              | Small, 61.0              | 61.0              |
| `ownerId`           | String                                                                              | ID of the user who owns this record.                                                                      | Small, 61.0              | 61.0              |
| `position`          | String                                                                              | Last position of the person at this job.                                                                  | Small, 61.0              | 61.0              |
| `recordTypeId`      | String                                                                              | ID of the record type assigned to this object.                                                            | Small, 61.0              | 61.0              |
| `relatedPersonId`   | String                                                                              | ID of the related person.                                                                                 | Small, 61.0              | 61.0              |
| `startDate`         | String                                                                              | Start date of employment at this job.                                                                     | Small, 61.0              | 61.0              |
| `weeklyHourCount`   | Integer                                                                             | Number of hours per week that the party works for the employer.                                           | Small, 61.0              | 61.0              |
| `workerType`        | String                                                                              | Worker type for the party that's employed.                                                                | Small, 61.0              | 61.0              |
