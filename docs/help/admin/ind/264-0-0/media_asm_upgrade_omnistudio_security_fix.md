---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af05fe27d3a9abac77000031af92afdd90d2b02885f48d86342d35046d5170ba
title: Fully Qualified Namespace Requirement for Package Classes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_upgrade_omnistudio_security_fix.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_upgrade_omnistudio_security_fix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00058cfcd47d9426efe8a32de5c478d9fb70a4b6e870667f76d03209f0d0e90f
description: Apply fully qualified namespaces to both built-in and custom Integration Procedures and Data Mappers to ensure uninterrupted remote action calls in Omnistudio Standard Runtime. Including the required namespace prevents class-not-found errors during remote action calls in Omnistudio. Use fully qualified names for all invoked package classes to ensure uninterrupted updates for line items and other built-in components.
products:
  - Media
release: "264"
---
# Fully Qualified Namespace Requirement for Package Classes

Apply fully qualified namespaces to both built-in and custom Integration Procedures and Data Mappers to ensure uninterrupted remote action calls in Omnistudio Standard Runtime. Including the required namespace prevents class-not-found errors during remote action calls in Omnistudio. Use fully qualified names for all invoked package classes to ensure uninterrupted updates for line items and other built-in components.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Growth or Media Cloud- Advanced</td></tr></tbody></table>

Here's a list of built-in Integration Procedures and Data Mappers that require this update:

- Integration Procedures
    - sfiAds\_ExplicitABPUpdateLineItem
    - ssfiAds\_FetchDependantFieldValues
    - vlpAds\_UpdateConfigurePlacements
    - sfiAds\_GetMediaPlanPlacements
    - sfiAds\_QLIAddPlacementForTemplate
    - sfiAds\_RadioCloneLineItems
    - VPL\_CheckInventory
    - vplAds\_QuoteToOrder
    - sfiAds\_UpdateQuoteOpportunity
    - sfiAds\_revertAttribute
    - sfiAds\_AutoAddPlacement
    - vplAds\_RemoveDiscountFromCart
- Data Mappers
    - vplAdsFetchProrityByAdspace
    - GAMCreateLineItemJsonToJsonRequest
    - GAMUpdateLineItemJsonToJsonRequest