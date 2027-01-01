---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 498bb0e544154c17ce4e69acb6209bc9069394f1b9df2a609a3b344304f6708d
title: Agentforce Pipeline Management Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/pipeline_mgmt_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.pipeline_mgmt_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 984c178b368551f4fe86efb87983535a7d3754968f398370f46300be0b0f4521
description: You use these permission set groups to assign permissions.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Agentforce Pipeline Management Permissions

You use these permission set groups to assign permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Sales or Agentforce for an Industry add-on, or included in Agentforce 1 Sales or an Industry Edition. Requires each user to have the Agentforce for Sales or Agentforce for an Industry add-on to access the actions.</td></tr></tbody></table>

## User Permission Set Group

The Sales Management User permission set group includes the Use Agentforce Pipeline Management permission set and the Manage Unmetered Sales Management Users permission set. When you set up Agentforce Pipeline Management, this permission set group is automatically assigned to you. Assign this permission set group to users who use Agentforce Pipeline Management.

## Agent Permission Set Group

The Sales Management Agent User permission set group includes the Pipeline Management Agent Autonomous User and Sales Management Agent Autonomous User View All Calls permission sets. These permission sets allow the agent to perform its work. This permission set group is only for the automated agent user record and is automatically assigned to the agent.

## Other Permissions

The Data Cloud User permission set grants view access to Data 360. Assign it to yourself and relevant users if you’re customizing your agent by using [Agentforce Data Library](https://help.salesforce.com/s/articleView?id=ai.data_library_parent.htm&language=en_US).

#### See Also

- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US)