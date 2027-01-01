---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d14852eb00dc2a3ed8828a3fd7cc98279b10a5aea27ce573e0811c2a3abf9cef
title: Loyalty Components in Your Partner Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_loyalty_components_partner_portal.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_loyalty_components_partner_portal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d50a649a91b89414f45abda54ab3b54eff127c7079aff738bd839caa0510c1f0
description: Give partners a consolidated view of the loyalty status, points, benefits, and activities that apply to their account.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Loyalty Components in Your Partner Portal

Give partners a consolidated view of the loyalty status, points, benefits, and activities that apply to their account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Partner Central and Partner Central (Enhanced)</td></tr></tbody></table>

Loyalty programs are configured and managed in Salesforce. Add Loyalty Management components to your partner portal to give partners a consolidated view of the program information that applies to their account. The portal shows loyalty information for the partner account that's enrolled in the program.

## Loyalty Information Available to Partners

Loyalty Management components give partners access to these types of loyalty information:

- **Loyalty points:** Qualifying or nonqualifying currency that partners earn through program activities. Qualifying currency determines tier eligibility, and nonqualifying currency is available for redemption.
- **Tier status:** The partner's current tier in a tier group. Tiers, such as Silver, Gold, or Diamond, are based on qualifying-currency thresholds.
- **Tier benefits:** Benefits associated with the partner's tier, such as access to specific rewards or experiences.
- **Accrual activities:** Activities that award points for partner actions and show partners how to earn more points.

## Page and Record Context

The Loyalty Management components show information only on a loyalty program record detail page. The components aren't supported on other page types because they use the loyalty program record context to load program data for the partner account.

In Experience Builder, open the Loyalty Programs object and create an object page for loyalty program records. Add components from the Loyalty Management section of the component palette, and keep the components on the loyalty program record detail page.

## Partner Account and Data Access

Before partners view loyalty information, add the partner account as a loyalty program member. Give partner users access to the loyalty program records and related data that the components retrieve.

Record access determines which benefits and activities appear to partner users. Configure permissions and sharing for loyalty program records, benefits, activities, and other related data according to your company's data-access requirements. For example, Public Read Only sharing makes benefits and activities available to users who have record access. Review the sensitivity of your loyalty data before selecting an organization-wide default.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-partner_cloud-264-0-0-production-enus/54b25c0e-6536-4ff0-aadd-b2ecaa96092f/images/icon_example.png)

Example Ursa Major Solar enrolls a partner account in a loyalty program. On the loyalty program record page in the partner portal, partner users review their Gold tier, available points, Gold-tier benefits, and activities that award more points.

- **[Set Up Loyalty Management Components in Your Partner Portal](https://help.salesforce.com/s/articleView?id=xcloud.pc_set_up_loyalty_components_partner_portal.htm&release=264.0.0&type=5)**  
    Add loyalty program pages and components so that partners can review their status, points, benefits, accrual activities, and transaction journals.