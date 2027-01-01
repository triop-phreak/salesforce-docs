---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84672b8600980ee95802f661f1e462f7a487b16ee06f5ba06f5c4884d7cf5769
title: Application Approval Process for Self-Service Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_application_approval_process_for_self_service_portal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_application_approval_process_for_self_service_portal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 362da7e46154e8d64ba3ec9bfabd0a008bc2ebb8255a1a0a1f3d0534577a6104
description: Automate the application approval process for Clean Energy programs.
products:
  - Energy and Utilities
release: "264"
---
# Application Approval Process for Self-Service Portal

Automate the application approval process for Clean Energy programs.

**Application Approval Process**

![Block diagram for approval process template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/block_diagram_for_applnapprovalprocess.png)

## Application Approval Process Summary

The Scheduled Application Approval flow runs once a day for all submitted applications. For each submitted application, the schedule-triggered flow launches the Trigger Application Approval flow.

The Trigger Application Approval flow:

- Validates the fields in each submitted individual application.
- Fetches the objects associated with the individual application.
- Creates action plans for manual approval. See [Configure Action Plan Templates for Application Approval Template](https://help.salesforce.com/s/articleView?id=ind.energy_configure_action_plan_templates_for_application_approval_template_ssp.htm&release=264.0.0&type=5 "Action plan templates define the tasks and action items required to complete an approval.").
- Launches a request for manual approval by using approval processes. [Configure Approval Processes for Application Approval Template](https://help.salesforce.com/s/articleView?id=ind.energy_configure_approval_processes_for_application_approval_template_ssp.htm&release=264.0.0&type=5 "Approval processes specify the sequence of the steps that are required to approve a record. Explore the sample approval process to plan your implementation.").

The Process Approved Application flow launches automatically when an application status is set to Approved. The flow creates a program enrollment record for approved applications.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note To manually reject an application, you must add a rejection reason on the Application Detail page, and then click **Reject**.

- **[Set Up Application Approval Template](https://help.salesforce.com/s/articleView?id=ind.energy_prepare_your_org_for_deployment_of_application_approval_components.htm&release=264.0.0&type=5)**  
    To set up the application approval template, you must add users to the queue, clone and publish action plan templates, add the action plans list component to the individual applications page, and add approval history to the individual applications page.
- **[Deploy Application Approval Metadata](https://help.salesforce.com/s/articleView?id=ind.Deploy_Application_Approval_Metadata.htm&release=264.0.0&type=5)**  
    Download the Application Approval SFDX metadata, and deploy them to your Salesforce org.
- **[Configure Approval Processes for Application Approval Template](https://help.salesforce.com/s/articleView?id=ind.energy_configure_approval_processes_for_application_approval_template_ssp.htm&release=264.0.0&type=5)**  
    Approval processes specify the sequence of the steps that are required to approve a record. Explore the sample approval process to plan your implementation.
- **[Configure Action Plan Templates for Application Approval Template](https://help.salesforce.com/s/articleView?id=ind.energy_configure_action_plan_templates_for_application_approval_template_ssp.htm&release=264.0.0&type=5)**  
    Action plan templates define the tasks and action items required to complete an approval.
- **[Configure the Scheduled Application Approval Flow](https://help.salesforce.com/s/articleView?id=ind.energy_deploy_application_approval_datapacks.htm&release=264.0.0&type=5)**  
    Use the Scheduled Application Approval flow template to automatically trigger the application approval process at a certain time every day for all submitted applications in your org.
- **[Configure the Trigger Application Approval Flow](https://help.salesforce.com/s/articleView?id=ind.energy_set_up_application_approval_.htm&release=264.0.0&type=5)**  
    Use the Trigger Application Approval flow template to automate the application approval process in your org.
- **[Configure the Process Approved Application Flow](https://help.salesforce.com/s/articleView?id=ind.energy_configure_the_process_approved_application_flow_ssp.htm&release=264.0.0&type=5)**  
    Use the Process Approved Application flow template to automatically create a program enrollment for approved applications.