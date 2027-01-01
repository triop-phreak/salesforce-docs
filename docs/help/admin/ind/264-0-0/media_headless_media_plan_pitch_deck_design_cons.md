---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f01b4ad82efd4e3419918889b034fcf05b51dbede73d8643a4086ce834e6b5f
title: Design Considerations for Creating a Media Plan and Pitch Deck
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_headless_media_plan_pitch_deck_design_cons.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_headless_media_plan_pitch_deck_design_cons.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0ff15063ab01bf7a74570f9d7a88a026b2372d4699f9d49d2c0138720f37d1e
description: Learn the essential scope guidelines and guardrails for AI-assisted media plan creation and pitch deck generation.
products:
  - Media
release: "264"
---
# Design Considerations for Creating a Media Plan and Pitch Deck

Learn the essential scope guidelines and guardrails for AI-assisted media plan creation and pitch deck generation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Media Cloud - Advanced with Agentforce For Media Addon and Request For Proposal Add On.</td></tr></tbody></table>

Review these design considerations and scope boundaries:

- The workflow creates a media plan, or adds line items and targeting to an existing plan. To change values on an existing plan or line item, the tool switches to the update workflow and then asks whether you want to continue.
- The tool fixes a segment's include or exclude setting on the line item when a product includes targeting for that segment. The tool skips values that the product already sets. If you request the opposite setting, the tool asks whether to proceed with the product's setting or drop the segment. The tool saves only targeting that applies to the product and tells you the values that it can't apply.
- The tool compares the plan's total price with your budget and shows the percentage allocated. It also checks the line item count and flight dates. Targeting isn't part of validation.
- The tool uses the product's default rate type or the default from its product classification when you don't specify a rate type. If you specify a rate type, makes sure that it matches one of your org's rate types. The tool lists the valid values and asks you to select when you don't specify a rate type.
- The workflow applies a product's default rate type when one exists. To override the default, specify an individual rate type. If you specify no rate type and no default exists, the workflow omits the rate type.
    
    A line item without a rate type sometimes prices incorrectly, so set a default rate type on the product or its classification.
- The workflow supports bundles. The tool adds the bundle and its default components and skips non-digital components. If the tool can't add a product, the tool explains why: the product is missing, isn't digital, lacks an active price book entry, or isn't a one-time product.
- The tool can't add line items or targeting to locked media plans.
- The tool waits for pricing to finish before it applies targeting when your org prices line items in the background after save. It applies targeting only to line items that finish successfully.
- The tool always asks for the budget and flight dates. It doesn't assume them.