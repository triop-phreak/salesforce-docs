---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ae5197a7c4f510c22bc68aa6eb814c6b01ab1569d5dc67a1f5fe6f25dcb4b2d
title: Party Financial Asset Lien Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/business-apis/responses/connect-responses-party-financial-asset-lien-result.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-party-financial-asset-lien-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d96c9d468a5d83a8e80595ce300a5b92356758e6a6f387aadf7899c964afdf9d
products:
  - Industry Solutions
---

# Party Financial Asset Lien Result

Output representation of the lien details of the party financial asset .

| Property Name            | Type                                                                                | Description                                                                                               | Filter Group and Version | Available Version |
| ------------------------ | ----------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `createdById`            | String                                                                              | ID of the user who created the record.                                                                    | Small, 61.0              | 61.0              |
| `createdDate`            | String                                                                              | Date when the record was created.                                                                         | Small, 61.0              | 61.0              |
| `currencyIsoCode`        | String                                                                              | If multiple currencies are enabled, this field contains the currency ISO code associated with the record. | Small, 61.0              | 61.0              |
| `customFields`           | [Custom Fields Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-digital-lending-custom-fields-result.md)[] | Custom fields related to the application form product.                                                    | Small, 61.0              | 61.0              |
| `id`                     | String                                                                              | Unique identifier of the lien associated to the party financial asset.                                    | Small, 61.0              | 61.0              |
| `isActive`               | Boolean                                                                             | Indicates whether a record alert is active (`true`) or not (`false`).                                     | Small, 61.0              | 61.0              |
| `lastModified​ById`      | String                                                                              | ID of the user who last modified this record.                                                             | Small, 61.0              | 61.0              |
| `lastModified​Date`      | String                                                                              | Date and time when a user last modified this record.                                                      | Small, 61.0              | 61.0              |
| `lienAmount`             | Double                                                                              | Amount of the lien.                                                                                       | Small, 61.0              | 61.0              |
| `lienHolder`             | String                                                                              | Holder of the lien.                                                                                       | Small, 61.0              | 61.0              |
| `maturityDate`           | String                                                                              | Maturity date of the lien.                                                                                | Small, 61.0              | 61.0              |
| `name`                   | String                                                                              | Name of the lien.                                                                                         | Small, 61.0              | 61.0              |
| `partyFinancial​AssetId` | String                                                                              | Party financial asset associated with the lien.                                                           | Small, 61.0              | 61.0              |
| `recordTypeId`           | String                                                                              | ID of the record type assigned to this object.                                                            | Small, 61.0              | 61.0              |
