---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3262e2cf8059fadfe9ba1015eb14256e33e524c80a4069d1e5c5f042d39029d9
title: Using Platform Automation Tools with Sales Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_automation_use_platform_tools_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_automation_use_platform_tools_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76533f20ad31a7f247567acb6b091490d392aa5076bff58f34f4d0c705ccc572
description: Add automation to Sales Engagement faster with flows designed specifically to perform common tasks. You can also use platform tools to automate your cadences when your use case doesn’t fit the options included with Sales Engagement. Flow Builder, Apex, and APIs give you maximum flexibility to meet your specific business process needs.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Using Platform Automation Tools with Sales Engagement

Add automation to Sales Engagement faster with flows designed specifically to perform common tasks. You can also use platform tools to automate your cadences when your use case doesn’t fit the options included with Sales Engagement. Flow Builder, Apex, and APIs give you maximum flexibility to meet your specific business process needs.

- **[Add Automation to Common Tasks with Standard Autolaunched Flows](https://help.salesforce.com/s/articleView?id=sales.hvs_automation_autolaunched_flow_templates.htm&release=264.0.0&type=5)**  
    A standard autolaunched flow type is designed to run automatically and perform common tasks. For example, when lead records update, you can automatically remove a lead from a cadence.
- **[Add Prospects to a Cadence Automatically with Process Builder and Apex](https://help.salesforce.com/s/articleView?id=sales.hvs_cadences_auto_add_targets.htm&release=264.0.0&type=5)**  
    Save your sales reps from taking an extra step. To automatically add lead, contact, or person account records to a cadence when the records are created, create an Apex class and a process.
- **[Remove Prospects from Cadences Automatically with Process Builder and Apex](https://help.salesforce.com/s/articleView?id=sales.hvs_cadences_auto_remove_targets_process_apex.htm&release=264.0.0&type=5)**  
    Save sales reps a step when they realize a prospect isn’t ready to buy. Create an Apex class and a process to automatically remove prospects when reps change their status to Unqualified.
- **[Automatically Set a Lead’s Status When a Step Is Completed](https://help.salesforce.com/s/articleView?id=sales.hvs_cadences_auto_set_lead_value.htm&release=264.0.0&type=5)**  
    Use an Apex trigger to subscribe to Change Data Capture events from cadences. Update a lead’s status to Contacted when a sales rep completes the First Touch step in the lead’s cadence.