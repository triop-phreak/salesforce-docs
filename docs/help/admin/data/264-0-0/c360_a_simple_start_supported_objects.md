---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a0c67108f8874a783b7c26d141039d15a146af6c70ee004e1505558473b84bf
title: Supported CRM Objects for Simple Start
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_simple_start_supported_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_simple_start_supported_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db444cfab0b076ebf438d51783ffcbdd03f85bd5dbcf3c5cc34ab3df4dde4f09
description: Simple Start creates inactive data streams and data lake objects (DLOs) for the supported standard CRM objects in your home org. For source objects with Salesforce-provided standard mappings, Simple Start also creates the applicable data model object (DMO) mappings. Review the generated schema and mappings before you activate a data stream.
products:
  - Data 360
release: "264"
---
# Supported CRM Objects for Simple Start

Simple Start creates inactive data streams and data lake objects (DLOs) for the supported standard CRM objects in your home org. For source objects with Salesforce-provided standard mappings, Simple Start also creates the applicable data model object (DMO) mappings. Review the generated schema and mappings before you activate a data stream.

## CRM, Service, and Marketing Objects

 
| object | api name |
| --- | --- |
| Account | Account |
| Contact | Contact |
| Data Category | DataCategory |
| Data Category Group | DataCategoryGroup |
| Campaign | Campaign |
| Market Segment | MarketSegment |
| List Email | ListEmail |
| Managed Content | ManagedContent |
| Engagement Channel Type | EngagementChannelType |
| Opportunity Contact Role | OpportunityContactRole |
| Business Hours | BusinessHours |
| Event Relation | EventRelation |

## Product, Pricing, and Promotion Objects

 
| object | api name |
| --- | --- |
| Promotion | Promotion |
| Product Category | ProductCategory |
| Price Book | Pricebook2 |
| Price Book Entry | PricebookEntry |
| Period | Period |

## Loyalty Management Objects

 
| object | api name |
| --- | --- |
| Loyalty Program | LoyaltyProgram |
| Loyalty Member Tier | LoyaltyMemberTier |
| Loyalty Member Currency | LoyaltyMemberCurrency |
| Loyalty Tier | LoyaltyTier |
| Loyalty Program Member Promotion | LoyaltyProgramMbrPromotion |
| Loyalty Tier Group | LoyaltyTierGroup |
| Loyalty Program Currency | LoyaltyProgramCurrency |
| Loyalty Tier Benefit | LoyaltyTierBenefit |
| Loyalty Partner Product | LoyaltyPartnerProduct |
| Loyalty Program Partner | LoyaltyProgramPartner |
| Loyalty Program Member Case | LoyaltyProgramMemberCase |
| Loyalty Aggregated Point Expiration Ledger | LoyaltyAggrPointExprLedger |
| Loyalty Program Engagement Attribute | LoyaltyPgmEngmtAttribute |
| Loyalty Program Member Attribute Value | LoyaltyPgmMbrAttributeVal |
| Loyalty Program Engagement Attribute Promotion | LoyaltyPgmEngmtAttrProm |
| Loyalty Program Partner Promotion | LoyaltyPgmPartnerPromotion |
| Loyalty Program Group Member Relationship | LoyaltyPgmGroupMbrRlnsp |
| Loyalty Program Badge | LoyaltyProgramBadge |