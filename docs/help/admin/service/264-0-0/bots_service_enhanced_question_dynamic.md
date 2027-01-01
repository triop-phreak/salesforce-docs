---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: daf0893164631f167642a14f8fc6a100a9bcb7860dece126c7e302eab95f78e9
title: Ask a Question with Dynamic Options with an Enhanced Bot
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_enhanced_question_dynamic.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_enhanced_question_dynamic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5054beb9c08debccf2082ad5860bb9220b58f21fe7770eb23cde36097a4d1152
description: Create a question with rich options that are filled dynamically from the object and fields you specify. For example, ask customers to choose from a list of their recent orders or cases. Then with the help of an Apex class or flow, present options to your customer in rich messaging formats that can include custom text, images, and buttons. For a plain text experience, use the non-messaging component Dynamic Question dialog step with enhanced and standard bots.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Ask a Question with Dynamic Options with an Enhanced Bot

Create a question with rich options that are filled dynamically from the object and fields you specify. For example, ask customers to choose from a list of their recent orders or cases. Then with the help of an Apex class or flow, present options to your customer in rich messaging formats that can include custom text, images, and buttons. For a plain text experience, use the non-messaging component Dynamic Question dialog step with enhanced and standard bots.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a> for Einstein Bots.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;language=en_US" target="_blank">View supported editions</a> for Messaging.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59789e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59789e64 ">To build and manage Einstein Bots:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59789e64 ">
              <p>Customize Application</p>
              <p>OR</p>
              <p>Modify Metadata</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Bots</p>
            </td>

          </tr>
        </tbody>
      </table>

Support for messaging components varies by channel.

Before you begin:

- From the Messaging Component page in Setup, [create a question with dynamic options](https://help.salesforce.com/s/articleView?id=service.messaging_components_dynamic_options.htm&language=en_US).
    
    When you set up a question with dynamic options, you create a question to the customer. The question text isn’t visible in the Bot Builder, but you don’t need to add a separate dialog step to send it. In the bot conversation, the question text is sent to the customer when they reach the dialog step that references your component.
    
    You can view or edit the question from the Messaging Components page in Setup, in the Constants section of the Component Details page for your component.
- Create an Apex class or flow that dynamically generates session-specific choices each time the component is sent.
    - [Question with Dynamic Options: Example Apex Class](https://help.salesforce.com/s/articleView?id=service.bots_service_enhanced_question_dynamic_apex.htm&release=264.0.0&type=5 "To use a question with dynamic options with your enhanced bot, create an Apex class to populate the options from the objects and fields you specify. The Apex class must return an ID list variable as output for use with the bot.")
    - [Question with Dynamic Options: Example Flow](https://help.salesforce.com/s/articleView?id=service.bots_service_enhanced_question_dynamic_flow.htm&release=264.0.0&type=5 "To use a question with dynamic options with your enhanced bot, create an autolaunched flow to populate the options from the objects and fields you specify. The flow must return an ID list variable as output for use with the bot.")

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note These instructions assume that you use a dedicated Apex class or flow to populate the messaging component. But you can use variables from anywhere in your bot, as long as they’re of the same object type specified in the messaging component.

1. To generate choices each time the component is sent, add an Apex class or flow to your dialog.
    1. Go to the Bot Builder. Click **Dialogs**, and then select the dialog that you want to add the question with dynamic options to.
    2. From the Dialog Component Library, drag the **Apex** or **Flow** action dialog step onto the canvas.
    3. In the Step Properties panel, select the Apex class or flow associated with the question with dynamic options component.
    4. For each output, create or select a bot variable to store the output of the Apex class or flow. Create or specify an ID list variable to store the dynamic choices. You reference these variables again in the Question (Dynamic) dialog step to show available choices and other information to the customer.
2. Add the question with dynamic options to your bot.
    1. From the Dialog Component Library, drag the **Question (Dynamic)** dialog step onto the canvas.
    2. In the Step Properties panel, select the question with dynamic options associated with your Apex class or flow.
    3. To show available choices and other information with the component, for each input parameter, specify a bot variable. In most cases, specify the same output variables you created in the previous Apex or Flow action steps in the corresponding input parameter fields.
        
        For example, in an Apex action step, you store the output of the Case Search Apex class in the Case Results ID list bot variable. In the associated Question (Dynamic) dialog step, in the Record ID Options input parameter, you specify the same Case Results ID list bot variable.
        
         
        | Apex dialog step | Question (Dynamic) dialog step |
        | --- | --- |
        | ![An Apex action step showing the Case Results (Id List) output variable](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_enhanced_question_dynamic_apex.png) | ![A Question (Dynamic) step showing the Case Results (Id List) input variable](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_enhanced_question_dynamic.png) |
    4. Specify a backup rule action for the bot to use if the required input parameters don’t return any choices to show to your customer. Select **Call Dialog** or **Redirect to Dialog**, and then select the appropriate dialog.
    5. In the output section, select or create an ID variable to store the customer’s choice.
        
        ![An ID output variable](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_enhanced_question_dynamic_output.png)
    6. Tell the bot what to do if the variable already contains a value. The bot can keep the original value and skip the question, or the bot can ask the question and override the original value.
    7. Optionally, add repair attempts to prompt the customer to try again if the bot doesn’t recognize their response. In the Repairing Misunderstanding section, include one or two repair attempts.
        
        ![A repair attempt instructing the customer to choose from the options shown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_enhanced_question_dynamic_repair.png)
        
        After the bot makes these attempts, tell the bot how to resolve the issue. Specify whether the bot repeats the repair attempts until the customer selects a valid choice or moves on to the next dialog step without filling the variable.
3. Save your changes.

- **[Question with Dynamic Options: Example Apex Class](https://help.salesforce.com/s/articleView?id=service.bots_service_enhanced_question_dynamic_apex.htm&release=264.0.0&type=5)**  
    To use a question with dynamic options with your enhanced bot, create an Apex class to populate the options from the objects and fields you specify. The Apex class must return an ID list variable as output for use with the bot.
- **[Question with Dynamic Options: Example Flow](https://help.salesforce.com/s/articleView?id=service.bots_service_enhanced_question_dynamic_flow.htm&release=264.0.0&type=5)**  
    To use a question with dynamic options with your enhanced bot, create an autolaunched flow to populate the options from the objects and fields you specify. The flow must return an ID list variable as output for use with the bot.

#### See Also

- [Set Up a Dialog Question Step with Dynamic Choice Responses](https://help.salesforce.com/s/articleView?id=service.bots_service_setup_dialog_question_dynamic.htm&release=264.0.0&type=5 "Use a Dynamic Question step to offer dynamically created choices based on the output of a selected action")
- [Compare Messaging Channel Capabilities](https://help.salesforce.com/s/articleView?id=service.livemessage_managed_package_lex_differences.htm&language=en_US)
- [Considerations for Messaging Components](https://help.salesforce.com/s/articleView?id=service.messaging_components_considerations.htm&language=en_US)
- [Considerations for Messaging Components in Enhanced Bots](https://help.salesforce.com/s/articleView?id=service.bots_service_enhanced_considerations.htm&release=264.0.0&type=5 "Carefully review these considerations before setting up Enhanced Bots.")