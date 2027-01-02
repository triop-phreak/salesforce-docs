---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cca5783cc47e2baf0b46dd7e2e5c69e6f72e8d69f5ab5cf94e263e6e0c18025e
title: Fundraising Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/standard-objects/npc-fundraising-standard-objects.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-standard-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b449321a3272a03fcc87966a6c1bfce8b029bee6d11a9f3c3b375aaa15cde58
products:
  - Nonprofit
---

# Fundraising Standard Objects

Fundraising data model provides objects and fields to manage gifts and donors for your nonprofit or education organization.

| Required Editions                                                        |
| ------------------------------------------------------------------------ |
| Available in: Lightning Experience                                       |
| Available in: **Enterprise**, **Unlimited**, and **Developer** Editions. |

- **[DocGenerationQueryResult](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-api-objects-docgenerationqueryresult.md)**

  Represents information, including a report, template, and process lookup, for a document generation job. This object is available in API version 61.0 and later.

- **[DonorGiftConcept](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/fundraising-api-objects-donorgiftconcept.md)**

  The initial idea or proposal for a gift, including the donor’s intent and preliminary purpose. This object is available in API version 64.0 and later.

- **[DonorGiftConceptOpportunity](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/fundraising-api-objects-donorgiftconceptopportunity.md)**

  The junction between a Donor Gift Concept and an Opportunity. This object is available in API version 66.0 and later.

- **[DonorGiftSummary](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-api-objects-donorgiftsummary.md)**

  Represents gift summaries for accounts and contacts. This object is available in API version 59.0 and later.

- **[GiftActuarialEntry](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/fundraising-api-objects-giftactuarialentry.md)**

  Represents the foundational data for calculating the future value of a planned gift, including life expectancy and discount rates. This object is available in API version 65.0 and later.

- **[GiftStewardship](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/fundraising-api-objects-giftstewardship.md)**

  Represents stewardship of a gift by a contact or an organization that isn't a donor. This object is available in API version 65.0 and later.

- **[GiftStewardshipActivity](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/fundraising-api-objects-giftstewardshipactivity.md)**

  Represents an activity carried out as part of gift stewardship. This object is available in API version 65.0 and later.

- **[GiftAgreement](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/fundraising-api-objects-giftagreement.md)**

  The agreement to accept a gift. This object is available in API version 64.0 and later.

- **[GiftBatch](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-api-objects-giftbatch.md)**

  Represents the details and status of the batch of gifts. This object is available in API version 59.0 and later.

- **[GiftCommitment](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-api-objects-giftcommitment.md)**

  Represents the commitment made by a donor. This object is available in API version 59.0 and later.

- **[GiftCmtChangeAttrLog](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-api-objects-giftcmtchangeattrlog.md)**

  Represents the history of changes to a Gift Commitment over time with attribution to the source campaign or source code attributed to that change. This object is available in API version 60.0 and later.

- **[GiftCommitmentSchedule](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-api-objects-giftcommitmentschedule.md)**

  Represents the schedule for fulfilling the commitment. This object is available in API version 59.0 and later.

- **[GiftDefaultDesignation](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-api-objects-giftdefaultdesignation.md)**

  Represents the default designation for gifts that originate from an opportunity, campaign, or commitment. This object is available in API version 59.0 and later.

- **[GiftDefaultSoftCredit](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-api-objects-giftdefaultsoftcredit.md)**

  Represents the default allocation for soft credits on gift commitment transactions that are created by a recurrence engine and credited to constituents who influenced the commitment. This object is available in API version 62.0 and later.

- **[GiftDesignation](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-api-objects-giftdesignation.md)**

  Represents a designation that can be assigned to a gift transaction. This object is available in API version 59.0 and later.

- **[GiftEntry](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-api-objects-giftentry.md)**

  Represents gifts created individually or in a batch before they're processed and logged in their target records. After processing, these records serve as an audit trail for gift transactions. This object is available in API version 59.0 and later.

