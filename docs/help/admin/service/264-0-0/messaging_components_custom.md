---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4683baeeac7e99bfeeef33620e03f4aabfe2987358da0ed8ba1ed01aea192b9a
title: Share External Apps in Messaging Sessions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_components_custom.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_components_custom.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 029aa17a38021e56abc1de31677d3332ee075063da1586aaeb31664203b615e0
description: Create a custom messaging component so service reps can embed an external mobile app in enhanced Apple Messages for Business messaging sessions. Customers can then access the app’s capabilities, such as search functionality, within their Apple Messages chat.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Share External Apps in Messaging Sessions

Create a custom messaging component so service reps can embed an external mobile app in enhanced Apple Messages for Business messaging sessions. Customers can then access the app’s capabilities, such as search functionality, within their Apple Messages chat. 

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
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
                <strong>This article applies to:</strong>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced Apple Messages for Business and Bring Your Own Channel</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
                <strong>This article doesn’t apply to:</strong>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced Web Chat v1, Enhanced Web Chat v2, Enhanced
                WhatsApp, Enhanced Facebook Messenger, Enhanced SMS, and Enhanced LINE</td>

            </tr>
          </tbody>
        </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d72917e102">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72917e102 ">To create messaging components:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72917e102 ">
                <p>Customize Application AND View Setup and Configuration </p>
                <p>OR</p>
                <p style="margin-bottom:0;">System
                  Administrator </p>
              </td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72917e102 ">To send and receive messages in Messaging:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72917e102 ">Messaging Agent</td>

            </tr>
          </tbody>
        </table>

You can also use custom messaging components to share custom Lightning Web Components, custom iMessage extensions, or any URL that opens in a web view. 

For example, suppose you want to let customers browse your products without navigating away from Apple Messages. Create a custom messaging component that’s linked to your business’s mobile app. When service reps send the component in a messaging session, customers can click it to open the app within Apple Messages. They can then use the app’s product search to find the product they’re looking for.

## Step 1: Create a Custom Messaging Component

To get started, create your custom messaging component on the Messaging Components page in Setup.

1. From Setup, enter Messaging Components in the Quick Find box, and then select **Messaging Components**.
2. Click **New Component**, and then click **Next**.
3. Click **Custom**, and then click **Next**.
4. Enter a prompt and upload an image to show with the prompt.
    
    ![Prompt window of the component setup flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/custom_component.png)
5. Enter a name and description for your component.
    
    These values aren’t visible to customers, but service reps see the name in the list of messaging components in the Service Console. Assign an informative name so reps know when to use the component.
6. Click **Done**.
    
    The Messaging Component Builder opens.
7. In the Component Formats section, control the way your component appears in Apple Messages for Business channels. Click **Add Format**, select **External Application**, and then click **Done**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)
    
    Note Each messaging component is available in one or more formats, such as External Application, and some formats work only in certain channels. For a list of formats that each channel supports, see [Messaging Component Types and Formats](https://help.salesforce.com/s/articleView?id=service.messaging_component_formats.htm&release=264.0.0&type=5 "With messaging components, you can send structured content such as questions with options in enhanced Messaging channels and Enhanced Chat. Learn the purpose, format, and setup process of each component type."). It’s a good idea to add at least one supported format for each channel where the component will be sent. If no formats are added, the component uses the default text format.
8. In the left-hand sidebar, click the External Application format type to update its properties.
    1. In the App Name Configuration section, select **Literal** and enter the public name of the external app that your component is associated with.
    2. In the Prompt Configuration section, provide the text prompt that’s shown with the component. To use the prompt that you entered when you created the component, select **Constant** and select the only available constant.
    3. In the Bundle ID Configuration section, select **Literal** and enter the bundle ID of the external app. To find the bundle ID, go to [appstoreconnect.apple.com](https://appstoreconnect.apple.com/login). Select your app and view its information.
    4. In the Team ID Configuration section, select **Literal** and enter the team ID associated with your Apple developer account. To find your team ID, log into [developer.apple.com](https://developer.apple.com/) and view your membership details.
    5. In the Apple ID Configuration section, select **Literal** and enter the Apple ID associated with the external app. To find the Apple ID, go to [appstoreconnect.apple.com](https://appstoreconnect.apple.com/login). Select your app and view its information.
    6. In the Image Configuration section, provide the image shown with your custom component. To use the image that you uploaded when you created the component, select **Constant** and select the only available constant.
    7. Optionally, in the Arguments section, add arguments to pass information to the external app.
9. After you’re finished updating the External Application format properties, click **Save**.
10. In the left-hand sidebar, click the Text format type to customize the plain text version of your component, which is used if your preferred format isn’t available or won’t load.
11. When you’re done editing your component, click **Save**.
12. Your component is saved in a draft state. When you're ready to make it available to your support team, click **Activate** at the top of the page.

If you ever need to take the component offline—for example, to give you time to reconfigure it—open it in the Messaging Component Builder and click **Deactivate**. When you're ready, activate it again.

## Step 2: Send a Custom Messaging Component in a Messaging Session

You can send custom messaging components to customers in enhanced Apple Messages for Business channels. 

1. During an active messaging session, click the messaging component action in the messaging window.
    
    ![Messaging component action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/component_selector_button.png)
2. Optionally, use the filter at the top to show only custom components.
3. Select the component that you want to share and click **Insert**.
    
    A placeholder appears below the message field. No preview of the component is available.
4. Click **Send**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_example.png)

Example

The service rep sees:

![Messaging transcript showing custom component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/custom_component_agent.png)

The customer sees:

![Apple Messages chat showing custom component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/custom_component_user.png)