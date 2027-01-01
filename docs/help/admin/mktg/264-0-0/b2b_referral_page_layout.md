---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9686f1dd490108a4252e3b415ce978930a0a7fa154f7813903cd2a7eae698a0b
title: Page Layout Customizations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/b2b_referral_page_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.b2b_referral_page_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 092703f6488e4c248c12cc91a8abf90497fa3c5d62d4e32245202f7a6b7a0fe9
description: If you enable B2B Referral Management, Loyalty Management, and Referral Marketing in the same org, the admin must update the page layouts of a few objects that B2B Referral Management, Loyalty Management, and Referral Marketing share.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Page Layout Customizations

If you enable B2B Referral Management, Loyalty Management, and Referral Marketing in the same org, the admin must update the page layouts of a few objects that B2B Referral Management, Loyalty Management, and Referral Marketing share.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong>&nbsp;Editions with Partner Ecosystem Management - Members or Partner Ecosystem Management - Login. <a href="https://help.salesforce.com/s/articleView?id=sales.b2b_referral_prm.htm&amp;language=en_US" target="_blank">Learn more about Referral Marketing with Partner Ecosystem management.</a></td></tr></tbody></table>

## Loyalty Program Page Layout

Update the standard and custom Loyalty Program page layout to include the Type and Subtype field. The Type field identifies whether a record represents a loyalty program or a referral promotion. The Type field comes with these values by default:

- Referral—Added to the org by the B2B Referral Management license
- Loyalty—Added to the org by the Loyalty Management license

The Subtype field identifies whether a record represents a B2B or B2C referral promotion. The Subtype field comes with these values by default:

- Business to Business—Added to the org by the B2B Referral Management license
- Business to Customer—Added to the org by the Referral Marketing license

If users create a Loyalty Program record in an org where B2B Referral Management, Loyalty Management, and Referral Marketing are enabled, the Type field of the record is automatically set to Loyalty.

## Promotion Page Layout

Update the standard and custom Promotion page layouts to include the Promotion Code field. In B2B Referral Management, channel managers use a unique code for each referral promotion. The code uniquely identifies each promotion and the promotion that the referral activities belong to.

The promotion code is optional in Loyalty Management. Loyalty program managers can use the code to uniquely identify loyalty promotions.

B2B Referral Management supports leveraging Loyalty IDs generated externally as Advocate Referral Codes. An advocate referral code is a combination of the loyalty ID and the promotion code.When processing advocate and referred party referral activities within the context of a referral promotion, the referral events are processed using this referral code,

If a company wants their advocates to use their unique advocate ID, they must programmatically identify the promotion context and append the referral promotion code when processing Referral events. This ensures referral events are processed accurately in the referral promotions' context, and the correct referral rewards are issued to advocates and their referred parties.