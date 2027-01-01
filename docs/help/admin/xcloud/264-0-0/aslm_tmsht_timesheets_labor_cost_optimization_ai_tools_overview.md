---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 569dba2fdc6889dbf183f954ab37c80629ba90bd8e95f328999efa96db6cfaeb
title: Timesheets and Labor Cost Optimization Setup with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_tmsht_timesheets_labor_cost_optimization_ai_tools_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_timesheets_labor_cost_optimization_ai_tools_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 639cff204353f118723de290f3c2b6a4e2caf4474b55ff3d8a2a310f00879206
description: With an AI agent working headlessly through a command-line interface, a Salesforce admin configures Timesheets and Labor Cost Optimization for Field Service without clicking through each Setup node manually.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Timesheets and Labor Cost Optimization Setup with AI Tools

With an AI agent working headlessly through a command-line interface, a Salesforce admin configures Timesheets and Labor Cost Optimization for Field Service without clicking through each Setup node manually.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions of Field Service Plus for Energy &amp; Utilities, and all editions of Asset Service Lifecycle Management</td></tr></tbody></table>

Directed from a command-line coding tool, such as Claude Code or Agentforce Vibes, the agent assigns the required permission sets to the technician, supervisor, and admin users. It then enables the Timesheets and Labor Cost Optimization settings and configures the Field Service mobile app with a Timesheet tab.

Instead of stepping through permissions, feature settings, and mobile configuration one at a time, the admin directs the agent to run the setup end-to-end, then verifies the result in the Salesforce UI.

Because the agent sequences permissions, feature settings, and mobile app configuration in one guided run, the admin avoids configuring dependent steps out of order.

## Scenario

Maya, an Energy & Utilities operations admin, must set up Timesheets and Labor Cost Optimization in an org that already has Field Service installed so technicians and supervisors can log and approve time fast.

She doesn't want to navigate multiple Setup areas, such as assigning permission sets across technician (Time Logger), supervisor (Time Approver), and admin users, turning on feature settings, and building a mobile app configuration with the right tab and component. In those areas, steps are easy to miss or perform out of order.

She prompts an AI coding agent from the command line to set up timesheets end-to-end. The agent assigns the required permission sets, enables Timesheets and Labor Cost Optimization settings, and creates a published Field Service mobile app configuration complete with a Timesheet tab.

What normally takes hours of multi-page setup clicks becomes one guided conversation, leaving the org with proper user permissions and a mobile timesheet experience ready for admin validation in the Salesforce UI.

- **[Timesheets and Labor Cost Optimization Requirements](https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_timesheets_labor_cost_optimization_requirements.htm&release=264.0.0&type=5)**  
    Before you set up timesheets and labor cost optimization with AI tools, confirm that your org has Field Service installed and the required licenses, features, and edition. You also need admin credentials, the Salesforce CLI, an AI coding agent, such as Claude Code or Agentforce Vibes, and at least one technician user and one admin user.
- **[Timesheets and Labor Cost Optimization Design Considerations](https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_timesheets_labor_cost_optimization_design_considerations.htm&release=264.0.0&type=5)**  
    Keep these design considerations in mind when you set up timesheets and labor cost optimization headlessly with AI tools. The initiate prompt matters: Setup timesheet alone can fail to find the correct endpoint. Use setup timesheets end-to-end.
- **[Set Up Timesheets and Labor Cost Optimization with AI Tools](https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_set_up_timesheets_labor_cost_optimization_ai_tools.htm&release=264.0.0&type=5)**  
    Use these steps to set up timesheets and labor cost optimization with Claude or Agentforce Vibes and the Salesforce CLI.
- **[Validate the Timesheets and Labor Cost Optimization Setup in Salesforce UI](https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_validate_timesheets_labor_cost_optimization_setup.htm&release=264.0.0&type=5)**  
    Log in as a Salesforce admin and confirm the permission assignments, Labor Cost Optimization settings, and Field Service mobile app configuration in Setup.