---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac346b7798f6450aad06923ee440cac22b0e06f6b881eb993c8bd10ff9d46f11
title: Flow Approval Processes Concepts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_concepts.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_concepts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2315b21f8a1fdc06b3f8d1f260514625656fcac4d10355b84ad9236ce961f127
description: Learn about what a flow approval process is made of and how it relates to orchestration runs, flows, approval submissions, and approval work items.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Flow Approval Processes Concepts

Learn about what a flow approval process is made of and how it relates to orchestration runs, flows, approval submissions, and approval work items.

- **[Flow Approval Processes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_concept_approval_orchestrations.htm&release=264.0.0&type=5)**  
    A flow approval process contains stages, steps, and decisions to organize complex approval sequences. Create flow approval processes by using the Flow Approval Process tiles in the New Automation window. Create autolaunched flow approval processes in the Approval app. Build flow approval processes in Flow Builder.
- **[Flow Approval Process Types](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_concepts_type.htm&release=264.0.0&type=5)**  
    The type of a flow approval process determines how it's triggered and who can start it. Determine which type to use based on what starts the approval process and how much control you need over when it runs.
- **[Triggers for Flow Approval Processes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_concepts_trigger.htm&release=264.0.0&type=5)**  
    Creating or updating a record can start a record-triggered flow approval process. In the Start element of a record-triggered flow approval process, configure the conditions for the trigger. Use Flow Trigger Explorer to order record-triggered flow approval processes, orchestrations, and flows.
- **[Building Blocks of Flow Approval Processes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_concepts_building_blocks.htm&release=264.0.0&type=5)**  
    Stages, steps, and flows are the building blocks of a flow approval process.
- **[Automatic Output in Flow Approval Processes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_automatic_output.htm&release=264.0.0&type=5)**  
    Flow approval processes reference the status of stages and steps and output from referenced flows using automatic output.
- **[Record Locking in Flow Approval Processes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_concept_record_locking.htm&release=264.0.0&type=5)**  
    Record locking controls who can change a record associated with an in-progress approval submission. The way you implement record locking depends on whether the approval steps in a flow approval process stage run consecutively or concurrently.
- **[Flow Approval Process Notification Emails](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_concepts_approval_user_emails.htm&release=264.0.0&type=5)**  
    By default, a flow approval process sends email notifications to approval submitters, assigned approvers, and approvers’ delegates.
- **[Error Handling in Flow Approval Processes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_error_handling.htm&release=264.0.0&type=5)**  
    Error handling addresses how to manage unexpected issues that can occur when a flow approval process runs. Configure fault paths for stages to define actions to take if issues occur, ensuring that approval submissions are approved or rejected instead of failing.
- **[Running Context of a Flow Approval Process](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_concepts_running_user.htm&release=264.0.0&type=5)**  
    The running context determines the access that a flow approval process has to Salesforce data and the context used by a paused flow approval process to resume. By default, the running context of an autolaunched or record-triggered flow approval process is the Automated Process User in system context.
- **[Flow Approval Process Versioning](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_concepts_versioning.htm&release=264.0.0&type=5)**  
    Flow approval processes have two levels of versioning: the version of the flow approval process and the version of a flow called by a flow approval process.
- **[Approval Submissions and Orchestration Runs](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_approval_submission.htm&release=264.0.0&type=5)**  
    Salesforce creates an approval submission when a record is submitted for approval by using a flow approval process. Each approval submission has an associated orchestration run.
- **[Approval Work Items and Orchestration Work Items](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_concepts_work_items.htm&release=264.0.0&type=5)**  
    Approval steps create work items assigned to users, groups, or queues. Approval steps also automatically send email notifications to approvers. Approvers complete approval work items through the Orchestration Work Guide component, email responses, or the Approval Work Items list view. Each approval work item is linked to an orchestration work item.