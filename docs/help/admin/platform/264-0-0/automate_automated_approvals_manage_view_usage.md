---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d57de4a27d1376f15d7537356e1358a84faf3e364f6714269c68b65d085bce9
title: View Flow Approval Process Dependencies in the Approvals App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_manage_view_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_view_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b53752694aa1e85b6850177d73055137dca77a3b7e7a176c402e8998d4f4d7bc
description: Flow approval processes rely on flows to run steps and evaluate complex conditions. Flows can also use an Action element to call a flow approval process. To understand the relationships between a flow approval process and the flows that it call and that call it, view the Usage tab of the Orchestration Version page or the Orchestration page in the Approvals Lightning app.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# View Flow Approval Process Dependencies in the Approvals App

Flow approval processes rely on flows to run steps and evaluate complex conditions. Flows can also use an Action element to call a flow approval process. To understand the relationships between a flow approval process and the flows that it call and that call it, view the Usage tab of the Orchestration Version page or the Orchestration page in the Approvals Lightning app.

- **[Determine Flow Usage in a Flow Approval Process Version](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_flow_approval_process_flow_usage.htm&release=264.0.0&type=5)**  
    Flow approval process versions use flows to run approval and background steps. Flow approval process version stages and steps can use flows to evaluate complex criteria. Those criteria can determine when a background or approval step starts and when to mark a stage or approval step as completed. View the flows that a flow approval process version uses to understand these relationships.
- **[Determine Flow Approval Process Usage in Flow Versions](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_flow_approval_process_usage.htm&release=264.0.0&type=5)**  
    Flow versions can call a flow approval process from an Action element using the Request Approval action. View the flow versions that use an autolaunched flow approval process before making changes to the active flow approval process version.
- **[Add the Automation Usage Component to View Flow Approval Process Dependencies](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_add_usage_component.htm&release=264.0.0&type=5)**  
    The Approvals app shows the flows that a flow approval process version uses and the flow versions that use a flow approval process. The Approvals app uses the default Orchestration Version and Orchestration pages to show this information. If you customized either page, add the Automation Usage component and save the updated page as your org default.