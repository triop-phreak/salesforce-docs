---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a76aa2e2d508cc7f359c46cbc023ca3f125f3bdbd8b9efcadd3a1242d600f783
title: Assign Action Plan Tasks to Account Team Roles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_action_plans_account_teams.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_account_teams.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0aaf62dcf1d5d08c8087dc2f0090525ab147fdafbb2b20376c48c68722651f13
description: Set up account teams to enable the option to assign an action plan task to a role.
products:
  - Manufacturing
release: "264"
---
# Assign Action Plan Tasks to Account Team Roles

Set up account teams to enable the option to assign an action plan task to a role.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods Cloud, Education Cloud, Financial Services Cloud, Government Cloud with Lightning Scheduler, Health Cloud, Manufacturing Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=action_plans_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

Account teams are groups of users who work together on a client. You define the account team roles within your organization. Account owners then assign the people who play those roles for a client.

The creator of an action plan template can specify which role is assigned a task. The role is resolved to a user when an action plan is created.

1. From Setup, enter Account Teams in the Quick Find box, then select **Account Teams**.
2. Click **Enable Account Teams**, then select **Account Teams Enabled** and save the setting.
3. Select the page layouts in which to include the account teams list component, such as the client and business account pages.
4. Save your changes.
5. Click **Team Roles** and update the list of roles so they match your business requirements.
    
    For example, you might include banker, relationship manager, advisor, or claims agent.
6. Add account team members in bulk:
    1. From Setup, enter Mass Reassign Account Teams in the Quick Find box, then select **Mass Reassign Account Teams**.
    2. Complete the steps to select client profiles and define account team members.
    3. Repeat to assign other account team members to client profiles.
    4. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_plans-264-0-0-production-enus/e68a87d6-2132-4c75-88b6-1804ce989254/images/icon_note.png)

Note While not used within Action Plans, account teams enable extra access to Account, Opportunity, Case, and related objects to be granted. To use this feature, setup is required.

#### See Also

- [_Salesforce Help:_ Account Teams](https://help.salesforce.com/articleView?id=accountteam_def.htm&language=en_US)