---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3cfcc6ecf241408cb373e00494f815ceb5d5db140e5110d0a7b89a6ebb3d9970
title: Workflows in MDP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_workflows.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_workflows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e093741d7b777f4ec92ee86b09111e13485b4edece01348808e041f6b3e85b8
description: Use workflows to execute data streams, reports, and actions in your workspace. For example, create a workflow to generate a report after specific data streams are processed.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Workflows in MDP

Use workflows to execute data streams, reports, and actions in your workspace. For example, create a workflow to generate a report after specific data streams are processed.

- **[Create a Workflow](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_workflows_create.htm&release=264.0.0&type=5)**  
    Create a workflow to set the order of when to execute data streams, reports, and actions. You can also chain workflows together so that the end of the workflow initiates the next workflow.
- **[Execute a Workflow](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_workflows_execute.htm&release=264.0.0&type=5)**  
    You can execute a workflow manually, even if it has a defined schedule. You can run up to 10 workflows per hour.
- **[Troubleshoot a Workflow](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_workflows_troubleshoot.htm&release=264.0.0&type=5)**  
    If a workflow fails, view the log file to see what caused the failure. A workflow can run for 6 hours. If the workflow doesn’t finish executing in that time, it times out.