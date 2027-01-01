---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23885981cb1b2a11586e7d7f906b954dd735ef636b371aa82cdec36a4f5b552b
title: Manage Orchestrations and Work Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70b65a890d0fe8728b16d92633d00e95b6cecd68a6f969d087742377e7b42edb
description: Manage orchestrations and work items with list views. Cancel or suspend a running orchestration. Resume an orchestration run that failed within the previous 14 days because of an error in an action or flow called by a step. Or resume an orchestration run that was manually suspended. Reassign work items that have been assigned, but not completed.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Manage Orchestrations and Work Items

Manage orchestrations and work items with list views. Cancel or suspend a running orchestration. Resume an orchestration run that failed within the previous 14 days because of an error in an action or flow called by a step. Or resume an orchestration run that was manually suspended. Reassign work items that have been assigned, but not completed.

- **[View All Orchestration Work Items](https://help.salesforce.com/s/articleView?id=platform.orchestrator_manage_view_work_items.htm&release=264.0.0&type=5)**  
    Use the All Work Items list view to see all work items. Use the All Open Orchestration Work Items list view to see all assigned but not completed work items. Assigned users can see and access only their pending work items in the All Open Orchestration Work Items list view.
- **[View Orchestration Work Items on Records](https://help.salesforce.com/s/articleView?id=platform.orchestrator_manage_view_work_items_on_record.htm&release=264.0.0&type=5)**  
    Assigned orchestration work items appear directly on record pages in the Orchestration Work Guide component. Sort items by date, prioritize tasks, and track completion status.
- **[View Orchestration Runs](https://help.salesforce.com/s/articleView?id=platform.orchestrator_manage_view_orchestrations.htm&release=264.0.0&type=5)**  
    Use the Orchestration Runs list view to see all in-progress, canceled, and completed orchestration runs in your org. Access orchestration details and history through the orchestration runs list view.
- **[Reassign an Orchestration Work Item](https://help.salesforce.com/s/articleView?id=platform.orchestrator_manage_reassign_work_item.htm&release=264.0.0&type=5)**  
    Reassign an assigned work item to a different user, group, or queue.
- **[Disable All Email Notifications for Work Item Assignments](https://help.salesforce.com/s/articleView?id=platform.orchestrator_manage_disable_default_email_notifications.htm&release=264.0.0&type=5)**  
    By default, an orchestration sends an email notification when an orchestration work item is assigned or reassigned to a user, group, or queue. Disable all work item notifications to stop sending emails to internal users and credentialed Experience Cloud site visitors.
- **[Control Orchestration Work Item Email Notifications for Queue Members](https://help.salesforce.com/s/articleView?id=platform.orchestrator_manage_control_emails_sent_by_interactive_steps_assigned_to_queue.htm&release=264.0.0&type=5)**  
    Control who is sent orchestration work item email notifications when an interactive step is assigned to a queue.
- **[Suspend an In-Progress Orchestration](https://help.salesforce.com/s/articleView?id=platform.orchestrator_manage_suspend_running_orchestration.htm&release=264.0.0&type=5)**  
    Suspend an orchestration run to wait until you’re ready to continue. When you suspend a running orchestration, the current stage is also suspended. In-progress steps continue to run, but no new steps are started. If an in-progress step has output, it’s stored so it can be processed when the orchestration is resumed.
- **[Resume a Suspended Orchestration](https://help.salesforce.com/s/articleView?id=platform.orchestrator_manage_resume_suspended_orchestration.htm&release=264.0.0&type=5)**  
    Resume a suspended orchestration run to continue its processing. When a suspended orchestration run is resumed, the suspended stage is also resumed. When the orchestration run is resumed, it evaluates the status of in-progress steps and updates the step status where appropriate. Stored outputs from steps that were in progress when the orchestration run was suspended are processed.
- **[Resume a Failed Orchestration](https://help.salesforce.com/s/articleView?id=platform.orchestrator_manage_resume_failed_orchestration.htm&release=264.0.0&type=5)**  
    When an orchestration run failed within the previous 14 days because of an error in an action called by a step, you can fix the error and resume the orchestration.
- **[Cancel a Running Orchestration](https://help.salesforce.com/s/articleView?id=platform.orchestrator_manage_cancel_running_orchestration.htm&release=264.0.0&type=5)**  
    Cancel an in-progress orchestration from the orchestration runs list view.
- **[View Orchestration Dependencies in the Automation App](https://help.salesforce.com/s/articleView?id=platform.orchestrator_manage_view_usage.htm&release=264.0.0&type=5)**  
    Orchestrations rely on flows to run steps and evaluate complex conditions. To understand the relationships between an orchestration and its referenced flows, view the Usage tab of the Orchestration Version page in the Automation app.
- **[Use Orchestration Reports](https://help.salesforce.com/s/articleView?id=platform.orchestrator_manage_use_orchestration_reports.htm&release=264.0.0&type=5)**  
    Use sample Flow Orchestration reports to track orchestration usage. Sample reports include Orchestration Runs, Orchestration Stage Runs, Orchestration Step Runs, Orchestration Work Items, and Orchestration Run Logs. These sample reports are based on the Orchestration Runs Spring ’24, Orchestration Stage Runs Spring ’24, Orchestration Step Runs Spring ’24, Orchestration Work Items Spring ’24, and Orchestration Run Logs Spring ’24 custom report types.
- **[Orchestration Statuses and Milestones](https://help.salesforce.com/s/articleView?id=platform.orchestrator_manage_orchestration_statuses.htm&release=264.0.0&type=5)**  
    Each part of an orchestration has a status assigned when an orchestration runs.