---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d635babc4ac9c6857fa37c6077f0479bb554fa93b376cd4d34bfd9fcc13ae43d
title: Considerations for Managing Territory Assignments for Splits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/teamselling_considerations_territory_assignments_splits.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.teamselling_considerations_territory_assignments_splits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99438d4e92ee365744ba9c4d92feef7b3fb1a40cb8a5a2f13382236857dbe90a
description: Review important considerations before setting up and configuring the capability for sales teams to assign opportunity splits and opportunity product splits to territories.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Managing Territory Assignments for Splits

Review important considerations before setting up and configuring the capability for sales teams to assign opportunity splits and opportunity product splits to territories.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Opportunity Splits are available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Opportunity Product Splits are available in Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

## Setup

- When you turn on **View all opportunities associated with the territory’s child territory**, regardless of who owns the opportunity, users in a parent territory have access to the opportunity when the territory is specified on the opportunity split or opportunity product split.
- When you turn on **Use the opportunity’s territory as the default split territory when the default revenue type split is created for the opportunity owner**, anytime the default opportunity owner split is created for a revenue type, that split inherits the territory of the parent opportunity.
    
    If you use an Apex script to auto-create splits for team members on opportunities, check your script to determine whether you need to update it before you turn on this setting. For example, if your Apex code is written to insert team member revenue type splits with nonzero percentages, your code can fail for opportunities with assigned territories. The reason is that when a team member revenue type split is inserted with a nonzero percentage, we take that percentage from an opportunity owner split in the same territory. If a split doesn’t exist in the same territory for the opportunity owner, the insert of the team member split fails.
    
    Update your Apex logic to account for this new behavior by inserting the team member split with the same territory as the territory associated with the default opportunity owner split. First, insert the team member's split at 0%. Then do a bulk update of that split and the opportunity owner's split to update all splits to the percentages that you want.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)
    
    Note
    
    This setting depends on the API version used to create the opportunity. The default split territory is applied only when the opportunity is created at API version 62.0 or later (Winter ’25). To apply the default territory, update the inserting Apex class’s API version to 62.0 or later.
    
    - Opportunities created in Salesforce Lightning Experience always get the default split territory.
    - Opportunities created by an API request get the default split territory only if the request uses API version 62.0 or later.
    - Opportunities created by asynchronous Apex, such as a platform event trigger, future method, queueable, batch, or scheduled Apex, use the API version saved on the Apex class that inserts the opportunity, not the org’s current API version. If that class is saved at a version earlier than 62.0, the default split is created without a territory. To apply the default territory, update that class to API version 62.0 or later.

## Territory Models and Territories

- When you archive a territory model, users without the ManageTerritories permission can’t access the territories in that model.
- Split records retain the association with the territories in an archived territory model. While this association doesn’t cause errors, we recommend reassigning the records to territories in an active territory model.
- You can't delete territory models that have territories with associated opportunity splits or opportunity product splits. Remove the territory associations before you delete the territory models, or reassign the splits to other active territories.
- To delete an archived territory model, remove the territory associations or reassign the splits to a territory in an active territory model.
- You can reassign split records to different territories several ways.
    - Use the [filter-based opportunity territory assignment tool](https://help.salesforce.com/s/articleView?id=sales.tm2_enable_ota.htm&type=5&language=en_US) that’s available in Territory Settings in Setup (recommended).
    - Users can manually reassign the territories.
    - Use Data Loader to import updated records.

## Fields and Reports

- The default field label in the multi-line layout on the opportunity split and opportunity product split object is Territory.
- To see reports of splits by territory, use the Split Archived Territory Name, Split Territory ID, Split Territory Name, and Split Territory Description fields on the Opportunity and Product Split Report and the Opportunity and Product Split Schedule Report.
- To see whether splits are associated with archived territory models, add the Archived Territory Name field to the Opportunity and Product Split and Opportunity and Product Split Schedule Reports.