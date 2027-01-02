---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a70b61bcd23878f199840bbea1d5e98a9cea0c34ad6fd59c360aa4be10bc614
title: Party Financial Asset Lien Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/business-apis/requests/connect-requests-party-financial-asset-lien-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-party-financial-asset-lien-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e5ca51c7a27f01bdeae863801eaff78d024234b4ed30cd95817f59bd9259311
products:
  - Industry Solutions
---

# Party Financial Asset Lien Input

Input representation of the lien details of the party financial asset.

## Properties

| Name              | Type                                                                             | Description                                                                                               | Required or Optional | Available Version |
| ----------------- | -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `currencyIsoCode` | String                                                                           | If multiple currencies are enabled, this field contains the currency ISO code associated with the record. | Optional             | 61.0              |
| `customFields`    | [Custom Fields Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-digital-lending-custom-fields-input.md)[] | Custom fields related to the lien of the party financial asset.                                           | Optional             | 61.0              |
| `isActive`        | Boolean                                                                          | Indicates whether the lien is active (`true`) or not (`false`).                                           | Optional             | 61.0              |
| `lienAmount`      | Double                                                                           | Amount of the lien.                                                                                       | Optional             | 61.0              |
| `lienHolder`      | String                                                                           | Name of the lien holder.                                                                                  | Optional             | 61.0              |
| `maturityDate`    | String                                                                           | Maturity date of the lien.                                                                                | Optional             | 61.0              |
| `recordTypeId`    | String                                                                           | ID of the record type assigned to this object.                                                            | Optional             | 61.0              |
