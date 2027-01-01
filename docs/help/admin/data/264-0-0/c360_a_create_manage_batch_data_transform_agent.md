---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4be19ea897827d921828f262a8bdfc51076426ef2731559e34622713da6e41e6
title: Create and Manage Batch Data Transforms with the Transform Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_manage_batch_data_transform_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_manage_batch_data_transform_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e38914ea5b74256a8501d6ddb562d3ec838a0a070d6a47b66053c4cfc4157792
description: The Transform Agent turns natural-language requests, such as populating empty fields, creating calculated columns, or formatting data, into SQL-driven transforms targeting a data lake object (DLO) or data model object (DMO). It builds, runs, monitors, and manages those transforms. That's a faster path than building every node on the canvas for batch data transforms.
products:
  - Data 360
release: "264"
---
# Create and Manage Batch Data Transforms with the Transform Agent

The Transform Agent turns natural-language requests, such as populating empty fields, creating calculated columns, or formatting data, into SQL-driven transforms targeting a data lake object (DLO) or data model object (DMO). It builds, runs, monitors, and manages those transforms. That's a faster path than building every node on the canvas for batch data transforms.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data Cloud. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;type=5&amp;language=en_US" target="_blank">Data Cloud edition availability</a>.</td></tr></tbody></table>

## Key Capabilities

- - Natural Language: Describe the changes you want, and the agent creates a SQL transformation for them.
    - Output Flexibility: The agent writes to existing DMOs or DLOs, or creates new target objects.
    - Execution and Monitoring: The agent starts runs, checks current progress, and accesses logs for previous runs.
    - Schedule Tracking: Ask the agent when future runs are scheduled.
    - Error Recovery and Cancellation: Stop active runs or retry operations that didn't complete.
    - Transform Deletion: Remove obsolete transforms after you confirm.

- **[Enable the Transform Agent](https://help.salesforce.com/s/articleView?id=data.c360_a_enable_transform_agent.htm&release=264.0.0&type=5)**  
    Turn on the Transform Agent so users can create, run, and manage batch data transforms in natural language.
- **[Use the Transform Agent](https://help.salesforce.com/s/articleView?id=data.c360_a_ask_transform_agent.htm&release=264.0.0&type=5)**  
    Ask the Transform Agent to create, edit, run, monitor, and manage data transforms in natural language. Review what the agent generates before you treat a new transform as ready for production.
- **[Transform Agent Conversation Tips](https://help.salesforce.com/s/articleView?id=data.c360_a_transform_agent_conversation.htm&release=264.0.0&type=5)**  
    The Transform Agent uses standard actions to create, run, monitor, and manage transforms. You don't pick an action in the UI. Describe the job, and the agent selects the action.
- **[Edit Batch Data Transforms with the Transform Agent](https://help.salesforce.com/s/articleView?id=data.c360_a_edit_batch_transform_agent.htm&release=264.0.0&type=5)**  
    Use the Transform Agent to change a saved transform, its run schedule, or a transform you haven’t saved. Confirm each change, and undo it if needed.
- **[Disable the Transform Agent](https://help.salesforce.com/s/articleView?id=data.c360_a_disable_transform_agent.htm&release=264.0.0&type=5)**  
    Control whether the Data 360 Transform Agent is active and accessible in your org.
- **[Transform Agent Actions](https://help.salesforce.com/s/articleView?id=data.c360_a_transform_agent_action.htm&release=264.0.0&type=5)**  
    Standard Agentforce actions that the Transform Agent uses to create, run, monitor, and manage data transforms.
- **[Transform Agent Considerations and Troubleshooting](https://help.salesforce.com/s/articleView?id=data.c360_a_transform_agent_considerations_troubleshooting.htm&release=264.0.0&type=5)**  
    Review how the Transform Agent creates and changes transforms, and resolve common issues such as a create that didn't complete, an unexpected target object, or a run that doesn't start.