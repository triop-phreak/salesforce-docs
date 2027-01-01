---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93d5e0633d175308ca53ec13ada321adf5d5a63f62b08e31eb528455daa46f66
title: Application Approval Process (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_application_approval_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_application_approval_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16bf716a9f388f7c5bbe51560339755fc8b1966f05eaa2170a515f5ec28cb454
description: Automate the application approval process for energy and utility programs such as Clean Energy Programs, EV charger installation services, and rebates for energy-efficient appliances.
products:
  - Energy and Utilities
release: "264"
---
# Application Approval Process (Managed Package)

Automate the application approval process for energy and utility programs such as Clean Energy Programs, EV charger installation services, and rebates for energy-efficient appliances.

![Managed Package App](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/managedpackageicon_041724_zh.png)This app is part of the Energy and Utilities Cloud managed package.

The application approval process streamlines your business unit's application approval process using these flows:

- Scheduled Application Approval: This schedule-triggered flow launches the approval process on a schedule.
- Trigger Application Approval: This auto-launched flow validates the application details and launches action plan templates.
- Process Approved Application: This record-triggered flow creates a program enrollment record once the application status is approved.

## Application Approval Process Workflow

![Block diagram for approval process template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/flow_templates.png)

## Application Approval Process Summary

The Scheduled Application Approval flow runs once a day for all submitted applications. For each submitted application, the schedule-triggered flow launches the Trigger Application Approval flow.

The Trigger Application Approval flow:

- Validates the fields in each submitted individual application.
- Fetches the objects associated with the individual application.
- Passes the program name to the expression set, and gathers the output to decide if the application must be approved, rejected, or sent for manual approval. See [Configure Business Rules Engine Objects for Application Approval Template](https://help.salesforce.com/s/articleView?id=ind.energy_configuring_business_rules_engine_objects.htm&release=264.0.0&type=5 "Business Rules Engine objects automate the approval process workflow by passing program information to decision makers to approve or reject a request.").
- Creates action plans for manual approval. See [Configure Action Plan Templates for Application Approval Template](https://help.salesforce.com/s/articleView?id=ind.energy_configuring_action_plan_templates.htm&release=264.0.0&type=5 "Action plan templates define the tasks and action items required to complete an approval.").
- Launches a request for manual approval by using approval processes. [Configure Approval Processes for Application Approval Template](https://help.salesforce.com/s/articleView?id=ind.energy_configuring_approval_processes.htm&release=264.0.0&type=5 "Approval processes specify the sequence of the steps that are required to approve a record. Explore the sample approval process to plan your implementation.").

The Process Approved Application flow launches automatically when an application status is set to Approved. The flow creates a program enrollment record for approved applications.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note To manually reject an application, you must add a rejection reason on the Application Detail page, and then click **Reject**.

To set up the Application Approval Process, complete each of these tasks:

- **[Set Up Application Approval Template](https://help.salesforce.com/s/articleView?id=ind.energy_set_up_application_approval_template.htm&release=264.0.0&type=5)**  
    To set up the application approval template, you must add users to the queue, clone and publish action plan templates, add the action plans list component to the individual applications page, and add approval history to the individual applications page.
- **[Configure Approval Processes for Application Approval Template](https://help.salesforce.com/s/articleView?id=ind.energy_configuring_approval_processes.htm&release=264.0.0&type=5)**  
    Approval processes specify the sequence of the steps that are required to approve a record. Explore the sample approval process to plan your implementation.
- **[Configure Action Plan Templates for Application Approval Template](https://help.salesforce.com/s/articleView?id=ind.energy_configuring_action_plan_templates.htm&release=264.0.0&type=5)**  
    Action plan templates define the tasks and action items required to complete an approval.
- **[Configure Business Rules Engine Objects for Application Approval Template](https://help.salesforce.com/s/articleView?id=ind.energy_configuring_business_rules_engine_objects.htm&release=264.0.0&type=5)**  
    Business Rules Engine objects automate the approval process workflow by passing program information to decision makers to approve or reject a request.
- **[Configure the Scheduled Application Approval Flow](https://help.salesforce.com/s/articleView?id=ind.energy_configure_the_scheduled_application_approval_flow.htm&release=264.0.0&type=5)**  
    Use the Scheduled Application Approval flow template to automatically trigger the application approval process at a certain time every day for all submitted applications in your org.
- **[Configure the Trigger Application Approval Flow](https://help.salesforce.com/s/articleView?id=ind.energy_configure_the_trigger_application_approval_flow.htm&release=264.0.0&type=5)**  
    Use the Trigger Application Approval flow template to automate the application approval process in your org.
- **[Configure the Process Approved Application Flow](https://help.salesforce.com/s/articleView?id=ind.energy_configure_the_process_approved_application_flow.htm&release=264.0.0&type=5)**  
    Use the Process Approved Application flow template to automatically create a program enrollment for approved applications.