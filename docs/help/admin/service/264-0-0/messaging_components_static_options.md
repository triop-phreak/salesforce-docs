---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 441ef33365497b4a034192067e0dab00667293b82ee41ffd46561fb10a32abf9
title: Create and Send Questions with Static Options in Messaging Sessions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_components_static_options.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_components_static_options.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f2fec2a66e96bc1058e5fb63e8c92d50da59edcfa950eea16b237daa8412e4a
description: Create questions with static options to standardize the way that service reps gather information from customers. For example, create a question that asks customers to select the reason for their inquiry. Reps can send the question component to customers in supported enhanced Messaging channels and Enhanced Chat.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Create and Send Questions with Static Options in Messaging Sessions

Create questions with static options to standardize the way that service reps gather information from customers. For example, create a question that asks customers to select the reason for their inquiry. Reps can send the question component to customers in supported enhanced Messaging channels and Enhanced Chat.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <tbody>
            <tr class="">
              <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions.</a></td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">
                <a name="messaging_components_static_options__d636e766"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="messaging_components_static_options__d636e766" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
                <strong>This article applies to:</strong>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced Web Chat v1, Enhanced Web Chat v2, Enhanced
                WhatsApp, Enhanced Facebook Messenger, Enhanced Apple Messages for Business, Enhanced
                LINE, and Bring Your Own Channel</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
                <strong>This article doesn’t apply to:</strong>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced SMS channels</td>

            </tr>
          </tbody>
        </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47420e102">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47420e102 ">To create messaging components:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47420e102 ">
                <p>Customize Application AND View Setup and Configuration</p>
                <p>OR</p>
                <p style="margin-bottom:0;">System Administrator
                </p>
              </td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47420e102 ">To send and receive messages in Messaging:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47420e102 ">Messaging Agent</td>

            </tr>
          </tbody>
        </table>

## Step 1: Create a Question with Options

To get started, create your question with options on the Messaging Components page in Setup.

1. From Setup, in the Quick Find box, enter Messaging Components, and then select **Messaging Components**.
2. Click **New Component**, and then click **Next**.
3. Select **Question with Options**, and then select **Static Options**.
4. Enter your question and options. If you plan to use your component in enhanced WhatsApp channels, keep your question under 20 characters and your options under 24 characters.
    
    ![Messaging component question and options windows](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/messaging_create_question_static.png)
5. Enter a name and description for your question.
    
    These values aren’t visible to customers, but service reps see the name in the list of messaging components in the Service Console. Assign an informative name so reps know when to use the component.
6. Click **Done**.
    
    The Messaging Component Builder opens.
7. On the Component Details page, further customize your component.
    1. In the Component Formats section, control the way your component appears in each type of Messaging channel. Click **Add Format**, select a format, and then click **Done**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)
        
        Note Each messaging component is available in one or more formats, such as Buttons, and some formats work only in certain channels. For a list of formats that each channel supports, see [Messaging Component Types and Formats](https://help.salesforce.com/s/articleView?id=service.messaging_component_formats.htm&release=264.0.0&type=5 "With messaging components, you can send structured content such as questions with options in enhanced Messaging channels and Enhanced Chat. Learn the purpose, format, and setup process of each component type."). It’s a good idea to add at least one supported format for each channel where the component will be sent. If no formats are added, the component uses the default text format.
    2. In the left-hand sidebar, click a format type to customize its properties.
        
        ![Question with options component with properties pane highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/messaging_question_options.png)
    3. In the Component Properties pane, configure each format’s properties. To keep it simple, select **Constant** for each Type field and select the only available constant, which comes from the information that you entered a few steps ago. Then, click **Save**.
    4. Arrange the formats you selected in priority order. If a component can’t be shown in the highest-priority format, the next format is used.
    5. To show an image with each list option, click **Constants** in the left sidebar. Edit each constant and upload an image. Some component formats don’t support images.
8. When you’re done editing your component, click **Save**.
9. Your component is saved in a draft state. When you're ready to make it available to your support team, click **Activate** at the top of the page.

If you ever need to take the component offline—for example, to give you time to reconfigure it—open it in the Messaging Component Builder and click **Deactivate**. When you're ready, activate it again.

## Step 2: Send a Question with Options in a Messaging Session

You can send questions with options to customers in enhanced Messaging channels and Enhanced Chat. 

1. During an active messaging session, click the messaging component action in the messaging window.
    
    ![Messaging component action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/component_selector_button.png)
2. Optionally, use the filter at the top to show only questions with options.
3. Select the link you want to share and click **Insert**.
    
    A placeholder appears below the message field. No preview of the component is available.
4. Click **Send**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_example.png)

Example

When a service rep sends a question with options component in an enhanced Facebook Messenger channel, the rep sees:

![Service rep view of a question component in a messaging session](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/messaging_options_agent.png)

The customer sees:

![Customer view of a question component in a messaging session](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/messaging_options_customer.png)