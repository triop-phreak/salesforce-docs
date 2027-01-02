---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80896c6fcc065aa2431aa81db5938afa233ddc670da7d7df466358f6614ce59f
title: Party Financial Liability Borrower Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/business-apis/requests/connect-requests-party-financial-liability-borrower-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-party-financial-liability-borrower-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be543890bd6c4374deb6357cbbe22cd0d1e74ed50582d39419ebb6e759346212
products:
  - Industry Solutions
---

# Party Financial Liability Borrower Input

Input representation of the borrower details of the party financial liability.

## Properties

| Name                      | Type                                                                             | Description                                                                                | Required or Optional | Available Version |
| ------------------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | -------------------- | ----------------- |
| `accountId`               | String                                                                           | Account ID associated with the borrower of the party financial liability.                  | Optional             | 61.0              |
| `applicantId`             | String                                                                           | Applicant ID associated with the borrower of the party financial liability.                | Optional             | 61.0              |
| `contactId`               | String                                                                           | Contact ID associated with the borrower of the party financial liability.                  | Optional             | 61.0              |
| `customFields`            | [Custom Fields Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-digital-lending-custom-fields-input.md)[] | Custom fields related to the borrower of the party financial liability.                    | Optional             | 61.0              |
| `partyProfileId`          | String                                                                           | Party profile ID associated with the borrower of the party financial liability.            | Optional             | 61.0              |
| `recordTypeId`            | String                                                                           | ID of the record type assigned to this object.                                             | Optional             | 61.0              |
| `sharePercent`            | Double                                                                           | Percentage of the asset shared between the primary and additional owner.                   | Optional             | 61.0              |
| `sourceSystem​Identifier` | String                                                                           | Unique identifier of the borrower of the party financial liability in the external system. | Optional             | 61.0              |
