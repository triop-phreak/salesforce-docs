---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0137639512d7b11debaead914d049d32683262f0c0c3705885f27a79d23658a6
title: Page Layout Customizations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_setup_optional_page_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_setup_optional_page_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7810b174b2d40e84f3a36b8759125094b1a69aa2027e3ef5d7b0c784202d3ae1
description: If you enable Referral Marketing and Loyalty Management in the same org, the admin must update the page layouts of a few objects that Referral Marketing and Loyalty Management share.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Page Layout Customizations

If you enable Referral Marketing and Loyalty Management in the same org, the admin must update the page layouts of a few objects that Referral Marketing and Loyalty Management share.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

## Loyalty Program Page Layout

Update the standard and custom Loyalty Program page layout to include the Type and Subtype field. The Type field identifies whether a record represents a loyalty program or a referral promotion. The Type field comes with these values by default:

- Referral—Added to the org by the Referral Marketing license
- Loyalty—Added to the org by the Loyalty Management license

The Subtype field identifies whether a record represents a B2B or B2C referral promotion. The Subtype field comes with these values by default:

- Business to Business—Added to the org by B2B Referral Management
- Business to Customer—Added to the org by the Referral Marketing license

## Promotion Page Layout

Update the standard and custom Promotion page layouts to include the Promotion Code field. In Referral Marketing, marketing managers use a unique code for each referral promotion. The code uniquely identifies each promotion and the promotion that the referral activities belong to.

The promotion code is optional in Loyalty Management. Loyalty program managers can use the code to uniquely identify loyalty promotions.

#### See Also

- [_Salesforce Help_: Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_layout.htm&language=en_US)