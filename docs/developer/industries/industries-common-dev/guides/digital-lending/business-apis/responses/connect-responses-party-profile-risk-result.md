---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c98111828b807a491d74663e3aa3442ff5e9227e61cc7f263e884d9a5d819d4e
title: Party Profile Risk Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/business-apis/responses/connect-responses-party-profile-risk-result.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-party-profile-risk-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d48f942e9197ede6f37c5191de6d8866d571e7d3101460970deefe8c74557544
products:
  - Industry Solutions
---

# Party Profile Risk Result

Output representation of the party profile risk result.

| Property Name             | Type                                                                                | Description                                                                                         | Filter Group and Version | Available Version |
| ------------------------- | ----------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `createdById`             | String                                                                              | ID of the user who created the record.                                                              | Small, 61.0              | 61.0              |
| `createdDate`             | String                                                                              | Date when the record was created.                                                                   | Small, 61.0              | 61.0              |
| `customFields`            | [Custom Fields Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-digital-lending-custom-fields-result.md)[] | Custom fields related to the application form product.                                              | Small, 61.0              | 61.0              |
| `id`                      | String                                                                              | Unique identifier of the party profile risk.                                                        | Small, 61.0              | 61.0              |
| `isRiskOverridden`        | Boolean                                                                             | Indicates whether the risk assessment result of the party was overridden (`true`) or not (`false`). | Small, 61.0              | 61.0              |
| `lastModified​ById`       | String                                                                              | ID of the user who last modified this record.                                                       | Small, 61.0              | 61.0              |
| `lastModified​Date`       | String                                                                              | Date and time when a user last modified this record.                                                | Small, 61.0              | 61.0              |
| `name`                    | String                                                                              | Name of the party profile risk record.                                                              | Small, 61.0              | 61.0              |
| `overriddenRisk​Category` | String                                                                              | Risk category that's overridden for a party after the assessment is complete.                       | Small, 61.0              | 61.0              |
| `ownerId`                 | String                                                                              | ID of the user who owns this record.                                                                | Small, 61.0              | 61.0              |
| `partyProfileId`          | String                                                                              | ID of the party profile related to the party profile risk.                                          | Small, 61.0              | 61.0              |
| `recordTypeId`            | String                                                                              | ID of the record type assigned to this object.                                                      | Small, 61.0              | 61.0              |
| `riskCategory`            | String                                                                              | Risk category that's assigned to a party profile after the assessment is complete.                  | Small, 61.0              | 61.0              |
| `riskOverridden​ById`     | String                                                                              | ID of the user who overrode the risk assessment result of the party.                                | Small, 61.0              | 61.0              |
| `riskOverride​Reason`     | String                                                                              | Reason for overriding the risk assessment result of the party.                                      | Small, 61.0              | 61.0              |
| `type`                    | String                                                                              | Type of risk assessment.                                                                            | Small, 61.0              | 61.0              |
