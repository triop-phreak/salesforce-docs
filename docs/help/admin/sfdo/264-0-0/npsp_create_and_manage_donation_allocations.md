---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b566fa096aae6809d88fc07504e292ab0eb94d6edf02a7e86799b192548b30c6
title: Allocations Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_create_and_manage_donation_allocations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_and_manage_donation_allocations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26563d57b6e1c714822392adc3276cd5c4c22cb2699962e46f359e596bc0b1c7
description: Allocate donations into General Accounting Units (GAUs) if you want to set funds aside for specific purposes.
products:
  - Nonprofit
release: "264"
---
# Allocations Overview

Allocate donations into General Accounting Units (GAUs) if you want to set funds aside for specific purposes.

- **[Donation Allocations Overview](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_and_manage_donation_allocations.htm&release=264.0.0&type=5)**  
    Use General Accounting Units (GAUs) to designate donations (or portions of a donation) to specific funding purposes. For example, an Arts Education GAU is a fund allocated specifically for arts education programs at a nonprofit. GAUs often map to an organization's chart of accounts or accounting classes.
- **[Create or Modify Allocations](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_and_manage_donation_allocations.htm&release=264.0.0&type=5)**  
    Create or modify GAU Allocations for a donation using the Manage Allocations page. First create the Opportunity and enter the donation amount before you allocate the contribution into the appropriate General Accounting Unit (GAU).
- **[Create Allocations Automatically from a Campaign or Recurring Donation](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_and_manage_donation_allocations.htm&release=264.0.0&type=5)**  
    When you define GAU Allocations on a Campaign or Recurring Donation, NPSP creates the same GAU Allocations for each related Opportunity.
- **[Work with Allocation Rollups](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_and_manage_donation_allocations.htm&release=264.0.0&type=5)**  
    GAU Allocations comes with a series of rollups that help you track the allocations you assign to your GAUs. You can find these GAU rollups by clicking the General Accounting Unit tab in NPSP, then selecting the GAU name.
- **[Allocations FAQ](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_and_manage_donation_allocations.htm&release=264.0.0&type=5)**  
    Get answers to common questions about Allocations.

## Donation Allocations Overview

