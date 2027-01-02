---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98953435f9bf9c2db38f6410d79efc05d10cc71be56b76b8b308b0cd593fa691
title: Party Credit Profile Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/business-apis/responses/connect-responses-party-credit-profile-result.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-party-credit-profile-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 96fef78450e7d5cab340dce941ac9c0c32b417ef4b0a44691e501e28aa16790f
products:
  - Industry Solutions
---

# Party Credit Profile Result

Output representation of the request to create the party credit profile.

| Property Name                 | Type                                                                                | Description                                                | Filter Group and Version | Available Version |
| ----------------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------- | ------------------------ | ----------------- |
| `createdById`                 | String                                                                              | ID of the user who created the party credit profile.       | Small, 61.0              | 61.0              |
| `createdDate`                 | String                                                                              | Date when the party credit profile was created.            | Small, 61.0              | 61.0              |
| `creditBureau​Name`           | String                                                                              | Name of the credit bureau.                                 | Small, 61.0              | 61.0              |
| `creditPrfl​ReportIdentifier` | String                                                                              | Identifier of the credit profile report.                   | Small, 61.0              | 61.0              |
| `creditScore`                 | Integer                                                                             | Credit score details.                                      | Small, 61.0              | 61.0              |
| `creditScoreDate`             | String                                                                              | Date of the credit score.                                  | Small, 61.0              | 61.0              |
| `customFields`                | [Custom Fields Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-digital-lending-custom-fields-result.md)[] | Details of the custom fields.                              | Small, 61.0              | 61.0              |
| `id`                          | String                                                                              | ID of the party created profile.                           | Small, 61.0              | 61.0              |
| `lastModified​ById`           | String                                                                              | ID of the user who last modified the party credit profile. | Small, 61.0              | 61.0              |
| `lastModified​Date`           | String                                                                              | Date and time when a user last modified this record.       | Small, 61.0              | 61.0              |
| `name`                        | String                                                                              | Name of the party credit profile.                          | Small, 61.0              | 61.0              |
| `ownerId`                     | String                                                                              | ID of the user who owns this record.                       | Small, 61.0              | 61.0              |
| `partyId`                     | String                                                                              | ID of the party record.                                    | Small, 61.0              | 61.0              |
| `partyProfileId`              | String                                                                              | ID of the party profile.                                   | Small, 61.0              | 61.0              |
| `recordTypeId`                | String                                                                              | ID of the record type.                                     | Small, 61.0              | 61.0              |
