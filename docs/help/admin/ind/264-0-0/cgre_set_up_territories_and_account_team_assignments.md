---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67444c8319262e5c1c99a2d0b128437c913dfafd17a2f8167a2cdcc675fd3dfd
title: Set Up Territories and Account Team Assignments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_set_up_territories_and_account_team_assignments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_set_up_territories_and_account_team_assignments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acc056f12a5b23f37d86872ef1513e53120627d87535b7a0df74c9aae370577f
description: Use Enterprise Territory Management to organize sales coverage and assign users and accounts to territories.
products:
  - Consumer Goods
release: "264"
---
# Set Up Territories and Account Team Assignments

Use Enterprise Territory Management to organize sales coverage and assign users and accounts to territories.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter and select **Territory Types**.
2. Click **New Territory Type**.
3. Enter a label, description, and priority, and then save your changes.
4. In the Quick Find box, enter and select **Territory Models**.
5. Click **New Territory Models**.
6. Enter a label and description, and then save your changes.
7. Click **View Hierarchy**, and then click **Create Territory**.
8. Enter a label, select a territory type, and then save your changes.
9. Click **Child Territories**, and then click **Create Territories**.
10. Enter a label, select a territory type, and then save your changes. Repeat this step to create additional child territories.
11. Associate the IOU's root territory to the top-level territory for that organization.
12. Assign users to the territory.
    1. Open the territory, and click **Assigned Users**.
    2. Click **Manage Users**.
    3. In the Available Users list, select a user, click **Add**, and then save your changes.
13. You can assign accounts manually to the territory or use assignment rules. To assign accounts manually:
    1. Open the territory, and click **Manually Assigned Accounts**.
    2. Click **Add Accounts**.
    3. Select an account, and then click **Assign**.
14. To activate the territory model, open the territory model and click **Activate**.
    
    After the model is active, the status of the model changes to Active.
15. To use assignment rules, click **Run Assignment Rules** after the model is active.
16. Select **Include all accounts** and click **Run Rules**.
17. If account or user assignments need effective dates, load User Territory Association Period and Object Territory Association Period records by using the API or CSV. Don't use assignment rules and dated association records to assign the same accounts.
18. To reflect territory assignment changes in account team member periods, call the Connect API operation materializeAccountTeamMemberPeriods.
    
    We recommend running this operation whenever territory assignments are updated. If you loaded dated association records, allow scheduled period processing to finish before checking results.