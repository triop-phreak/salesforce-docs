---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f7eb8ecd9cd636063fb68d9708e9b8c2d093b8b1cf53fcc61cb7af34fd807b4
title: Referral Marketing Data Kit Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_setup_data_cloud_kit_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_setup_data_cloud_kit_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d07689391015f8234f684ae6bd4879ac31a1fec8f28d13847b024a211ad509b
description: The Referral Marketing data kit includes a data stream bundle that helps your company send data from Referral Marketing to Data 360. The kit also includes data model objects (DMOs) and data lake objects (DLOs) that are specific to Referral Marketing. When you install the data kit, it adds field mappings and associates the DLOs with their corresponding DMOs.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Referral Marketing Data Kit Components

The Referral Marketing data kit includes a data stream bundle that helps your company send data from Referral Marketing to Data 360. The kit also includes data model objects (DMOs) and data lake objects (DLOs) that are specific to Referral Marketing. When you install the data kit, it adds field mappings and associates the DLOs with their corresponding DMOs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing and <span>Data 360</span></td></tr></tbody></table>

## Referral Marketing Data Streams

Here are the list of data streams that are available for Referral Marketing objects:

- Account
- Case
- Contact
- EngagementChannelType
- GameDefinition
- GameParticipantReward
- GameParticipant
- GameReward
- InternalOrganizationUnit
- JournalSubType
- JournalType
- LoyaltyPgmEngmtAttribute
- LoyaltyPgmMbrAttributeVal
- LoyaltyProgramMbrPromotion
- LoyaltyProgramMember
- LoyaltyProgram
- MarketSegment
- Product2
- ProductCatalog
- ProductCategory
- PromotionMarketSegment
- PromotionStageTemplate
- PromotionStage
- PromotionTemplate
- Promotion
- Referral
- TransactionJournal
- VoucherDefinition
- Voucher
- EngagementChannelType

## Referral Marketing DMOs and DLO Mappings

The Salesforce Standard Data Model package that's provided by default with Data 360 adds a list of unmapped DMOs for Referral Marketing objects in Data 360. These unmapped DMOs aren't associated with the DLOs. After you install the Referral Marketing data kit, DLOs with field mappings are added in Data 360 and associated with their corresponding DMOs.

Here’s the list of objects for which DLOs are created and mapped to DMOs in Data 360 by the Referral Marketing data kit:

- Account
- Account Contact
- Case
- Contact Point Address
- Contact Point Email
- Contact Point Phone
- Engagement Channel Type
- Game Definition
- Game Participant
- Game Participant Reward
- Individual
- Loyalty Journal Subtype
- Loyalty Journaltype
- Loyalty Program
- Loyalty Program Engagement Attribute
- Loyalty Program Member
- Loyalty Program Member Attribute Value
- Loyalty Program Member Promotion
- Loyalty Transaction Journal
- Market Segment
- Organization
- Product
- Product Catalog
- Product Category
- Promotion
- Promotion Market Segment
- Promotion Stage
- Promotion Stage Template
- Promotion Template
- Referral
- Voucher
- Voucher Definition

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_note.png)

Note To use Data Governance features, grant permissions to the listed objects per your chosen policy according to [Assign Data Access](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_access.htm&language=en_US). If you have more than one data space, you must grant access to objects in each data space. Object names in non default data spaces follow the convention of <DataSpace Prefix>\_<Object Name>.