---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2d6aa8c7a3535b3a608a358c8707b69d9a059f344fca35656e6099e93a8ac5f
title: Screen Flow Examples
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_screen_flow_examples.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_screen_flow_examples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 024abf0c633e92386f2b066cf6958ab1d14e67fa5c259516f348536cd20299cb
description: Follow step-by-step examples that show you how to build common screen flow solutions.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Screen Flow Examples

Follow step-by-step examples that show you how to build common screen flow solutions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

These examples walk you through building screen flows for real-world use cases. Each example includes detailed steps to help you understand how to combine screen components, elements, and resources to create effective flows.

- **[Build a Dynamic Sales Pipeline View in a Screen Flow Example](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_screen_kanban_board.htm&release=264.0.0&type=5)**  
    This example shows how you can use the Kanban Board component to organize a collection of records, such as opportunities, into columns for a visual representation of your data.
- **[Use an Online Form to Create a Record Example](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_use_online_form_create_record.htm&release=264.0.0&type=5)**  
    Create a screen flow that collects information about a new opportunity and then automatically creates an opportunity record. For example, on customer calls, your reps scramble to capture notes about customer interest in new products. They often use sticky notes, which are hard to read or get lost. Create an online form embedded on the case record page so they can quickly capture and confirm basic information. When they submit the form, the screen flow creates a new opportunity on the Account record that’s related to the case.
- **[Create a Contact for Each Beneficiary on a Policy Example](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screencmp_loop_through_user_input_in_the_repeater_screen_component.htm&release=264.0.0&type=5)**  
    Add a Repeater component to a screen, and then add child components to represent a beneficiary on a policy. Loop over the output Repeater component to create a collection of Contact records. Then use the collection to create a Contact record for each beneficiary.
- **[Keep Users Informed With a Message Screen Component](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_message_screencmp.htm&release=264.0.0&type=5)**  
    Use a screen flow to collect contact and company information, then call an autolaunched flow to create account and contact records. Show a message to the running user about the new records by using a Message screen component. Then send the contact an email.
- **[Create Multiple Records with a Repeater Screen Component Example](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_screen_comp_repeater.htm&release=264.0.0&type=5)**  
    This example creates screen flows that use Repeater components to collect information for multiple related items and perform bulk actions on that data. Use Repeater components when you need to gather the same type of information for multiple records, such as collecting product information for multiple items. The flow can then automatically create and link related records based on the collected information.
- **[Add Records from User Input in Screens Using Repeaters Example](https://help.salesforce.com/s/articleView?id=platform.flow_elements_screen_modify_records.htm&release=264.0.0&type=5)**  
    This example uses a screen flow with the Repeater component to gather information from users at run time. You can collect data for multiple items in a group. The Repeater component has one or more child components. The values in these components can be prepopulated on the screen at run time. Users can update, delete, and add values for the group. The changes from the user interaction can be also be committed to Salesforce records.
- **[Onboard a New Account with a Screen Flow Example](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_onboard_account_screen_flow.htm&release=264.0.0&type=5)**  
    This example creates a screen flow that sales reps launch from an account to update onboarding fields, attach paperwork, and create tasks.
- **[Collect Customer Feedback with a Screen Flow in Experience Cloud](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_customer_feedback_screen_flow.htm&release=264.0.0&type=5)**  
    Build a screen flow that customers run from an Experience Cloud site to rate their experience. When the score is low, the flow assigns a follow-up task to the account owner.