Use General Accounting Units (GAUs) to designate donations (or portions of a donation) to specific funding purposes. For example, an Arts Education GAU is a fund allocated specifically for arts education programs at a nonprofit. GAUs often map to an organization's chart of accounts or accounting classes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Watch the Nonprofit Salesforce How-To Series video: [Create or Modify GAU Allocations](https://www.youtube.com/watch?v=EaSsyfPd1wc).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note **Administrators**: If this feature isn't configured in your org, or something seems to be missing, see the [Feature Configuration Overview](https://help.salesforce.com/s/articleview?id=sfdo.npsp_feat_config_overview.htm) for a list of major features in NPSP and how to configure them.

Many nonprofits offer a fund designation choice on their online donation pages so that donors can direct their support to the program areas that mean the most to them. When properly configured, the Nonprofit Success Pack (NPSP) creates the selected GAUs along with the Opportunity donation record. Learn more about online donations and fund allocations with [Salesforce.org Elevate.](https://help.salesforce.com/s/articleview?id=sfdo.elevate.htm)

GAUs are as diverse in their uses and names as the nonprofits that use Salesforce. That's why NPSP allows you to define as many GAUs as you need. You can choose to allocate to a GAU as a percentage of the donation amount, or as a specific dollar amount.

Use Campaigns or Recurring Donations to manage a group of donations so that when you enter Opportunities as part of that Campaign or Recurring Donation, NPSP allocates them to the defined GAUs.

## Create or Modify Allocations

Create or modify GAU Allocations for a donation using the Manage Allocations page. First create the Opportunity and enter the donation amount before you allocate the contribution into the appropriate General Accounting Unit (GAU).

To create a GAU Allocation for a donation:

1. Find the Opportunity you want to allocate.
2. Click the **Related** tab.
3. On the GAU Allocations related list, click ![down arrow icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/drop-down-arrow.png) and **Manage Allocations**.
    
    If your administrator [enabled default allocations](https://help.salesforce.com/s/articleView?id=sfdo.npsp_config_donation_allocs.htm&release=264.0.0&type=5 "Find out more about donation allocations."), you'll see the full amount of the donation already in your default GAU.
    
    ![GAU Allocations related list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/gau_allocations_1.png)
4. The total amount of the Opportunity appears at the top of the page. Enter the name of the GAU.
    
    ![Manage Allocations for an Opportunity.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/don_alloc_mg_opp_allocations.png)
5. Enter either the amount or the percent of the donation you want to place in that GAU.
6. To allocate the donation into additional GAUs, click **Add Row**.
7. To delete a GAU Allocation, click **Delete**.
8. Save your work.

To modify a GAU Allocation:

1. Open the Opportunity that contains the GAU Allocation.
2. Click the **Related** tab.
3. In the GAU Allocations related list, click ![down arrow icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/drop-down-arrow.png) and click **Manage Allocations**.
4. Change the allocation as necessary. You can change the name of the GAU, change the amount being allocated, change from a dollar amount to a percentage of the donation, add additional allocations, or delete allocations.
5. Save your work.

For more information about working with Opportunity donations in NPSP, see [Manage Donations in Salesforce](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manage_donations_in_salesforce.htm&release=264.0.0&type=5 "Learn fundamentals of gift entry and donor management in the Nonprofit Success Pack.").

## Create Allocations Automatically from a Campaign or Recurring Donation

When you define GAU Allocations on a Campaign or Recurring Donation, NPSP creates the same GAU Allocations for each related Opportunity.

Let's say you have an fundraising appeal where you'd like the gifts that are part of that appeal to share the same GAU Allocations. When you define GAU Allocations on a Campaign or Recurring Donation, NPSP creates the same GAU Allocations for each related Opportunity.

To add GAU Allocations for Campaigns or Recurring Donations:

1. Find the Campaign or Recurring Donation record you want to allocate.
2. Click the **Related** tab.
3. On the GAU Allocations related list, click ![down arrow icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/drop-down-arrow.png) and click **Manage Allocations**.
4. Enter the name of the GAU.
5. Enter either the amount or the percent you want to place in that GAU.
6. To allocate additional GAUs, click **Add Row**.
7. Save your work.

Now, when you add Opportunity donations to the Campaign or Recurring Donations, those Opportunities receive the GAU Allocations you defined.

If you refund a Recurring Donation installment, the Recurring Donation's fixed-amount GAU Allocations are adjusted to percentages that reflect the proportion of the original allocation amounts. For example: if a Recurring Donation of $50 has two fixed-amount allocations for $25 each, and then you refund an installment by $25, the allocations adjust to a 50% split.

## Work with Allocation Rollups

GAU Allocations comes with a series of rollups that help you track the allocations you assign to your GAUs. You can find these GAU rollups by clicking the General Accounting Unit tab in NPSP, then selecting the GAU name.

The rollups come with pre-defined settings that an admin can update as needed. For more information, see [Customize Allocation Rollups](https://help.salesforce.com/s/articleView?id=sfdo.npsp_config_donation_allocs.htm&release=264.0.0&type=5 "Find out more about donation allocations.").

## Allocations FAQ

Get answers to common questions about Allocations.

**What happens when I modify the Opportunity amount?**

When you modify the Opportunity amount, NPSP recalculates the GAU Allocation amounts for that Opportunity.

If the new Opportunity amount is below the total amount of your allocations, you will receive an error and the Opportunity will not be updated. In that case, you should reduce the amount of the allocations before reducing the Opportunity amount.

**What order of precedence does NPSP use when you define Allocations in multiple places?**

NPSP automatically creates GAU Allocations for Opportunities when default GAUs are enabled in NPSP Settings and when you set a GAU Allocation on a Recurring Donation or a Campaign. You can also manually create Allocations through NPSP Data Import, Gift Entry, and Salesforce.org Elevate.

So when you define GAU Allocations using two or more of these methods, which one "wins"?

Here's the order of precedence NPSP uses to create GAU Allocations:

1. Manually created GAU Allocations
2. GAU Allocations defined on NPSP Data Import records (during data import, Gift Entry, or Elevate Giving Pages)
3. GAU Allocations defined on Recurring Donations
4. GAU Allocations defined on Campaigns
5. The default GAU Allocation defined in NPSP Settings

**How do General Accounting Unit rollups work?**

General Accounting Units records aggregate rollup information from Allocations assigned to Closed Won Opportunities.

NPSP automatically updates these rollups nightly, but you can also update them for a General Accounting Unit by clicking the **Recalculate Rollups** action. To update Allocation rollup data for all General Accounting Units, see [Run Rollup Allocations Batch](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manually_process_batch_jobs.htm&release=264.0.0&type=5 "NPSP includes scheduled batch jobs that are designed to calculate rollups and keep your data clean. Run any of these jobs manually if you need to perform these tasks before the next scheduled run of the batch job.").

**Does the Allocations feature support multiple currencies?**

Yes, the GAU Allocations feature supports multiple currencies. Allocations inherit the currency of the Opportunity, Campaign, or Recurring Donation with which they are associated. Changing the currency of an Opportunity, Campaign, or Recurring Donation automatically changes each Allocation's currency. You can't change an Allocation's currency individually.

General Accounting Unit rollup fields respect the currency conversion of the aggregated Allocations.