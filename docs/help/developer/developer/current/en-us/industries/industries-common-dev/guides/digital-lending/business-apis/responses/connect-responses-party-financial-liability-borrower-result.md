---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80675f50546efa83128533571122e94cb4c6ca621be6c9d78c26962ebfa93a88
title: Party Financial Liability Borrower Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/business-apis/responses/connect-responses-party-financial-liability-borrower-result.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-party-financial-liability-borrower-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92d34db04a61d27d1fe5b2a78723d09e0965c83782b5ccceec91db49753937a3
products:
  - Industry Solutions
---

# Party Financial Liability Borrower Result

Output representation of the borrower details of the party financial liability.

| Property Name                | Type                                                                                | Description                                                                                        | Filter Group and Version | Available Version |
| ---------------------------- | ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `accountId`                  | String                                                                              | Account ID associated with the borrower of the party financial liability.                          | Small, 61.0              | 61.0              |
| `applicantId`                | String                                                                              | Applicant ID associated with the borrower of the party financial liability.                        | Small, 61.0              | 61.0              |
| `contactId`                  | String                                                                              | Contact ID associated with the borrower of the party financial liability.                          | Small, 61.0              | 61.0              |
| `createdById`                | String                                                                              | ID of the user who created the record.                                                             | Small, 61.0              | 61.0              |
| `createdDate`                | String                                                                              | Date when the record was created.                                                                  | Small, 61.0              | 61.0              |
| `customFields`               | [Custom Fields Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-digital-lending-custom-fields-result.md)[] | Custom fields related to the application form product.                                             | Small, 61.0              | 61.0              |
| `id`                         | String                                                                              | Unique identifier of the application form product.                                                 | Small, 61.0              | 61.0              |
| `lastModified​ById`          | String                                                                              | ID of the user who last modified this record.                                                      | Small, 61.0              | 61.0              |
| `lastModified​Date`          | String                                                                              | Date and time when a user last modified this record.                                               | Small, 61.0              | 61.0              |
| `name`                       | String                                                                              | Name of the application form product record.                                                       | Small, 61.0              | 61.0              |
| `ownerId`                    | String                                                                              | Name of the borrower record associated to the party financial liability.                           | Small, 61.0              | 61.0              |
| `partyFinancial​LiabilityId` | String                                                                              | ID of the party financial liability associated with the borrower of the party financial liability. | Small, 61.0              | 61.0              |
| `partyProfileId`             | String                                                                              | ID of the party profile associated with the borrower of the party financial liability.             | Small, 61.0              | 61.0              |
| `recordTypeId`               | String                                                                              | ID of the record type assigned to this object.                                                     | Small, 61.0              | 61.0              |
| `sharePercent`               | Double                                                                              | Percentage of the asset shared between the primary and additional owner.                           | Small, 61.0              | 61.0              |
| `sourceSystem​Identifier`    | String                                                                              | Unique identifier of the borrower of the party financial liability in the external system.         | Small, 61.0              | 61.0              |
