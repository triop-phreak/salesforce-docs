---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 18004168dd7b2b6e77b3639248985a3423f20e46645c4348f5f424df5d4becc0
title: Party Financial Asset Additional Owner Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/business-apis/requests/connect-requests-party-financial-asset-additional-owner-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-party-financial-asset-additional-owner-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46214cc552e8c6c45534566ce35705621f0d2d94c8ba9d4678e80039c048d987
products:
  - Industry Solutions
---

# Party Financial Asset Additional Owner Input

Input representation of the details of the additional owner of the party financial asset.

## Properties

| Name                      | Type                                                                             | Description                                                                                               | Required or Optional | Available Version |
| ------------------------- | -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `accountId`               | String                                                                           | Account associated with the additional owner.                                                             | Optional             | 61.0              |
| `applicantId`             | String                                                                           | Applicant associated with the additional owner of the financial asset.                                    | Optional             | 61.0              |
| `contactId`               | String                                                                           | Contact associated with the additional owner.                                                             | Optional             | 61.0              |
| `currencyIsoCode`         | String                                                                           | If multiple currencies are enabled, this field contains the currency ISO code associated with the record. | Optional             | 61.0              |
| `customFields`            | [Custom Fields Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-digital-lending-custom-fields-input.md)[] | Custom fields related to the additional owner of the party financial asset.                               | Optional             | 61.0              |
| `ownershipShare​Percent`  | Double                                                                           | Percentage of the asset ownership between the primary and additional owner.                               | Optional             | 61.0              |
| `partyProfileId`          | String                                                                           | Party profile associated with the additional owner of the financial asset.                                | Optional             | 61.0              |
| `recordTypeId`            | String                                                                           | ID of the record type assigned to this object.                                                            | Optional             | 61.0              |
| `sourceSystem​Identifier` | String                                                                           | Unique identifier of the record in an external system.                                                    | Optional             | 61.0              |
