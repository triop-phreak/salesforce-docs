---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e11c482bca74599c840242f82e55dfe69b2a0e284976983b3b42ff797017dc5
title: Timesheets Agent with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_tmsht_timesheets_agent_with_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_timesheets_agent_with_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 095f2b7e6e8878fd41f07f783f90d18603c4c2f385c2af9a179abf063d8a64dc
description: Use AI-powered Agentforce capabilities to edit and delete timesheet records through natural language interactions, reducing manual data entry and improving timesheet management efficiency for field service teams.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Timesheets Agent with Agentforce

Use AI-powered Agentforce capabilities to edit and delete timesheet records through natural language interactions, reducing manual data entry and improving timesheet management efficiency for field service teams.

Field service technicians and crew leads manage timesheet data daily, often needing to correct entries, update times, or remove duplicate records. The Timesheets Agent leverages Salesforce Agentforce to provide conversational AI assistance for common timesheet management tasks, reducing the friction of navigating through multiple screens to make simple changes.

The Agentforce integration requires the Timesheets Agentforce add-on license. Organizations must contact their Salesforce account team to enable the add-on before configuring the AI capabilities. Once enabled, the feature can be activated through the Advanced Timesheets and Labor Cost Optimization Settings page in Setup.

- **[Edit and Delete Timesheet Operations](https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_edit_and_delete_timesheet_operations.htm&release=264.0.0&type=5)**  
    The Timesheets Agent already supports creating and deleting Timesheet records. Now we’ve added the ability to edit existing timesheet records, including modifying start times, end times, subjects, and associated work orders. Users can also delete timesheet records that were created in error. These operations are performed through natural language requests to the agent, which validates the changes against business rules before applying them.
- **[Enabling AI and Agentforce for Timesheets](https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_enabling_ai_and_agentforce_for_timesheets.htm&release=264.0.0&type=5)**  
    To enable the Timesheets Agent, navigate to the Advanced Timesheets and Labor Cost Optimization Settings page in Setup. The Enable AI and Agentforce for Timesheets toggle activates the conversational AI capabilities. This feature requires the Timesheets Agentforce add-on license, which must be provisioned separately from the base Timesheets and Labor Cost Optimization license