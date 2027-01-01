---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 639949da1cc03031a2afcf9808c190984b248c62ce2691e147b0c69c43a88e90
title: Loyalty Management Data Kit Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_data_cloud_bundle.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_data_cloud_bundle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1506c6661b9fa1346017c0ec23540fb0d367b34f83c4d4245a2bf3123fd5d71e
description: The Loyalty Management data kit consists of a set of data stream bundles that enable your company to send data from Loyalty Management objects to Data Cloud. Along with the data stream bundles, the data kit consists of data model objects (DMOs). The data kits also add field mappings to data lake objects (DLOs) and associate the DLOs with their corresponding DMOs for objects that are available with your Loyalty Management license.
products:
  - Loyalty Management
release: "264"
---
# Loyalty Management Data Kit Components

The Loyalty Management data kit consists of a set of data stream bundles that enable your company to send data from Loyalty Management objects to Data Cloud. Along with the data stream bundles, the data kit consists of data model objects (DMOs). The data kits also add field mappings to data lake objects (DLOs) and associate the DLOs with their corresponding DMOs for objects that are available with your Loyalty Management license.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management and Data Cloud</td></tr></tbody></table>

## Loyalty Management Data Kits

Loyalty Management provides these data kits:

- Loyalty Management Starter
- Loyalty Management Growth
- Loyalty Management Advanced.

Data kits build upon each other sequentially. For example, if you have the Growth license, you must install the Starter data kit and then the Growth data kit.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note To send data for the LoyaltyAggrPointExprLedger object to Data Cloud, ensure that the Consolidate Member Points for Expiration setting is turned on in the org.

## Loyalty Management Data Streams

Here's the list of data streams that are available for each Loyalty Management license:

- Loyalty Management - Starter
    - Account
    - Benefit
    - BenefitType
    - Case
    - Contact
    - EngagementChannelType
    - GameDefinition
    - GameParticipant
    - GameParticipantReward
    - GameReward
    - JournalSubType
    - JournalType
    - LoyaltyAggrPointExprLedger
    - LoyaltyLedger
    - LoyaltyMemberCurrency
    - LoyaltyMembershipLifecycle
    - LoyaltyMemberTier
    - LoyaltyPartnerProduct
    - LoyaltyPgmEngmtAttribute
    - LoyaltyPgmEngmtAttrProm
    - LoyaltyPgmMbrAttributeVal
    - LoyaltyPgmPartnerPromotion
    - LoyaltyProgram
    - LoyaltyProgramCurrency
    - LoyaltyProgramMbrPromotion
    - LoyaltyProgramMember
    - LoyaltyProgramMemberCase
    - LoyaltyProgramMemberMerge
    - LoyaltyProgramPartner
    - LoyaltyTier
    - LoyaltyTierBenefit
    - LoyaltyTierGroup
    - LoyaltyTierMshpFeeOption
    - LoyaltyTierPromotion
    - MarketSegment
    - Product2
    - ProductCatalog
    - ProductCategory
    - Promotion
    - PromotionLoyaltyPtnrProdt
    - PromotionMarketSegment
    - TransactionJournal
    - UnitOfMeasure
    - User
    - UserRole
    - Voucher
    - VoucherDefinition
- Loyalty Management - Growth
    - LoyaltyLedgerTraceability
    - LoyaltyPgmGroupMbrRlnsp
    - LoyaltyProgramBadge
    - LoyaltyProgramMemberBadge
    - MemberBenefit
- Loyalty Management - Advanced
    - LoyaltyPgmMbrLinkedPtnr
    - LoyaltyPgmPartnerCurrency
    - LoyaltyPgmPtnrLdgrSummary
    - LoyaltyPgmPtnrPrepaidPack
    - LoyaltyProgramPartnerLedger

## Loyalty Management DMOs and DLO Mappings

The Salesforce Standard Data Model package that's provided by default with Data Cloud adds a list of unmapped DMOs for Loyalty Management objects in Data Cloud. These unmapped DMOs aren't associated with the DLOs. After you install the Loyalty Management data kit, DLOs with field mappings are added in Data Cloud and associated with their corresponding DMOs. Depending on your Loyalty Management license, the list of DMOs and DLO mappings that are provided by the data kit differ.

Here’s the list of objects for which DLOs are created and mapped to DMOs in Data Cloud by the Loyalty Management data kit:

- Loyalty Management - Starter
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
    - Game Reward
    - Individual
    - Loyalty Aggr Point Expiration Ledger
    - Loyalty Benefit
    - Loyalty Benefit Type
    - Loyalty Journal Subtype
    - Loyalty Journal Type
    - Loyalty Ledger
    - Loyalty Member Currency
    - Loyalty Member Tier
    - Loyalty Membership Lifecycle
    - Loyalty Partner Product
    - Loyalty Pgm Engmt Attribute Promotion
    - Loyalty Program
    - Loyalty Program Currency
    - Loyalty Program Engagement Attribute
    - Loyalty Program Member
    - Loyalty Program Member Attribute Value
    - Loyalty Program Member Case
    - Loyalty Program Member Merge
    - Loyalty Program Member Promotion
    - Loyalty Program Partner
    - Loyalty Program Partner Promotion
    - Loyalty Tier
    - Loyalty Tier Benefit
    - Loyalty Tier Group
    - Loyalty Tier Membership Fee Option
    - Loyalty Tier Promotion
    - Loyalty Transaction Journal
    - Market Segment
    - Product
    - Product Catalog
    - Product Category
    - Promotion
    - Promotion Loyalty Partner Product
    - Promotion Market Segment
    - Unit of Measure
    - User
    - User Role
    - Voucher
    - Voucher Definition
- Loyalty Management - Growth
    - Loyalty Ledger Traceability
    - Loyalty Pgm Group Member Relationship
    - Loyalty Program Badge
    - Loyalty Program Member Badge
    - Member Benefit
- Loyalty Management - Advanced
    - Loyalty Program Partner Currency
    - Loyalty Program Partner Ledger
    - Loyalty Program Partner Ledger Summary
    - Loyalty Program Partner Prepaid Pack

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note To use Data Governance features, grant permissions to the listed objects per your chosen policy according to [Assign Data Access](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_access.htm&language=en_US). If you have more than one data space, you must grant access to objects in each data space. Object names in non default data spaces follow the convention of <DataSpace Prefix>\_<Object Name>.