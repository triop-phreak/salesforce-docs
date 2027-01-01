---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c652052b2976739a4c064234ef20efc3a3e6867f205488d2ff6612ff6deb37a
title: View Orchestration Dependencies in the Automation App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_manage_view_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_manage_view_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29e380416d011f9c8d6c00e6a176d9d04886a809da4484311d6ec89a441e2494
description: Orchestrations rely on flows to run steps and evaluate complex conditions. To understand the relationships between an orchestration and its referenced flows, view the Usage tab of the Orchestration Version page in the Automation app.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# View Orchestration Dependencies in the Automation App

Orchestrations rely on flows to run steps and evaluate complex conditions. To understand the relationships between an orchestration and its referenced flows, view the Usage tab of the Orchestration Version page in the Automation app.

- **[Determine Flow Usage in an Orchestration Version](https://help.salesforce.com/s/articleView?id=platform.orchestrator_manage_orchestration_flow_usage.htm&release=264.0.0&type=5)**  
    Orchestration versions use flows to run interactive and background steps. Orchestration version stages and steps can use flows to evaluate complex criteria. Those criteria can determine when a background, interactive step, or MuleSoft step starts and when to mark a stage or interactive step as completed. View the flows that an orchestration version uses to understand the relationships between an orchestration version and the flows it references.
- **[Add the Automation Usage Component to the Orchestration Record Version Page](https://help.salesforce.com/s/articleView?id=platform.orchestrator_manage_add_usage_component.htm&release=264.0.0&type=5)**  
    The Automation app shows the flows that an orchestration version uses. If you customized the Default Orchestration Version Record page, add the Automation Usage component to your page and save it as your org default.