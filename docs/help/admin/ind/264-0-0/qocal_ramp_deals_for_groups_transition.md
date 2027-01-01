---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 019b74c387b24e0b2340b464097ee17f59948d8662f2fcc5eed279f2fdaea93f
title: Ramp Deals for Lines vs. Ramp Deals for Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_ramp_deals_for_groups_transition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_ramp_deals_for_groups_transition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71b2f1051102f42a89aaba042dc6f7e4c4b25aa675b5ce26a055182324ab7b5b
description: There are two types of ramp deals in Revenue Cloud - Ramp Deals for Lines and Ramp Deals for Groups.
products:
  - Revenue Cloud
release: "264"
---
# Ramp Deals for Lines vs. Ramp Deals for Groups

There are two types of ramp deals in Revenue Cloud - Ramp Deals for Lines and Ramp Deals for Groups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license, the Revenue Cloud Advanced license, or the Revenue Cloud Billing license</a>.</td></tr></tbody></table>

## Ramp Deals for Groups

Apply ramp segments at the group level, covering all eligible products within a group together. This is the recommended approach for new implementations. All subscription products that meet the requirements are eligible by default — no per-product configuration in Product Catalog Management is needed. To provide trials at no additional cost with ramp deals for groups, sales reps apply a 100% manual discount to segments at the group or line level.

Ramp deals for groups offer several advantages over ramp deals for lines:

- Supports bundle products. Configuration changes made to a ramp segment automatically propagate to that segment and all subsequent segments.
- Supports usage products. You can specify different rates across ramp segments.
- Supports unit price uplifts per segment for precise, transparent pricing.
- Shows segments in quote documents, making it easier to collaborate with customers.
- Supports amending ramped assets to adjust prices and change field values.
- Supports trial and pro-rated segments.
- Available on Experience Cloud sites.

If you're currently using ramp deals for lines, Salesforce recommends transitioning to ramp deals for groups. You can run both approaches in parallel during migration, but you can't mix them in the same quote or order.

## Ramp Deals for Lines

Apply ramp segments at the individual transaction line level. A subscription-based product appears as a single quote line item divided into segments, each with its own price, quantity, and discount. To use this approach, admins configure product ramp segments in Product Catalog Management — only products explicitly set up with ramp segments are eligible. To provide trials at no additional cost with ramp deals for lines, you create product segments with the Free Trial segment type.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Salesforce recommends that you use Ramp Deals for Groups only.