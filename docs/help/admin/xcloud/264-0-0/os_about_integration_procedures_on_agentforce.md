---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f2d65d2cd39a8c4ab48947c3b1696577d3d5ca3cf4baf787dda8448c32cb21f
title: Integration Procedures on Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_about_integration_procedures_on_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_about_integration_procedures_on_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78f3eceddfc6a0d5465815fac3aaf3db7bc3796468c56da44d36a5a29dec0da5
description: Integration Procedures in Omnistudio are powerful tools used to automate data integration and transfer between systems. They enable the creation of complex workflows, data transformations, and business logic execution, all within a single, unified environment. Agentforce is Salesforce’s agent-focused workspace, designed to streamline customer service operations by providing a centralized platform for case management, customer interaction, and system integration.
products:
  - Omnistudio
release: "264"
---
# Integration Procedures on Agentforce

Integration Procedures in Omnistudio are powerful tools used to automate data integration and transfer between systems. They enable the creation of complex workflows, data transformations, and business logic execution, all within a single, unified environment. Agentforce is Salesforce’s agent-focused workspace, designed to streamline customer service operations by providing a centralized platform for case management, customer interaction, and system integration.

With the new Agentforce configuration for Integration Procedures, you can now bring these automation capabilities directly into the Agentforce environment. This integration simplifies workflows, automates data movement, and enhances efficiency—allowing agents to access real-time data and execute backend processes without leaving their workspace.

Industries that manage a high volume of cases, such as healthcare, insurance, and utilities can benefit from improved case management through features like smart routing, instant data access, and automated routine tasks. These enhancements lead to greater agent productivity, faster issue resolution, and a better customer experience.

Enabling Integration Procedures within Agentforce enhances agent productivity and simplifies service workflows by bringing powerful automation tools directly into the agent workspace.

Integration Procedures that are configured with Agentforce offer these benefits:

- Reusability: Leverage existing Integration Procedures without additional development.
- Real-time data access: Retrieve information instantly from multiple systems to support faster service delivery.
- Process automation: Automate routine tasks and integrate with flows, decisioning, and AI tools.
- Streamlined workflows: Centralize logic and data interactions in one environment to reduce system complexity.

Points to consider while working with Integration Procedures that are configured with Agentforce:

- Execution of user-created vs. Standard Integration Procedure - When you create an Integration Procedure version from a standard Integration Procedure version, Agentforce prioritizes the user-created Integration Procedure during execution. This means that even if both the standard and user-created Integration Procedure versions exist and are active, Agentforce always invokes the user-created Integration Procedure.
    
    For example: When you create a user-created Integration Procedure (V2) from an existing standard version (V1) and activate V2 while V1 remains active, V2 is invoked at runtime. This occurs even though both versions are active, as the agent runtime always gives precedence to the user-created version.
- Behavior on Salesforce Flow: On Flow, both the user-created and standard versions of an Integration Procedure are listed as available actions. However, regardless of which version you choose, Flow always runs the user-created version because it has higher priority.
    
    For example: Both `StandardAction` and `UserCreatedAction` versions of an Integration Procedure appear as available in Flow. Even if you select `StandardAction` while building a flow, the `UserCreatedAction` version is invoked at runtime, as it takes precedence.
- Apex class changes on Flow: When you update the input or output configuration of an Integration Procedure, the related Apex classes are automatically updated.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
    
    Note
    
    On Flow, these changes might not take effect instantly when using Integration Procedure as an invocable action, because Flow may cache older versions.

- **[Integrate Integration Procedures with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.os_integrate_integration_procedures_with_agentforce.htm&release=264.0.0&type=5)**  
    To make Integration Procedures available as a new action type within Agent Actions, start by selecting the desired Integration Procedure. Define its input and output data in JSON format, then verify the data. This process automatically converts the Integration Procedure Data JSON into a format compatible with Agentforce. Then, add the Agent Action from the Asset Library in Agentforce Studio, configure the Agent and subagent, and activate the embedded Integration Procedure within Agentforce. After it’s set up, the Integration Procedure can be triggered during agent-customer interactions to drive real-time automation and data access.