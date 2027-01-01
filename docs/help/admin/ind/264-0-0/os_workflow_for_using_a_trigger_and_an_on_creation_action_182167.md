---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a250e67ea00e5f10dedc3b1f60f98e6ef6827fd5613aa6c47e0b5a13b91c46cd
title: Workflow for Using a Trigger and an On Creation Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_workflow_for_using_a_trigger_and_an_on_creation_action_182167.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_workflow_for_using_a_trigger_and_an_on_creation_action_182167.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30103aac7facebabdf4bab6433ce96c8e50e524d4fbef56abcf184637ccd22ac
description: You can configure a trigger to perform initialization tasks when a new base object record is created. A common initialization task, available in Spring '20 and later releases, is to process an On Creation Action associated with the State Model Version. Other initialization tasks are possible. For example, a trigger for Application__c records sets the initial state of the associated State Model to the Submitted state.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Workflow for Using a Trigger and an On Creation Action

You can configure a trigger to perform initialization tasks when a new base object record is created. A common initialization task, available in Spring '20 and later releases, is to process an On Creation Action associated with the State Model Version. Other initialization tasks are possible. For example, a trigger for Application\_\_c records sets the initial state of the associated State Model to the Submitted state.

Before You Begin

Before you can set up a trigger and an On Creation Action, you must prepare the base object and create the State Model, States, and State Transitions. You don't need the State Rules or other actions, because your State Model only needs to reach the initial state. However, you do need the ReportCardEmail class that other actions use.

To create the example On Creation Action, you must first perform these tasks at a minimum:

- Complete the [Workflow for Preparing the Base Object for a State Model](https://help.salesforce.com/s/articleView?id=ind.os_workflow_for_preparing_the_base_object_for_a_state_model_179958.htm&release=264.0.0&type=5 "Setting up a base object for a State Model requires setting up its fields and record page, then configuring the State Model object definition to recognize the base object and its states field.").
- Complete the [Workflow for Creating a State Model, States, and Transitions](https://help.salesforce.com/s/articleView?id=ind.os_workflow_for_creating_a_state_modelstatesand_transitions_180716.htm&release=264.0.0&type=5 "A State Model consists of references to a base object and States. A State Model Version consists of State Transitions, State Rules, and Actions. Here you'll learn how to create the State Model, States, and State Transitions using the Report Card State Model as an example. Later you'll learn how to create State Rules and Actions.").
- [Create the Apex Class that Sends Emails](https://help.salesforce.com/s/articleView?id=ind.os_create_the_apex_class_that_sends_emails_181395.htm&release=264.0.0&type=5 "The ReportCardEmail Apex class sends an email based on the specified Email Template to the Contact related to the current Report_Card__c object. You can rewrite it to work with a different base object.").

In the Report Card State Model example, an enrollment email is sent to the student when a new Report\_Card\_\_c object is created.

As an alternative to using an On Creation Action, you can create an action associated with the initial state. This doesn't require a trigger. See [Workflow for Creating Actions for States and Rules](https://help.salesforce.com/s/articleView?id=ind.os_workflow_for_creating_actions_for_states_and_rules_181325.htm&release=264.0.0&type=5 "You can define Vlocity Actions for your State Model and invoke them in two ways: by arrival at specific States, or by State Rules (in Spring '20 or later releases). These actions can invoke Apex methods (in Spring '20 or later releases), OmniScripts, Cards components, and more. In the Report Card State Model, all of the actions send emails to the student.").

1. [Create an EnableStateModel Trigger in Custom Settings](https://help.salesforce.com/s/articleView?id=ind.os_create_an_enablestatemodel_trigger_in_custom_settings_182224.htm&release=264.0.0&type=5 "To create an EnableStateModel trigger for the Report_Card__c object:").
2. [Create a Trigger for the Base Object](https://help.salesforce.com/s/articleView?id=ind.os_create_a_trigger_for_the_base_object_182263.htm&release=264.0.0&type=5 "The ReportCard trigger ensures that the Report_Card.EnableStateModel setting exists and is set to On, then invokes the processOnCreateActions method. You can rewrite it to work with a different base object.").
3. [Create the Email Template for the On Creation Action](https://help.salesforce.com/s/articleView?id=ind.os_create_the_email_template_for_the_on_creation_action_182318.htm&release=264.0.0&type=5 "The On Creation Action uses its own Email Template.").
4. [Create the Vlocity Action for the On Creation Action](https://help.salesforce.com/s/articleView?id=ind.os_create_the_vlocity_action_for_the_on_creation_action_182377.htm&release=264.0.0&type=5 "The Vlocity Action connects the trigger and the Email Template.").
5. [Add the On Creation Action](https://help.salesforce.com/s/articleView?id=ind.os_add_the_on_creation_action_182456.htm&release=264.0.0&type=5 "The On Creation Action connects the Vlocity Action to the Report Card State Model.").
6. [Test the On Creation Action](https://help.salesforce.com/s/articleView?id=ind.os_test_the_on_creation_action_182485.htm&release=264.0.0&type=5 "After you have created the On Creation Action, the final task is to test it.").

- **[Create an EnableStateModel Trigger in Custom Settings](https://help.salesforce.com/s/articleView?id=ind.os_create_an_enablestatemodel_trigger_in_custom_settings_182224.htm&release=264.0.0&type=5)**  
    To create an EnableStateModel trigger for the Report\_Card\_\_c object:
- **[Create a Trigger for the Base Object](https://help.salesforce.com/s/articleView?id=ind.os_create_a_trigger_for_the_base_object_182263.htm&release=264.0.0&type=5)**  
    The ReportCard trigger ensures that the Report\_Card.EnableStateModel setting exists and is set to On, then invokes the processOnCreateActions method. You can rewrite it to work with a different base object.
- **[Create the Email Template for the On Creation Action](https://help.salesforce.com/s/articleView?id=ind.os_create_the_email_template_for_the_on_creation_action_182318.htm&release=264.0.0&type=5)**  
    The On Creation Action uses its own Email Template.
- **[Create the Vlocity Action for the On Creation Action](https://help.salesforce.com/s/articleView?id=ind.os_create_the_vlocity_action_for_the_on_creation_action_182377.htm&release=264.0.0&type=5)**  
    The Vlocity Action connects the trigger and the Email Template.
- **[Add the On Creation Action](https://help.salesforce.com/s/articleView?id=ind.os_add_the_on_creation_action_182456.htm&release=264.0.0&type=5)**  
    The On Creation Action connects the Vlocity Action to the Report Card State Model.
- **[Test the On Creation Action](https://help.salesforce.com/s/articleView?id=ind.os_test_the_on_creation_action_182485.htm&release=264.0.0&type=5)**  
    After you have created the On Creation Action, the final task is to test it.