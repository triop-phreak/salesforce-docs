---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88f2968b939819d4023e58ba666bbde2aebe5cde9a108d0a8843b8050c102fd2
title: Set Up Vehicle Door Lock and Unlock Remote Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_remoteaction_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_remoteaction_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7fa21d29fd169406d3fe4aa81851d659e4d35788fc1a1bf1d4c1ca3a0773b080
description: Configure a remote action for locking and unlocking vehicle doors. Modify Omnistudio components, set up an integration definition, create a service process definition, and create an action deployment so that service agents can perform the remote action from a Vehicle record page.
products:
  - Automotive
release: "264"
---
# Set Up Vehicle Door Lock and Unlock Remote Action

Configure a remote action for locking and unlocking vehicle doors. Modify Omnistudio components, set up an integration definition, create a service process definition, and create an action deployment so that service agents can perform the remote action from a Vehicle record page.

1. **[Create a Named Credential for Remote Vehicle Action](https://help.salesforce.com/s/articleView?id=ind.auto_remoteactioncreate_a_named_credential_for_remote_vehicle_action.htm&release=264.0.0&type=5)**  
    Turn on Automotive Cloud Integrations and use the predefined app and its named credential to connect your external telematics system to Salesforce. Use the app to get the current status of vehicle doors and remotely change the statuses of the doors via MuleSoft.
2. **[Create an Integration Definition for Remote Vehicle Action](https://help.salesforce.com/s/articleView?id=ind.auto_remoteactioncreate_an_integration_definition_for_remote_vehicle_action.htm&release=264.0.0&type=5)**  
    To connect Automotive Cloud with an external telematics system via MuleSoft, and perform remote actions, create an integration definition by using a predefined Apex class. You can use this integration definition, or create your own. Depending on your choice of telematics provider and integration layer, you can create an integration definition with the required attributes.
3. **[Clone the Omniscript, Flexcard, and Integration Procedures for Remote Vehicle Action](https://help.salesforce.com/s/articleView?id=ind.auto_remoteactionupdate_the_integration_procedure_for_remote_vehicle_action.htm&release=264.0.0&type=5)**  
    Before you create a service process for remote actions, make sure you clone and activate the Omnistudio components that power the experience for service agents.
4. **[Create a Service Process Definition for Remote Vehicle Action](https://help.salesforce.com/s/articleView?id=ind.auto_remoteactioncreate_a_service_process_definition_for_remote_vehicle_action.htm&release=264.0.0&type=5)**  
    Create a service process for remote vehicle actions from a template. Service agents can launch a service process from the Action Launcher on a Vehicle record page to lock or unlock the doors of a vehicle.
5. **[Update the Omniscript for Remote Vehicle Action](https://help.salesforce.com/s/articleView?id=ind.auto_remoteaction_update_omiscript.htm&release=264.0.0&type=5)**  
    Update the Omniscript for remote door lock and unlock to include the service process definition name that initiates the remote action.
6. **[Clone and Activate the Flow Orchestration for Remote Vehicle Action](https://help.salesforce.com/s/articleView?id=ind.auto_remoteactionclone_and_activate_the_flow_orchestration_for_remote_vehicle_action.htm&release=264.0.0&type=5)**  
    Clone the Run Remote Action for Service Catalog Item flow orchestration template and specify the service process definition record ID and the integration definition name. Activate and run the cloned flow to execute asynchronous calls to the external telematics system for remote action and update the related case based on the call’s response.
7. **[Create an Action Deployment for Remote Vehicle Action](https://help.salesforce.com/s/articleView?id=ind.auto_remoteactioncreate_an_action_deployment_for_remote_vehicle_action.htm&release=264.0.0&type=5)**  
    To give your users quick access to the Remote Door Lock and Unlock Omniscript, create an action launcher deployment that uses the service process template. If you have an existing action launcher deployment, add the Remote Door Lock and Unlock Omniscript to it.
8. **[Customize the Case Page Layout for Remote Vehicle Action](https://help.salesforce.com/s/articleView?id=ind.auto_remoteactioncustomize_the_page_layouts_for_remote_vehicle_action.htm&release=264.0.0&type=5)**  
    Add the Case Details component to a Case record page. When the user sends a request for remote action, a case is automatically created. The case status and description is automatically updated after the call is executed. The service representative can track the case to check whether the call was successful. The Case Details component shows the sections and data attributes that you configured for the Remote Door Lock And Unlock service process in Service Process Studio.