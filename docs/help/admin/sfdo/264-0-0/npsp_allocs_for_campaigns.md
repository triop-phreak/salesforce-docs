---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08f855626981af2c7d0e88ffd302cdbf38d7d8ca29385ba96aa0f4448daede58
title: Create Allocations for Campaigns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_allocs_for_campaigns.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_allocs_for_campaigns.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acd8d2a1663b4942427217ac735c4698c88f278a009734a0c892abf5e36228f2
description: Find out more about creating allocations for campaigns.
products:
  - Nonprofit
release: "264"
---
# Create Allocations for Campaigns

Find out more about creating allocations for campaigns.

- **[Create Allocations](https://help.salesforce.com/s/articleView?id=sfdo.npsp_allocs_for_campaigns.htm&release=264.0.0&type=5)**  
    When you specify allocations for a Campaign, NPSP automatically allocates the donation accordingly for every new Opportunity assigned to the Campaign.
- **[Modify Allocations](https://help.salesforce.com/s/articleView?id=sfdo.npsp_allocs_for_campaigns.htm&release=264.0.0&type=5)**  
    Change an allocation on a Campaign.
- **[Considerations for Allocations on Campaigns](https://help.salesforce.com/s/articleView?id=sfdo.npsp_allocs_for_campaigns.htm&release=264.0.0&type=5)**  
    There are a few important things to remember about GAU Allocations and Campaigns.

## Create Allocations

When you specify allocations for a Campaign, NPSP automatically allocates the donation accordingly for every new Opportunity assigned to the Campaign.

Use the **Manage Allocations** button on a Campaign's GAU Allocations Related tab to create and manage allocations for your Campaigns.

1. Open the Campaign for which you want to create allocations.
2. Click the Related tab.
3. In the GAU Allocations related list, click **Manage Allocations**.
4. Enter the name of the GAU to which you want to assign the donation.
    
    ![Manage Allocations for a Campaign.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/don_alloc_mg_campaign_allocations.png)
5. Enter either the amount or the percent of the donation you want to place in that GAU.
6. To allocate the donation into additional GAUs, click **Add Row**.
7. To delete an allocation, click **Delete**.
8. Click **Save** when done allocating.

See Also:

- [Allocations Overview](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_and_manage_donation_allocations.htm&release=264.0.0&type=5 "Allocate donations into General Accounting Units (GAUs) if you want to set funds aside for specific purposes.")

## Modify Allocations

Change an allocation on a Campaign.

1. Open the Campaign that contains the allocation you want to change.
2. Click the Related tab.
3. In the GAU Allocations related list, click **Manage Allocations**.
4. Change the allocation as necessary. You can change the name of the GAU, change the amount being allocated, change from a dollar amount to a percentage of the donation, add additional allocations or delete allocations.
5. Click **Save** when done allocating.

See Also:

- [Allocations Overview](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_and_manage_donation_allocations.htm&release=264.0.0&type=5 "Allocate donations into General Accounting Units (GAUs) if you want to set funds aside for specific purposes.")

## Considerations for Allocations on Campaigns

There are a few important things to remember about GAU Allocations and Campaigns.

- New Opportunities assigned to a Campaign with Allocations automatically receive those Allocations.
- Campaigns are **NOT** automatically allocated to the default General Accounting Unit, but if you enter Opportunities into a Campaign and those Opportunities are for more than the Campaign's defined Allocation, then Salesforce will allocate the unallocated amount to the default GAU. If you've enabled default Allocations and run the Batch Create Default Allocations process, then Salesforce assigns all unallocated amounts in Campaign Opportunities to the default GAU.
- When the amount on an Opportunity with an associated Campaign is updated from null to a value, Allocations are now created based on the Campaign's General Accounting Unit (GAU), instead of the Default Allocation GAU.
- Adding a new, modifying, or deleting an existing Allocation of a Campaign only affects new Opportunities entered into the Campaign. It does **NOT** change any Opportunities you previously entered.
- You can define both amount and percent-based Allocations for Campaigns. Percent-based Campaign allocations will not calculate an amount, as the amount is based on the amount of the opportunity entered into the campaign.
- If Campaign allocations exceed the amount of the Opportunity, Salesforce only creates percent-based Allocations. For example, if a Campaign has two Allocations, one for $10 and one for 50% of the donation amount, and a new Opportunity is added for $5, Salesforce creates the 50% Allocation but not the $10 Allocation, as creating both would exceed the amount of the Opportunity.
- An Opportunity with both a Campaign and a Recurring Donation will prioritize allocations from the Recurring Donation.
- Assigning a Campaign to or removing a Campaign from an existing Opportunity does **NOT** modify the Opportunity's allocations.

See Also:

- [Allocations Overview](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_and_manage_donation_allocations.htm&release=264.0.0&type=5 "Allocate donations into General Accounting Units (GAUs) if you want to set funds aside for specific purposes.")