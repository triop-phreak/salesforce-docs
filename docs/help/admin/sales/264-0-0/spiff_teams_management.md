---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 059536b6af7d9768ec6353aea0be5f6f8f4b00ba22a28a8c00e6cd7d679ede98
title: Team Management in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_teams_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_teams_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ce374c88778ecb2fe3b80b70983fe94839235789787259adc79457cf51a82c3
description: Teams are an important component of commission plans. Sometimes team members receive commissions based on the entire team's performance, and managers receive commissions based on a team's performance, or even multiple teams. You can assign members to a team for a limited period by defining the start and end dates for the assignment. Teams can also be assigned team leads who can view the team members’ statements. When creating a variable for multiple plans, you can use custom fields in numerous plans and customize the value uniquely for each team.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Team Management in Salesforce Spiff

Teams are an important component of commission plans. Sometimes team members receive commissions based on the entire team's performance, and managers receive commissions based on a team's performance, or even multiple teams. You can assign members to a team for a limited period by defining the start and end dates for the assignment. Teams can also be assigned team leads who can view the team members’ statements. When creating a variable for multiple plans, you can use custom fields in numerous plans and customize the value uniquely for each team.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

## Effective Dates

When adding users to a team, you can define an Effective As Of or Effective Until date for each team member.

![Effective As Of or Effective Until date for each team member.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_teams_effective_dates.png)

As best practice, use these dates for team management. We suggest you assign a date for each team member as soon as possible. These dates can be helpful when it comes to rollup scenarios and visibility for team leads.

Use the Effective Until date if a team member moves to another team or leaves the org. You may have a situation where a rep leaves a team and an effective until date is entered but the user then rejoins the team. You can always add a rep to a team multiple times. The Effective As Of date represents when they rejoined the team.

## Team Leads

For each team you create, you’re given the option to assign one or more team leads. Assigning a user to a team lead role grants that user visibility (or access) to the team members' statements.

![Team lead.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_teams_lead.png)

In this scenario, Natalia Tupusheva was assigned as team lead for the AE-EMEA team. When Natalia logs in, she not only sees her statement, but she also sees statements for Chloe, Elise, Jonas, and Mohammed, who are members of the AE-EMEA team. Maintaining effective dating is important because if a team member leaves, you don’t want the team lead to continue accessing that team member's statement. The team lead can access the statement until the Effective Until date as defined in the team table.

![Team statement.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_teams_lead_statement.png)

When they click the statement card, ‌team leads can’t recalculate, manually adjust, overwrite, or freeze a statement. They can only see metric cards, export statements, comment on an obligation, open a ticket or trace calculations.

You can have more than one team lead assigned to a team. The team leads don’t have access to each other's statements unless that team lead is assigned as a team member. By default, lead leads can see statements for all team members and subteam members for all current and future plans. There can be situations where you want to determine which plans the team leads can access when viewing their team members' statements. For example, one or more team members are assigned to more than one plan, but the team lead should only have permission to see the details of one of those plans. To update these settings, click the team lead's card.

If partial access is selected, you’re prompted to choose the plans the lead has access to. New plans aren’t automatically added to their access permissions. If no plan is selected, the team lead has access only to their statement, meaning they can’t view the statements of their team members. It's important to note that this is only relevant to the team members who are active on their team. For example, if Enterprise AE Plan is selected, this doesn’t mean that the team lead can see the commission statements for every user assigned to the Enterprise AE Plan. For example, if two users were on the lead's team and one was assigned to the Enterprise AE Plan and the other was assigned to the Corporate AE Plan, the team lead would only be able to see the commission statement for the team member assigned to the Enterprise AE Plan.

## Custom Fields

If team custom fields are used in your plans, you can find them by clicking a team card and then navigating to the Custom Fields tab. These variables can be used and referenced in Designer.

![Custom fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_teams_custom_fields.png)

Rather than creating a variable for multiple plans, you can reference the same variable in multiple plans and customize the value uniquely for each team through what is entered here. The AE-EMEA team can have a $1,500 team bonus, while the Enterprise AE team has a $2,000 team bonus, but both plans reference the same TeamBonus variable.

- **[Teams and Team Hierarchies in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_teams_and_hierarchies.htm&release=264.0.0&type=5)**  
    Your organization can have a complex hierarchy involving multiple team levels. With the team hierarchy visualization, you can view your organization's teams and team structure in a way that captures the intricacies of various parent teams with their associated subteams, and even the subteams within subteams. A team is a group of members and team leads. A hierarchy is a group of related teams identified by its top-level team. Use teams and hierarchies to control who can view rep statements and to support commission rollups.
- **[Upload a Team Using the Teams Template in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_teams_create_upload.htm&release=264.0.0&type=5)**  
    When first setting up teams in Salesforce Spiff, you can upload team structures and create teams in bulk using the Teams template.
- **[Create a Team and Manage Team Members Manually in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_teams_create_manual.htm&release=264.0.0&type=5)**  
    Create a team and assign team members from the Teams page in Salesforce Spiff. You can create team hierarchies by creating subteams. You can also assign users as team leads to allow them to view team member statements and easily enable rollouts.
- **[Delete a Team in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_teams_delete_teams.htm&release=264.0.0&type=5)**  
    Remove a team from the Teams page when your organization no longer needs it. Delete Permanently is at the right end of the team row.
- **[Automatically Assign Plans and Quotas to Team Members](https://help.salesforce.com/s/articleView?id=sales.spiff_teams_assign_plans_and_quotas.htm&release=264.0.0&type=5)**  
    If teams in Salesforce Spiff share plans or if you want to add teams to the same quotas, turn on Automation for teams. Users are assigned to plans and quotas automatically when they're assigned to a team.
- **[Sum Team Totals for All Managers in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_teams_sum_totals.htm&release=264.0.0&type=5)**  
    Build a calculation that sums team totals for all managers and displays the sum on the manager’s statement.
- **[Determining a Rep's Team Membership Status When a Deal Closes](https://help.salesforce.com/s/articleView?id=sales.spiff_teams_deal_close.htm&release=264.0.0&type=5)**  
    Calculate rollups, territories, and split percentages for reps correctly in Salesforce Spiff. Determine whether a rep is part of a team on the date when a deal closes. You can use data filters or worksheet calculations.
- **[Calculate Joint Commissions with Opportunity Splits in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_opportunity_splits.htm&release=264.0.0&type=5)**  
    When multiple people contribute to closing a deal, opportunity splits help make sure that each person receives credit. In Salesforce Spiff, you can set up commission calculations based on opportunity splits synced from Salesforce. A deal can have multiple splits, and a split type can be revenue, overlay, or a custom type.