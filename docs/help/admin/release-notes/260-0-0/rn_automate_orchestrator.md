---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6a52a1a5306e134693a9173662fe726b2b825ad7f617323accb8c4a4c1c0f00
title: Flow Orchestration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_automate_orchestrator.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_orchestrator.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48915eea58027c8a1333ba9e1964c0525f44a783da7436518cabffa2a1ae5ea0
description: Create orchestrations and view orchestration dependencies with other automations in the Automation Lightning app. Complete orchestration work items in Flow Builder while debugging orchestrations without leaving Flow Builder.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Flow Orchestration

Create orchestrations and view orchestration dependencies with other automations in the Automation Lightning app. Complete orchestration work items in Flow Builder while debugging orchestrations without leaving Flow Builder.

- **[Create Orchestrations from the Automation Lightning App](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_orchestrator_create_orchestration_from_automation_app.htm&release=260&type=5)**  
    Start building orchestrations directly from the Automation Lightning app without going through Setup. Click New on the Orchestrations tab to open a filtered view of the New Automation window. Select the Autolaunched Automations or Triggered Automations category, and then select the specific orchestration type to create. Or search for the specific orchestration.
- **[Complete Orchestration Work Items in Flow Builder While Debugging](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_orchestrator_complete_work_item_in_flow_builder_while_debugging.htm&release=260&type=5)**  
    Complete orchestration work items while debugging an orchestration without leaving Flow Builder. Open the orchestration work item directly on the canvas from an interactive step’s card. After you complete the work item, the orchestration run resumes.
- **[View Orchestration Automation Usage in the Automation Lightning App](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_orchestrator_view_related_automation_usage.htm&release=260&type=5)**  
    Quickly identify dependencies for your orchestrations with the new Usage subtab. On the Orchestrations tab in the Automation Lightning app, select an orchestration or version, then click Usage. The subtab shows automations that the selected item uses or automations that use the selected item.
- **[Debug Specific Segments of Flow Orchestrations](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_orchestrator_set_start_end_points.htm&release=260&type=5)**  
    Accelerate testing by debugging only a targeted stage or segment of your orchestration. Define a start point to skip earlier elements, an end point to stop at a specific stage, or both to target a segment. When you set a start point, use the Configure Test Input tab to set input values for steps that rely on outputs from skipped stages or steps. To debug a single stage, set it as both the start point and the end point.
- **[Control Which Orchestration Steps to Run in Debug Mode with Test Output](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_orchestrator_use_mock_output_with_steps_in_default_mode.htm&release=260&type=5)**  
    Use test output to selectively debug orchestration steps in default mode. Skip steps that you don’t want to run to focus on specific parts of your orchestration. Previously called Manually Set Output, this capability was available only in rollback mode. The Configure Test Output tab replaces the Configure Debug tab.
- **[Other Changes to Flow Orchestration](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_orchestrator_other_changes.htm&release=260&type=5)**  
    Learn about improvements to Flow Orchestration.