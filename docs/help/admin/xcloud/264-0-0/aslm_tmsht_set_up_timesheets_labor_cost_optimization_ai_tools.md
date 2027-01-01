---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ce59180989a50245c5a3a58eec27ad720b9108460c8ac0130201a4cf37f62c3
title: Set Up Timesheets and Labor Cost Optimization with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_tmsht_set_up_timesheets_labor_cost_optimization_ai_tools.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_set_up_timesheets_labor_cost_optimization_ai_tools.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3d8efd3dc0453cc5dccaed9aa77863777afd97987265c6bfe5d36758d6fe911
description: Use these steps to set up timesheets and labor cost optimization with Claude or Agentforce Vibes and the Salesforce CLI.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up Timesheets and Labor Cost Optimization with AI Tools

Use these steps to set up timesheets and labor cost optimization with Claude or Agentforce Vibes and the Salesforce CLI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions of Field Service Plus for Energy &amp; Utilities, and all editions of Asset Service Lifecycle Management</td></tr></tbody></table>

Before you begin, confirm that Claude or Agentforce Vibes and the Salesforce CLI are installed and that the agent is connected to your org as an authenticated admin user, along with technician and supervisor details ready. See [Requirements](https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_timesheets_labor_cost_optimization_requirements.htm&release=264.0.0&type=5 "Before you set up timesheets and labor cost optimization with AI tools, confirm that your org has Field Service installed and the required licenses, features, and edition. You also need admin credentials, the Salesforce CLI, an AI coding agent, such as Claude Code or Agentforce Vibes, and at least one technician user and one admin user.").

Initialize and authenticate.

1. Start the agent and enter the prompt setup time sheet end to end.
2. When the agent locates the recipe and asks whether to proceed, type Yes.
3. If the agent prompts you to authenticate the MCP server against your org, open a separate terminal window and run `sfdx org login web` to log in through your browser. Return to the agent terminal when authentication finishes.

Assign permissions.

1. When prompted, choose how to assign permissions, directly with **Permission Sets** or with **Permission Set Groups**.
2. Provide the requested details for the users who act as the Time Logger (technician), Time Approver (supervisor), and admin.
3. The agent assigns these permission sets:
    
    - **Technician user:** Labor Cost Optimization Resource and FieldServiceMobileStandardPermSet
    - **Time Approver (supervisor) user:** Labor Cost Optimization Supervisor
    - **Admin user:** Labor Cost Optimization Admin

Turn on Labor Cost Optimization settings.

1. The agent enables the core Timesheet settings: **Timesheets and Labor Cost Optimization** and **Enable UI and App Builder for Timesheets**.
2. When the agent asks about optional features (such as Mobile Crew Lead Time Management), confirm your choice in the CLI.
3. If the agent asks whether to update specific field values (such as the End Time Rounding Threshold in minutes), provide the new value and the agent updates it.

Configure the Field Service mobile app.

1. The agent checks the org for an existing Field Service mobile app configuration.
2. If none exists (or a Timesheets-specific one is needed), the agent creates a Mobile App Configuration, sets its status to Published, and assigns it to the Standard User profile.
3. The agent adds a tab named **Timesheet** to the mobile app configuration and embeds the timesheetLandingPage Lightning web component in it.

When the agent finishes, an admin can validate the permission assignments, settings, and mobile app configuration in the Salesforce UI.