- **[GiftRefund](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-api-objects-giftrefund.md)**

  Represents a refund of a gift. This object is available in API version 59.0 and later.

- **[GiftSoftCredit](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-api-objects-giftsoftcredit.md)**

  Represents the soft credit attributed to a person or organization for the gift transaction. This object is available in API version 59.0 and later.

- **[GiftTransaction](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-api-objects-gifttransaction.md)**

  Represents a completed transaction from a gift. This object is available in API version 59.0 and later.

- **[GiftTransactionDesignation](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-api-objects-gifttransactiondesignation.md)**

  Represents a junction between a gift transaction and a gift designation. This object is available in API version 59.0 and later.

- **[GiftTribute](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-api-objects-gifttribute.md)**

  Represents the details and status of the gift tribute. This object is available in API version 59.0 and later.

- **[GiftValueForecast](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/fundraising-api-objects-giftvalueforecast.md)**

  The past, current, and projected monetary value of a gift. This object is available in API version 64.0 and later.

- **[GratefulPersonInvolvement](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/fundraising-api-objects-gratefulpersoninvolvement.md)**

  Represents a person’s contextual relationship of gratitude with an institution, capturing the originating program or experience, attribution context, consent status, and engagement or solicitation constraints. This object is available in API version 67.0 and later.

- **[OutreachSourceCode](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-api-objects-outreachsourcecode.md)**

  Represents information about a source code that's associated with an outreach campaign. This object is available in API version 59.0 and later.

- **[OutreachSummary](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-api-objects-outreachsummary.md)**

  Represents a summary of results of the outreach campaign. This object is available in API version 59.0 and later.

- **[PartyCategory](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/fundraising-api-objects-partycategory.md)**

  The criteria for categorizing contacts and accounts based on specific classification information for a specified time period. This object is available in API version 64.0 and later.

- **[PartyPhilanthropicAssessment](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/sforce-api-objects-partyphilanthropicassessment.md)**

  Represents a formalized assessment of wealth when a rating takes place, such as a third-party wealth assessment, a property valuation, a financial asset assessment, or an internal assessment. This object is available in API version 63.0 and later.

- **[PartyPhilanthropicIndicator](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/sforce-api-objects-partyphilanthropicindicator.md)**

  Represents an unconfirmed or soft indication that highlights a person's wealth or growth potential. This object is available in API version 63.0 and later.

- **[PartyPhilanthropicMilestone](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/sforce-api-objects-partyphilanthropicmilestone.md)**

  Represents philanthropic activities and financial status for a period of time. This object is available in API version 63.0 and later.

- **[PartyPhilanthropicOccurrence](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/sforce-api-objects-partyphilanthropicoccurrence.md)**

  xxx This object is available in API version XX.0 and later.

- **[PartyPhilanthropicRsrchPrfl](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/fundraising-api-objects-partyphilanthropicrsrchprfl.md)**

  Captures information associated with a contact or an organization in a many-to-one relationship. Serves as a pivot point for research on the person or organization. This object is available in API version 64.0 and later.

- **[PaymentInstrument](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-api-objects-paymentinstrument.md)**

  Represents the details related to the Payment Instrument used to complete the transaction. This object is available in API version 60.0 and later.

- **[PlannedGift](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/fundraising-api-objects-plannedgift.md)**

  A complex gift such as an annuity, bequest, or trust. This object is available in API version 64.0 and later.

- **[PlannedGiftAnnuityRate](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/fundraising-api-objects-plannedgiftannuityrate.md)**

  The rate used to calculate payments for a charitable gift annuity. This object is available in API version 64.0 and later.

- **[PlannedGiftPerformance](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/fundraising-api-objects-plannedgiftperformance.md)**

  The performance of a planned gift over time, including returns, expenses, and net value. This object is available in API version 64.0 and later.
