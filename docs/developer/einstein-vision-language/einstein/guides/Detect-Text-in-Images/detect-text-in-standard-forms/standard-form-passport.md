---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f53b7bfbb3dd1ba1ee7feb8cccdb281b4478966638ae7d06a6324fcdc5dd2567
title: Passport
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-vision-language/einstein/guides/Detect-Text-in-Images/detect-text-in-standard-forms/standard-form-passport.md
canonical_url: https://developer.salesforce.com/docs/analytics/einstein-vision-language/guide/standard-form-passport.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6beecf085ddc57b373eb3b26ee58396915ae91382087e45992244731e7f151bb
products:
  - Salesforce Platform
---

# Passport

This table lists the entities returned by the OCR model for a passport. Supports passports only from Australia, Canada, United Kingdom, and United States.

| Entity name       | Additional info                                                             | Possible form keys                     |
| ----------------- | --------------------------------------------------------------------------- | -------------------------------------- |
| `authority`       |                                                                             | Authority                              |
| `code`            | Country code.                                                               | Code                                   |
| `country`         | Country code.                                                               |                                        |
| `date_of_birth`   |                                                                             | Date of birth                          |
| `expiration_date` |                                                                             | Date of expiration <br> Date of expiry |
| `first_name`      | Returned if the first name is on a separate line.                           | Given name.                            |
| `gender`          |                                                                             | Sex                                    |
| `issue_country`   | In some passports, the issuing country is in the Code field.                | Issuing Country                        |
| `issue_date`      |                                                                             | Date of issue <br> Date of Issue       |
| `last_name`       | Returned if the first name is on a separate line.                           | Surname                                |
| `name`            | Returns the full name.                                                      | Name                                   |
| `nationality`     |                                                                             | Nationality                            |
| `number`          |                                                                             | Passport No.<br> DOCUMENT No.          |
| `place_of_birth`  | Depending on the passport, this value can be a city or a state and country. | Place of birth                         |
| `type`            | Each country has their own passport types.                                  | Type/Type                              |
