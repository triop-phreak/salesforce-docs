---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7217cd8feffcc285f9f574060ad22ae922dab4182d67bb7f99931368a1127c34
title: Build Ramp Deals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_ramp_deals_for_groups_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_ramp_deals_for_groups_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51f134ce1231c12106d95eea7ad06855ab888c7a056cbe24db25877bf11420c6
description: Learn how to build structured ramp deals for your groups based on your organization's administrative settings. Depending on your configuration, you can use a single global schedule per transaction or build multiple custom schedules.
products:
  - Revenue Cloud
release: "264"
---
# Build Ramp Deals

Learn how to build structured ramp deals for your groups based on your organization's administrative settings. Depending on your configuration, you can use a single global schedule per transaction or build multiple custom schedules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

- **[Create a Ramp Deal for Groups with Single Ramp Schedule Per Transaction](https://help.salesforce.com/s/articleView?id=ind.qocal_ramp_deal_for_groups_create.htm&release=264.0.0&type=5)**  
    Turn on only Ramp Deals for Groups in Quotes and Orders to treat the entire transaction automatically as a single implicit ramp schedule.
- **[Create Ramp Deals for Groups with Multiple Ramp Schedules Per Transaction](https://help.salesforce.com/s/articleView?id=ind.qocal_ramp_deals_groups_create_multiple_ramp_schedules.htm&release=264.0.0&type=5)**  
    If your admin turned on the Multiple Ramp Schedules Per Transaction setting, create a ramp schedule for each ramp deal.
- **[Create Ramp Deals with Standard or Compound Price Uplifts](https://help.salesforce.com/s/articleView?id=ind.qocal_ramp_deal_compound_uplift_sales_reps.htm&release=264.0.0&type=5)**  
    Ramp deals break a multi-year contract into segments so that price, quantity, and terms can change over the life of the deal. Standard uplifts apply to the original list price, which works well for predictable contracts. However, many enterprise customers negotiate agreements where the annual increase applies to the prior year's net price rather than the list price. Compound uplifts reflect the growing value of a subscription over time and are common in multi-year contracts.
- **[Use the Create Ramp Schedule Guided Flow](https://help.salesforce.com/s/articleView?id=ind.qocal_ramp_schedule_with_trial_and_proration_segments.htm&release=264.0.0&type=5)**  
    The Create Ramp Schedule guided flow generates a full multi-segment deal structure in one step.