---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fcf6920e6f636eea774e079bae282c282be4f1a56d144e86d4c48728203525fd
title: Create and Send Authentication Requests in Messaging Sessions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_components_auth.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_components_auth.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9cf871b168ade5098710638e52d8543a57729ece0cb955d2d1b197a3cc235419
description: Let service reps verify a customer’s identity during an enhanced Apple Messages for Business messaging session. Using an authentication messaging component and an Apex class, prompt the customer to log into an authentication provider such as Google.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Create and Send Authentication Requests in Messaging Sessions

Let service reps verify a customer’s identity during an enhanced Apple Messages for Business messaging session. Using an authentication messaging component and an Apex class, prompt the customer to log into an authentication provider such as Google. 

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
                <a name="messaging_components_auth__d1184e1047"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="messaging_components_auth__d1184e1047" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
                <strong>This article applies to:</strong>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced Apple Messages for Business channels</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
                <strong>This article doesn’t apply to:</strong>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced Web Chat v1, Enhanced Web Chat v2, Enhanced
                WhatsApp, Enhanced Facebook Messenger, Enhanced SMS, Enhanced LINE, and Bring Your Own
                Channel</td>

            </tr>
          </tbody>
        </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d84828e102">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84828e102 ">To create messaging components:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84828e102 ">
                <p>Customize Application AND View Setup and Configuration </p>
                <p>OR</p>
                <p style="margin-bottom:0;">System
                  Administrator </p>
              </td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84828e102 ">To send and receive messages in Messaging:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84828e102 ">Messaging Agent</td>

            </tr>
          </tbody>
        </table>

You can authenticate users with one of Salesforce’s standard authentication providers, such as Google, Salesforce, and Facebook. Or, you can create a custom authentication provider, which involves a few extra steps.

## Step 1: Prepare for Authentication

To get started adding an authentication option to your enhanced Apple Messages for Business channel, configure the app you’ll use for authentication, create an Apex class, add your authentication provider in Setup, and update your settings in Apple Business Register.

1. In the settings of your external identity provider, create an authentication app.
2. In your authentication app settings, copy these values and save them for later: App Client ID, App Client Secret, OAuth URL, Token URL.
3. In Salesforce, configure a standard or custom authentication provider.
    
    For steps, see [Configure a Predefined Authentication Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_predefined_authentication_provider_parent.htm&type=5&language=en_US) or [Create a Custom Authentication Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_plugin_custom.htm&type=5&language=en_US). If you use a custom authentication provider, you must also create a custom metadata type.
4. On the Apex Classes page in Setup, create an Apex class to be used during authentication. The class must implement the `RichMessaging.AuthRequestHandler` interface. For details and an example, see [AuthRequestHandler Interface](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_interface_RichMessaging_AuthRequestHandler.htm).
5. If you’re using a custom authentication provider and your Apex class makes any HTTP callouts to fetch information, add each HTTP base URL as a corresponding remote site on the Remote Site Settings page in Setup.
6. If you didn’t already, add and configure your authentication provider in Setup. 
    1. On the Auth Providers page in Setup, click **Edit** next to an existing authentication provider or click **New** to add one.
    2. Select **Link to messaging components**.
    3. In the Registration Handler field, select the Apex class that you created.
    4. In the Token Endpoint URL field, add the Token URL that you copied from your authentication app.
    5. Complete the remaining fields and save your changes.
