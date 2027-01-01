---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ea9022635aeab532799e65a64e4171832b392dc2f5377844588d46a7a081449
title: Create and Update Records for 46 More Objects in Salesforce in Claude
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_salesforce_in_claude_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_salesforce_in_claude_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20255fd00a32ab593755c7b5dd6f69acbc06f6b5888b3665d4f1eb0f43dd5bc5
description: With Salesforce in Claude, you can now create and update Salesforce records for 46 more objects directly from Claude, with the same field-level validation rules as enforced in Lightning Experience.
products:
  - Cross Cloud
release: "264"
---
# Create and Update Records for 46 More Objects in Salesforce in Claude

With Salesforce in Claude, you can now create and update Salesforce records for 46 more objects directly from Claude, with the same field-level validation rules as enforced in Lightning Experience.

**Where:** This change applies to Salesforce data accessed through Claude from Lightning Experience, Salesforce Classic, and the Salesforce mobile app, in Enterprise, Performance, Unlimited, and Developer editions. Requires Claude Enterprise.

**When:** This change begins rolling out the week of November 2, 2026.

**How:** No new setup is needed if your Claude admin has already enabled record create and update capabilities in the Salesforce MCP server's settings.

Salesforce in Claude can create and update records for these additional objects. For the full list of supported objects and more details, see [How Record Creation and Updates Work in Salesforce in Claude (Beta)](https://help.salesforce.com/s/articleView?id=platform.salesforce_in_claude_record_crud.htm&language=en_US).

Sales Engagement and Quotes

- ActionCadence
- ActionCadenceStep
- ActionCadenceStepVariant
- CallTemplate
- Quote
- QuoteLineItem

Carts and Checkout

- CartCheckoutSession
- CartDeliveryGroup
- CartItem
- CartItemPriceAdjustment
- CartItemRelationship
- CartTax
- CartValidationOutput
- WebCart
- WebCartActivityLog
- WebCartAdjustmentBasis
- WebCartAdjustmentGroup

Promotions

- Coupon
- Promotion
- PromotionDataTranslation
- PromotionLineItemRule
- PromotionMarketSegment
- PromotionQualifier
- PromotionSegment
- PromotionSegmentBuyerGroup
- PromotionSegmentSalesStore
- PromotionTarget

Orders and Payments

- Order
- OrderItem
- OrderSummary
- OrderItemSummary
- OrderItemSummaryRelationship
- OrderAdjustmentGroup
- OrderAdjustmentGroupSummary
- OrderItemAdjustmentLineItem
- OrderItemAdjustmentLineSummary
- OrderItemRelationship
- OrderItemTaxLineItem
- OrderItemTaxLineItemSummary
- OrderPaymentSummary
- PaymentAuthorization
- PaymentGroup

Notes, Files, and Templates

- ContentDocumentLink
- ContentNote
- Note
- EmailTemplate

#### See Also

- [Create and Update Records in Salesforce in Claude (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_salesforce_in_claude_write.htm&release=264.0.0&type=5 "With Salesforce in Claude, you can now create and update Salesforce records directly from Claude with the same field-level validation rules enforced in Lightning Experience. Previously, all Salesforce in Claude activity was read-only or created drafts for manual review.")
- [Access Salesforce Context Without Leaving Claude (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_salesforce_in_claude.htm&release=264.0.0&type=5 "Get deal health, pipeline risk, and account context surfaced directly in your Claude conversation, backed by your org's live Salesforce data. A secure Salesforce MCP (Model Context Protocol) connection and pre-built skills put these insights a request away, so there's no separate integration to build. This beta is read only at launch. Claude surfaces Salesforce data and insights.")