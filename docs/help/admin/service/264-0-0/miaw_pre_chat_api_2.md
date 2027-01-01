---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47bb87309749e545f049ef4569ce6c8d4fbaf1f034531fd99225bf0a8c67c8c7
title: Use Pre-Chat API to Pass Customer Information to the Service Rep in an External Website
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/miaw_pre_chat_api_2.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.miaw_pre_chat_api_2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f0c14d4604e0df2c4deefa2de97adea9725e8ccb1f7f66716dfae9e179590aa
description: To provide service reps with customer information that helps move an interaction forward, send end-user data to the service console via the pre-chat API.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Use Pre-Chat API to Pass Customer Information to the Service Rep in an External Website

To provide service reps with customer information that helps move an interaction forward, send end-user data to the service console via the pre-chat API.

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
              <a name="miaw_pre_chat_api_2__d1109e991"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="miaw_pre_chat_api_2__d1109e991" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
              <strong>This article applies to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced Web Chat channels</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
              <strong>This article doesn’t apply to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced WhatsApp, Enhanced Facebook Messenger, Enhanced
              SMS, Enhanced Apple Messages for Business, Enhanced LINE, and Bring Your Own
              Channel</td>

          </tr>
        </tbody>
      </table>

This recipe combines common use cases as examples of data that you can send to service reps using the pre-chat API. First, pass the end user’s login ID to the service rep so that verification is done. Then, to prevent loss on large orders, we pass the customer’s shopping cart value to the rep. To accomplish these goals, create custom hidden pre-chat fields that route the data to Salesforce custom fields via a flow. Then edit the code snippet, telling it to auto-populate the hidden pre-chat fields.

Before building this recipe, consider these caveats.

- You can reference fields from the Messaging Session object or the Messaging User object (because it's linked to Messaging Session) in an auto-response formula template for Start Conversation, End Conversation, and Inactive Conversation. You can’t reference fields from the Messaging Session or Messaging User objects in Conversation
- Salesforce custom object fields are different from pre-chat custom fields. This recipe references both types of fields. [Learn more about the relationship and differences between these two types of fields](https://trailhead.salesforce.com/content/learn/modules/messaging-optimization-for-in-app-and-web/collect-information-to-help-end-users).

1. [Create custom fields on Salesforce objects](https://help.salesforce.com/s/articleView?language=en_US&id=sf.customize_customfields.htm&type=5). In this example, create a Customer ID field and a Shopping Cart Value field on the messaging session or messaging user objects.
2. If your Service Console doesn’t show the object where you stored the fields, [edit the layout](https://help.salesforce.com/s/articleView?language=en_US&id=sf.console_lex_create_custom.htm&type=5) to give service reps easy access. In this example, we edit the Service Console to give easy access to the Messaging Session and Messaging User objects.
3. To capture the data that gets sent to the Salesforce custom fields from step 1, [create hidden pre-chat fields](https://help.salesforce.com/s/articleView?id=service.miaw_custom_prechat_3.htm&language=en_US). In this example, create custom parameters called Customer ID and Shopping Cart Value in Messaging Settings for the channel, and then select them as hidden pre-chat fields in Embedded Services Pre-Chat Form settings.
4. [Map your custom pre-chat fields to your Salesforce custom fields, and then populate the Salesforce fields using a flow](https://help.salesforce.com/s/articleView?id=service.miaw_map_messaging_2.htm&type=5&language=en_US). In this example, we map the pre-chat field called Customer ID to the Salesforce field called Customer ID. Then we map the pre-chat field called Shopping Cart Value to the Salesforce field called Shopping Cart Value. With the flexibility of flows, you can combine or slice data or populate any other objects, such as Case or Contact, as needed.
5. [Update your embedded messaging code snippet, instructing it to auto-populate the pre-chat fields that you created in step 2](https://developer.salesforce.com/docs/service/messaging-web/guide/populate-prechat-fields.html). The code in this example uses the Pre-Chat API to send Customer ID and Shopping Cart Value to your pre-chat fields automatically. Before adding to your code snippet, consider these caveats.
    
    1. The first section of the code contains an example of the standard code snippet for your Embedded Service deployment. Yours looks slightly different due to your unique deployment ID and name.
    2. To complete the recipe, add the code that starts with the comment line `Passing Web Context to Prechat - BEGIN`.
    3. The first section assigns static values to these variables, but you can change them to reflect how you get these values. The next section populates the visible pre-chat fields. The final section populates hidden pre-chat fields.
    4. We use different code settings in assigning the values. For example, the first and last names are locked and not editable by users.
    
    ```
    <script type='text/javascript'>
        function initEmbeddedMessaging() {
            try {
                embeddedservice_bootstrap.settings.language = 'en_US'; // For example, enter 'en' or 'en-US'
    
                embeddedservice_bootstrap.init(
                    '00DDn00000DuiyZ',
                    'Cookbook_MIAW_Deployment',
                    'https://csg-gr-cdo-summer23.my.site.com/ESWCookbookMIAWDeployme1710815189835',
                    {
                        scrt2URL: 'https://csg-gr-cdo-summer23.my.salesforce-scrt.com'
                    }
                );
            } catch (err) {
                console.error('Error loading Embedded Messaging: ', err);
            }
        };
        
        //Passing Web Context to Prechat - BEGIN
        var sFirstName = "John";
        var sLastName = "Doe";
        var sSubject = "Test Subject";
        var sCustomerID = "12345678";
        var sShoppingCartValue = "1000";
            
        window.addEventListener("onEmbeddedMessagingReady", e => {
            //log event
            console.log("onEmbeddedMessagingReady event triggered");
            
            //set visible prechat field
            embeddedservice_bootstrap.prechatAPI.setVisiblePrechatFields({
                // List the pre-chat field names with the value and whether
                // it's editable in the pre-chat form.
                "_firstName": {
                  "value": sFirstName,
                  "isEditableByEndUser": false
                },
                "_lastName": {
                  "value": sLastName,
                  "isEditableByEndUser": false
                },
                "_subject": {
                  "value": "test subject",
                  "isEditableByEndUser": true
                }
            });
          
            //Set invisible prechat field
            embeddedservice_bootstrap.prechatAPI.setHiddenPrechatFields({
                "Shopping_Cart_Value" : sShoppingCartValue,
                "Customer_ID" : sCustomerID
            });
        });
        //Passing Web Context to Prechat - END
        
    </script>
    ```