---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed5d9b194c3a81e56c222591002d8422f96e746881df9b73ce94f3989e1e2f13
title: Party Financial Asset Additional Owner Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/business-apis/responses/connect-responses-party-financial-asset-additional-owner-result.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-party-financial-asset-additional-owner-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8206cae4e60d5ccb872edbb79c437dd8fa5e448e5a71a779d3c2acf46bee57d3
products:
  - Industry Solutions
---

# Party Financial Asset Additional Owner Result

Output representation of the details of the additional owner of the party financial asset.

| Property Name             | Type                                                                                | Description                                                                                               | Filter Group and Version | Available Version |
| ------------------------- | ----------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `accountId`               | String                                                                              | Account associated with the additional owner.                                                             | Small, 61.0              | 61.0              |
| `applicantId`             | String                                                                              | Applicant associated with the additional owner of the financial asset.                                    | Small, 61.0              | 61.0              |
| `contactId`               | String                                                                              | Contact associated with the additional owner.                                                             | Small, 61.0              | 61.0              |
| `createdById`             | String                                                                              | ID of the user who created the record.                                                                    | Small, 61.0              | 61.0              |
| `createdDate`             | String                                                                              | Date the record was created.                                                                              | Small, 61.0              | 61.0              |
| `currencyIsoCode`         | String                                                                              | If multiple currencies are enabled, this field contains the currency ISO code associated with the record. | Small, 61.0              | 61.0              |
| `customFields`            | [Custom Fields Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-digital-lending-custom-fields-result.md)[] | Custom fields related to the application form product.                                                    | Small, 61.0              | 61.0              |
| `id`                      | String                                                                              | Unique identifier of the additional owner of the party financial asset                                    | Small, 61.0              | 61.0              |
| `lastModified​ById`       | String                                                                              | ID of the user who last modified this record.                                                             | Small, 61.0              | 61.0              |
| `lastModified​Date`       | String                                                                              | Date and time when a user last modified this record.                                                      | Small, 61.0              | 61.0              |
| `name`                    | String                                                                              | Name of the application form product record.                                                              | Small, 61.0              | 61.0              |
| `ownershipShare​Percent`  | Double                                                                              | Percentage of the asset ownership between the primary and additional owner.                               | Small, 61.0              | 61.0              |
| `partyFinancial​AssetId`  | String                                                                              | Asset associated with the additional owner.                                                               | Small, 61.0              | 61.0              |
| `partyProfileId`          | String                                                                              | Party profile associated with the additional owner of the financial asset.                                | Small, 61.0              | 61.0              |
| `recordTypeId`            | String                                                                              | ID of the record type assigned to this object.                                                            | Small, 61.0              | 61.0              |
| `sourceSystem​Identifier` | String                                                                              | Unique identifier of the record in an external system.                                                    | Small, 61.0              | 61.0              |
