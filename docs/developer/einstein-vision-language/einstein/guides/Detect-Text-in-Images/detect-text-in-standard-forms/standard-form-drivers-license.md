---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 31d43a81c9308b25ae1ed681d43850ee52855b735830952ed10914b28f978530
title: Driver's License
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-vision-language/einstein/guides/Detect-Text-in-Images/detect-text-in-standard-forms/standard-form-drivers-license.md
canonical_url: https://developer.salesforce.com/docs/analytics/einstein-vision-language/guide/standard-form-drivers-license.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d72d0391d8df1ad1820f7dd380b2a61a71997f9e9a78505f9708cafbecd1830
products:
  - Salesforce Platform
---

# Driver's License

This table lists the entities returned by the OCR model for a driver's license. Supports licenses only from the United States, including Washington, DC.

| Entity name              | Additional info                                                                  | Possible form keys                                                                                                         |
| ------------------------ | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `address`                |                                                                                  | 8 <br> 8 ADDRESS                                                                                                           |
| `audit`                  | Louisiana driver’s license only.                                                 | AUDIT                                                                                                                      |
| `class`                  |                                                                                  | 9 Class                                                                                                                    |
| `date_of_birth`          |                                                                                  | 3 DOB <br> Date of Birth <br> D.O.B. <br> DOB                                                                              |
| `document_discriminator` |                                                                                  | 5 DD <br> DD                                                                                                               |
| `donor`                  |                                                                                  | ORGAN DONOR <br> DONOR                                                                                                     |
| `duplicate_number`       | Alaska driver’s license only.                                                    | DUPLICATE NUM                                                                                                              |
| `dups`                   | Pennsylvania driver’s license only.                                              |                                                                                                                            |
| `endorsements`           |                                                                                  | 9a End <br> 9a END <br> 9a ENDORSEMENTS <br> End <br> END                                                                  |
| `expiration_date`        |                                                                                  | Expires <br> 4b EXP                                                                                                        |
| `eyes`                   |                                                                                  | 18 Eyes <br> 18 EYES <br> EYES                                                                                             |
| `first`                  | Oregon driver’s license only.                                                    | FIRST                                                                                                                      |
| `first_name`             |                                                                                  | 2 <br> FN                                                                                                                  |
| `gender`                 |                                                                                  | 15 Sex <br> 15 SEX <br> Sex <br> SEX                                                                                       |
| `hair`                   |                                                                                  | 19 Hair <br> 19 HAIR <br> Hair <br> HAIR                                                                                   |
| `height`                 |                                                                                  | 16 HGT <br> 16 Hgt <br> Height <br> HGT                                                                                    |
| `issue_date`             |                                                                                  | 4a ISS <br> Issued <br> ISS                                                                                                |
| `last_name`              |                                                                                  | 1 <br> LN                                                                                                                  |
| `name`                   | Full name. Returned only when the first name and last name are on the same line. |                                                                                                                            |
| `number`                 |                                                                                  | 4d DLN <br> 4d DL NO. <br> DL <br> Number                                                                                  |
| `office`                 | Louisiana driver’s license only.                                                 |                                                                                                                            |
| `parish`                 | Louisiana driver’s license only.                                                 |                                                                                                                            |
| `previous_type`          | Colorado driver’s license only.                                                  |                                                                                                                            |
| `race`                   | North Carolina driver’s license only.                                            |                                                                                                                            |
| `replaced`               | Florida driver’s license only.                                                   |                                                                                                                            |
| `restrictions`           |                                                                                  | 12 Rest <br> 12 REST: <br> 12 REST <br> 12 RESTRICTIONS <br> 12 Restrictions <br> RESTRICTIONS <br> Restrictions <br> RSTR |
| `social_security_number` | Louisiana driver’s license only.                                                 |                                                                                                                            |
| `state`                  |                                                                                  |                                                                                                                            |
| `type`                   | Illinois driver’s license only.                                                  |                                                                                                                            |
| `weight`                 |                                                                                  | 17 Wgt <br> 17 WGT <br> WGT                                                                                                |
