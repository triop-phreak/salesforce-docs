---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 052d1fb584b843066d6b27bdfa8ee02056eb93e6bca5895550fa6e31da73c621
title: Workflows in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_workflows.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_workflows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0315be856be03e13d200ef6ac274d05e22af54932e74ece49fc3a4bc332f27b0
description: Use workflows to execute data streams, reports, and actions in your workspace. For example, create a workflow to generate a report after specific data streams are processed.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Workflows in Marketing Cloud Intelligence

Use workflows to execute data streams, reports, and actions in your workspace. For example, create a workflow to generate a report after specific data streams are processed.

- **[Create a Workflow in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_workflows_create.htm&release=264.0.0&type=5)**  
    Create a workflow to set the order of when to execute data streams, reports, and actions. You can also chain workflows together so that the end of the workflow initiates the next workflow.
- **[Execute a Workflow in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_workflows_execute.htm&release=264.0.0&type=5)**  
    You can execute a workflow manually, even if it has a defined schedule. You can run up to 10 workflows per hour.
- **[Troubleshoot a Workflow in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_workflows_troubleshoot.htm&release=264.0.0&type=5)**  
    If a workflow fails, view the log file to see what caused the failure. A workflow can run for 6 hours. If the workflow doesn’t finish executing in that time, it times out.