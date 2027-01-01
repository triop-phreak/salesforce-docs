---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4057918ef25c20b3cf3c646dcbe0d365434f586d084f0329e62ea2b310d17907
title: Collection Plan Milestones for Repossession Notices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_repossession_collection_plan_milestones.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_repossession_collection_plan_milestones.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ae1d2e9717eb4084164659c2ab18b7c6b658cf6a14a0e1fef71f4527d7a992d
description: Track repossession notices as milestones on a collection plan, each with an expiry date calculated from the matched notice rule.
products:
  - Automotive
release: "264"
---
# Collection Plan Milestones for Repossession Notices

Track repossession notices as milestones on a collection plan, each with an expiry date calculated from the matched notice rule.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

Each milestone represents a step in the notice process, such as sending a right-to-cure notice or a cure period expiring. Collection Plan Milestone ships with no Milestone Type values. So an admin must add these as picklist values before the framework can create milestones with them. See [Add Milestone Type Values for Collection Plan Milestones](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_add_milestone_type_values.htm&type=5&language=en_US). The notice process typically uses these milestone types:

- Right-to-Cure Notice Sent
- Right-to-Cure Period Expired
- Notice of Intent to Repossess Sent
- Notice of Sale / Post-Repossession Disclosure Sent

When you create a Repossession Notice Log record, automation creates a matching Collection Plan Milestone in the active stage. The milestone's Milestone Type matches the log's notice type instead of a shared default value. This works only if you've added that value to the Milestone Type field. For details, see [Add Milestone Type Values for Collection Plan Milestones](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_add_milestone_type_values.htm&type=5&language=en_US).

The framework calculates the milestone's expiry date from the matched notice rule. A scheduled-path flow then moves the milestone from active to expired on that date.

Salesforce ships reference flows for milestone creation and expiry:

- To activate the creation flow, see [Activate the Milestone Creation and Record Alert Flows for Repossession Notices](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_activate_milestone_creation_flows.htm&type=5&language=en_US).
- To activate the expiry flows, see [Activate the Milestone Expiry Flows for Repossession Notices](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_activate_milestone_expiry_flows.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note The milestones appear on the collection plan through the Milestone component, which an admin adds and configures on the Collection Plan record page. It isn't in-built. See [Add Milestone Type Values for Collection Plan Milestones](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_add_milestone_type_values.htm&type=5&language=en_US), [Assign Icons to Collection Plan Milestone Types](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_assign_milestone_icons.htm&type=5&language=en_US), and [Add the Milestone Component to the Collection Plan Record Page](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_add_milestone_component.htm&type=5&language=en_US).

## See also

Types of Automotive Events and Milestones