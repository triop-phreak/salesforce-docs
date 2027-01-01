---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54dd212a784c9cf721711b497cafa05e73606cb459cbae62e3b74c11b7399fe4
title: Engagement Agent Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agent_sdr_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 212081cf81d0cfafb4911f9f541d1676a94d7259e92562909b43207b9b18a897
description: Agentforce Engagement includes multiple permission sets you can assign based on a user’s role and responsibilities. The permission sets include individual user permissions and object permissions.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Engagement Agent Permission Sets

Agentforce Engagement includes multiple permission sets you can assign based on a user’s role and responsibilities. The permission sets include individual user permissions and object permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions with Sales and Einstein for Sales.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/images/icon_note.png)

Note The Agentforce Lead Nurturing name has changed to Agentforce Engagement. The new name better describes the work the agent does to nurture existing prospects and differentiates it from the Agentforce Lead Generation agent template.

## Sales User Permissions

The **Use Engagement Agent** permission set allows human users to access and interact with Agentforce Engagement. This permission set includes this permission.

- Use Engagement Agent App

## Sales Manager Permissions

The **Configure Engagement Agent** permission set allows human users to manage and monitor Agentforce Engagement in their organization. This permission set includes these user permissions.

- Configure Engagement Agent App
- Use Engagement Agent App
- Manage AI Agents
- Execute Prompt Template
- Manage Prompt Templates

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/images/icon_note.png)

Note This permission set contains the Manage AI Agents permission, which is required to access Agentforce Builder. Manage AI Agents grants org-wide management access to all agents, not just the agent type or template named in the permission set. Users with this permission can manage, activate, and deactivate agents, customize subagents and actions, and monitor agent activity. Assign this permission set only to users who require org-wide agent management access.

To view and configure an Engagement agent in Agentforce Builder, sales managers need additional permissions.

- Data Cloud Admin

When an agent is set up to Send as Seller, prospect record owners need [Einstein Activity Capture permission](https://help.salesforce.com/s/articleView?id=sales.aac_setup_select_users.htm&type=5&language=en_US) so the agent can send emails using the record owner’s email account.

## Engagement Agent User Permissions

The **Engagement Agent** permission set is for the automated Engagement agent user record. This permission set includes these user permissions.

- Access Activities
- Automated Actions User
- Edit Tasks
- Engage Prospects as an Agentforce Sales Development Agent
- Execute Prompt Templates
- Run Flows
- Sales Engagement User
- Cadence Object Permission Read
- Cadence Step Object Permissions Read
- Cadence Step Tracker Object Permissions Read, Create, Edit, Delete
- Cadence Tracker Object Permissions Read, Create, Edit, Delete
- Lead Object Permissions Read, Edit
- Operating Hours Object Permissions Create, Edit, Read, Delete
- Record Collection Object Permissions Read
- Lead.HasOptedOutOfEmail Field Permissions Read, Edit
- Send Email
- Use Einstein Activity Capture
- Use Inbox
- View Roles and Role Hierarchy
- View Setup and Configuration
- View Knowledge
- Allow View Knowledge