7. Configure your Apple Messages for Business channel to allow authentication.
    1. Go to [register.apple.com](https://register.apple.com/) and sign in with the Apple ID of the administrator or technical contact for the Messages for Business account.
    2. Open the channel that you want to configure.
    3. In the Integrated Oauth2 Authentication section, click **Edit**.
    4. Update the Oauth URL, Token URL, and Client Identifier with your app’s Authorize Endpoint URL, Token Endpoint URL, and Client Identifier.
    5. Save and submit the updates for review by Apple. This process may take a few days.

## Step 2: Create an Authentication Messaging Component

After completing the preparation steps, create an authentication messaging component that service reps can use to verify customers’ identity in messaging sessions.

1. Go to the Messaging Components page in Setup.
2. Click **New Component**.
3. Click **Authentication**, and then click **Next**.
4. Select your authentication provider, enter a prompt, and upload an image that appears with the authentication request. Then, click **Next**.
    
    ![Auth provider window in new component flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/messaging_auth_1.png)
5. Leave the plain text version of your component as is, and click **Next**.
6. Add a name and description for your component.
    
    These values aren’t visible to customers, but service reps see the name in the list of messaging components in the Service Console. Assign a name that indicates the component’s purpose so service reps know when to use it.
7. Click **Done**. The Messaging Component Builder opens.
    
    ![Messaging Component Builder showing a new authentication component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/messaging_auth_2.png)
8. In the Component Formats section, control how the component looks in messaging sessions. Click **Add Format**, select **Authentication**, and then click **Done**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)
    
    Note Each messaging component is available in one or more formats, such as Authentication, and some formats work only in certain channels. For a list of formats that each channel supports, see [Messaging Component Types and Formats](https://help.salesforce.com/s/articleView?id=service.messaging_component_formats.htm&release=264.0.0&type=5 "With messaging components, you can send structured content such as questions with options in enhanced Messaging channels and Enhanced Chat. Learn the purpose, format, and setup process of each component type."). It’s a good idea to add at least one supported format for each channel where the component will be sent. If no formats are added, the component uses the default text format.
9. In the left-hand sidebar, click the Authentication format type to update its properties.
    1. Leave the Authentication Configuration section, which shows your authentication provider’s scope and secret as read-only values, as is.
    2. In the Message Configuration section, provide a prompt that asks the customer to enter their login credentials. Customers click the prompt to view the login screen. To use the prompt that you entered when you created the component, select **Constant** and select the only available constant.
    3. In the Confirmation Configuration section, select **Literal** and enter a message to show to customers after they enter their login credentials.
    4. In the Image Configuration section, provide an image to show with the component. To use the image that you uploaded when you created the component, select **Constant** and select the only available constant.
10. Optionally, in the left-hand sidebar, click the Text format type to update the plain text version of your component.
11. In the Details section of your component, find the Callback URL field and copy the URL.
12. Click **Save**.
13. Your component is saved in a draft state. When you're ready to make it available to your support team, click **Activate** at the top of the page.
    
    If you ever need to take the component offline—for example, to give you time to reconfigure it—open it in the Messaging Component Builder and click **Deactivate**. When you're ready, activate it again.
14. Add two redirect URLs to allow the identity provider to communicate with Salesforce.
    1. In the settings of your external identity provider, go to the authentication app you created.
    2. Add two URLs to the list of redirect URLs: https://auth.businesschat.apple.com and the callback URL that you copied from your authentication component details.

## Step 3: Send an Authentication Request in a Messaging Session

You can send authentication messaging components to customers in enhanced Apple Messages for Business channels. 

1. During an active messaging session, click the messaging component action in the messaging window.
    
    ![Messaging component action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/component_selector_button.png)
2. Optionally, use the filter at the top to show only authentication components.
3. Select the component that you want to share and click **Insert**.
    
    A placeholder appears below the message field. No preview of the component is available.
4. Click **Send**.
5. The customer clicks the component link and enters their login credentials.
6. If the credentials are correct, you—the service rep—see an Authentication successful message. If the credentials are incorrect, you see an Authentication denied message. You can give them a second chance by sending the authentication component again.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_example.png)

Example When a service rep sends an authentication component in an enhanced Apple Messages for Business channel, the customer sees:

![Chat bubble labeled Please log in here](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/messaging_auth_3.png)

The service rep sees:

![Messaging window showing Please log in here and Authentication successful](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/messaging_auth_4.png)

To view all authentication attempts made in a messaging session, go to the Messaging Session Authentication Results related list on the messaging session record. Each record in this list shows the verification level, status of the authentication request (active or expired), and the time that the request expired or will expire.

By default, authentication requests that use Salesforce-supported authentication providers expire after one hour, but you can change this limit using Apex. External authentication providers have their own expiration limits.