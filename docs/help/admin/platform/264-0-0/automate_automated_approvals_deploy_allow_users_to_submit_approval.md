---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05b9fc606c28a67084f5c52594ee874aec4578bf1f6b15dac41b5450a86f0b9e
title: Make Autolaunched Flow Approval Processes Available to Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_deploy_allow_users_to_submit_approval.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_deploy_allow_users_to_submit_approval.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7868d6ba58433665cf7f31800d4b6884a04d36cfb652706a92e0a58b3fa1b7f2
description: Approvals based on an active, record-triggered flow approval process automatically run when a record is added or updated and meets the flow approval process’s entry criteria. However, approvals based on an active, autolaunched flow approval process aren’t run automatically. Before a user can manually submit an approval, create a button that calls an active autolaunched flow approval process and add the button to the relevant record page.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Make Autolaunched Flow Approval Processes Available to Users

Approvals based on an active, record-triggered flow approval process automatically run when a record is added or updated and meets the flow approval process’s entry criteria. However, approvals based on an active, autolaunched flow approval process aren’t run automatically. Before a user can manually submit an approval, create a button that calls an active autolaunched flow approval process and add the button to the relevant record page.

- **[Configure Multiple Flow Approval Processes for a Record Page](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_deploy_request_approvals_component.htm&release=264.0.0&type=5)**  
    Add the Request Approvals component to a record page layout in Lightning App Builder. Configure up to 10 flow approval processes in the component so that submitters can select the process they prefer for submission. You can configure each flow approval process so that submitters can select an approver and add submission comments.
- **[Configure a Single Flow Approval Process for a Record Page](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_deploy_request_approval_component.htm&release=264.0.0&type=5)**  
    Add the Request Approval component to a record page layout in Lightning App Builder. Submitters can submit a record for approval by using the component. Configure the component so that submitters can select an approver and add submission comments. You can configure only one flow approval process in the Request Approval component.
- **[Configure Multiple Flow Approval Processes for an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_deploy_request_approvals_component_to_site.htm&release=264.0.0&type=5)**  
    Add the Request Approvals component to an object details page layout in Experience Builder. Configure up to 10 flow approval processes in the component so that credentialed Experience Cloud site visitors can select the process they prefer for submission. You can configure each flow approval process so that submitters can select an approver and add submission comments.
- **[Configure a Single Flow Approval Process for an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_deploy_request_approval_component_to_site.htm&release=264.0.0&type=5)**  
    Add the Request Approval component to an object details page layout in Experience Builder. Credentialed Experience Cloud site visitors can submit a record for approval by using the component. Configure the component so that submitters can select an approver and add submission comments. You can configure only one flow approval process in the Request Approval component.
- **[Create a Button that Runs an Autolaunched Flow Approval Process](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_deploy_create_button_for_autolaunched_approval_orchestration.htm&release=264.0.0&type=5)**  
    So that users can manually send a record for approval by using an autolaunched flow approval process, create a button for the records to be submitted for approval.
- **[Add a Custom Button to Run an Autolaunched Flow Approval Process](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_deploy_add_button_to_record_page.htm&release=264.0.0&type=5)**  
    After you create a button that runs an active, autolaunched flow approval process, add it to the Lightning Experience record page layout for the affected object. After it’s added to the record page layout, users can manually submit records for approval.