---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c473e26eddce8834160b9280d5c9b507bd8df3b76fa2ff3f67824c54e6a12a6e
title: Assign Action Plan Tasks to Case Team Roles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_action_plans_case_teams.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_case_teams.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48d8b1d219ba419e377ca52769ff7e2353a35979f48d75682344d002076a9d5f
description: Set up case teams to enable the option to assign an action plan task to a role.
products:
  - Manufacturing
release: "264"
---
# Assign Action Plan Tasks to Case Team Roles

Set up case teams to enable the option to assign an action plan task to a role.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods Cloud, Education Cloud, Financial Services Cloud, Government Cloud with Lightning Scheduler, Health Cloud, Manufacturing Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=action_plans_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

Case teams are teams of users who work together on a case. You define case team roles within your organization. Case team roles and predefined case teams are assigned cases based on assignment rules.

The creator of an action plan template can specify which role is assigned a task. The role is resolved to a user when an action plan is created.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_plans-264-0-0-production-enus/e68a87d6-2132-4c75-88b6-1804ce989254/images/icon_note.png)

Note Role resolution only supports a single team assigned to a case. Role resolution for case team members doesn't work when there are multiple case teams involved.

1. From Setup, enter Case Team Roles in the Quick Find box, then select **Case Team Roles**.
2. Create a list of case team roles that match your business requirements.
    
    For example, in Financial Services Cloud, you might include banker, account specialist, relationship manager, advisor, or agent.
3. From Setup, enter Predefined Case Teams in the Quick Find box, then select **Predefined Case Teams**.
4. Update the list of predefined case teams to meet your business needs.
    
    To work with Action Plan role resolution, team members must be users. Team members that are contacts don’t work with Action Plans.
5. Assign teams to cases using **Case Assignment Rules**,

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_plans-264-0-0-production-enus/e68a87d6-2132-4c75-88b6-1804ce989254/images/icon_note.png)

Note While not used within Action Plans, case teams enable extra access to Case and related objects to be granted. To use this feature, setup is required.

#### See Also

- [_Salesforce Help:_ Set Up Case Teams](https://help.salesforce.com/articleView?id=caseteam_setup.htm&language=en_US)