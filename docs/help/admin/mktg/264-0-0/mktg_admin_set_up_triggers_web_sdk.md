---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4d2b09901a89722cb5905acb1c154f09c4d34a6d51e3dd02e0068c336dd9f9e
title: Set Up a Marketing Trigger on a Website with Salesforce Interactions SDK
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_admin_set_up_triggers_web_sdk.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_set_up_triggers_web_sdk.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9803f3de7d9cd23eb82b792f6a55f4ff8c8657e6a6f74cd4d3d27b94f6cb7688
description: Send an abandoned cart email to eligible shoppers who opted in to marketing. Connect your custom commerce website to Data 360, capture shopper activity with the Salesforce Interactions SDK, create the abandoned cart trigger, and build a flow that sends the email.
products:
  - Marketing
release: "264"
---
# Set Up a Marketing Trigger on a Website with Salesforce Interactions SDK

Send an abandoned cart email to eligible shoppers who opted in to marketing. Connect your custom commerce website to Data 360, capture shopper activity with the Salesforce Interactions SDK, create the abandoned cart trigger, and build a flow that sends the email.

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

Before you begin:

- Configure Data 360 and Marketing Cloud Next.
- Deploy the required data kits.
- Assign the **Marketing Triggers Admin** permission set.
- Confirm that the website supports registration, logging in, product browsing, cart updates, checkout, and marketing-consent capture.
- Make sure that your store’s website is available at a public URL.

This example configures the **Abandoned Shopping Cart** marketing trigger. When a shopper adds a product to a cart but doesn’t complete a purchase during the configured inactivity period, the trigger starts a flow that sends a personalized email.

Your website sends shopper activity to Data 360 through a website connection. When you create the connection, Data 360 generates a JavaScript beacon to add to your site. You also upload a JSON event schema to the connection. The schema defines the profile and engagement events that your website sends, such as cart activity. The Salesforce Interactions SDK uses the beacon to send those events to Data 360. You map the events to data model objects (DMOs), and the trigger uses the DMO data to identify shoppers who abandoned a cart. Configuration requirements, such as data mapping, can vary by implementation.

- [Connect Your Website and Map Shopper Data](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_set_up_triggers_web_sdk.htm&release=264.0.0&type=5 "Send shopper activity from your custom website to Data 360, and map it to the DMOs that the Abandoned Shopping Cart trigger uses to find abandoned carts.")
- [Set Up an Abandoned Cart Trigger](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_set_up_triggers_web_sdk.htm&release=264.0.0&type=5 "Configure an abandoned shopping cart trigger to re-engage shoppers who add items to a cart, but leave before completing their purchase.")
- [Create the Abandoned Cart Email](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_set_up_triggers_web_sdk.htm&release=264.0.0&type=5 "Create the email that your flow sends. To show each shopper’s abandoned product, add a content variable for the product image URL.")
- [Build the Flow That Sends the Abandoned Cart Email](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_set_up_triggers_web_sdk.htm&release=264.0.0&type=5 "Build an automation event-triggered flow that sends your email when the trigger creates an Abandoned Shopping Cart event. The event doesn’t include the product image URL, so the flow retrieves it from the MC_AbandonedShoppingCartSSPC DMO.")
- [Optional: Create a Flow to Record Email Marketing Consent](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_set_up_triggers_web_sdk.htm&release=264.0.0&type=5 "Complete this task if your website captures email marketing consent from shoppers and you mapped the Communication Subscription Consent DMO. When a shopper opts in to email on the website, the SDK writes a Communication Subscription Consent record. This flow then creates the related consent record that email delivery requires.")
- [Test the Abandoned Cart Experience](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_set_up_triggers_web_sdk.htm&release=264.0.0&type=5 "Test the end-to-end experience with a test shopper to confirm that data flows into Data 360 and that an opted-in shopper receives the abandoned cart email.")

An eligible shopper who leaves products in a cart receives an abandoned cart email.

## Connect Your Website and Map Shopper Data

Send shopper activity from your custom website to Data 360, and map it to the DMOs that the Abandoned Shopping Cart trigger uses to find abandoned carts.

The event schema and the SDK work together. The schema defines which events your website sends, and the SDK sends them from your pages. Data 360 receives the events in data streams, which you map to DMOs so that your store and shopper data flows into the correct places.

1. [Connect your web and mobile apps to Data Cloud to collect customer engagement data.](https://help.salesforce.com/s/articleView?id=data.c360_a_web_mobile_app_connector.htm&type=5&language=en_US) .
    1. In Data Cloud Setup, go to **Websites & Mobile Apps** and click **New Connection**. Select **A Custom Website**, enter a connection name and the website base URL, and save.
        
        See [Connect a Website or Mobile App to Data 360](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-mobile-web-connection.html).
    2. In the **Schema** section, upload the JSON event schema that defines the profile and engagement events that your website sends. You map these events to data model objects (DMOs) when you configure the data stream.
        
        See the sample [schema JSON file](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/web-sdk-schema.json).
    3. From the connection’s Integration Guide section, copy the JavaScript beacon and add it to the `<head>` section of every page on your website.
    4. Initialize the Salesforce Interactions SDK with tracking consent, then configure it to send the events in your schema.
        
        See [Capture Web Interactions](https://developer.salesforce.com/docs/data/salesforce-interactions-sdk/guide/c360a-api-salesforce-interactions-web-sdk.html) and [Initialization](https://developer.salesforce.com/docs/data/salesforce-interactions-sdk/guide/c360a-api-initialization.html).
2. Create and deploy data streams to bring in your website data into Data 360.
    
    1. From the App Launcher, find and select **Data Streams**, and create a new data stream from the **Website** source.
    2. Select the website that you connected and all of its events.
    3. Select the data space, and review the **Profile** and **Engagement** tabs.
    4. Deploy the data streams.
    
    See [Create a Web or Mobile App Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-mobile-web-datastream.html). Data 360 creates four profile data streams and one behavioral-events data stream.
3. Map each data stream to its DMOs so that the trigger can use your store and shopper data.
    
    1. From the App Launcher, find and select **Data Streams**.
    2. Click **Start**, select the DMO, and click **Add**.
    3. Map the fields, and remove any pre-mapped fields that the trigger doesn’t use.
    4. Save the mapping, and repeat for each data stream.
    
    The four profile data streams each map to one DMO. The Behavioral Events data stream maps to several DMOs.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:33.33333333333333%">
                <col style="width:66.66666666666666%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25780e349">Data Stream</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25780e352">DMO</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Data Stream" class="slds-cell-wrap" style="vertical-align:top;" headers="d25780e349 "><code>contactPointEmail</code> (Profile)</td>

                  <td data-label="DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d25780e352 ">Contact Point Email</td>

                </tr>
                <tr class="">
                  <td data-label="Data Stream" class="slds-cell-wrap" style="vertical-align:top;" headers="d25780e349 "><code>contactPointPhone</code> (Profile)</td>

                  <td data-label="DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d25780e352 ">Contact Point Phone</td>

                </tr>
                <tr class="">
                  <td data-label="Data Stream" class="slds-cell-wrap" style="vertical-align:top;" headers="d25780e349 "><code>identity</code> (Profile)</td>

                  <td data-label="DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d25780e352 ">Individual</td>

                </tr>
                <tr class="">
                  <td data-label="Data Stream" class="slds-cell-wrap" style="vertical-align:top;" headers="d25780e349 "><code>partyIdentification</code>
                    (Profile)</td>

                  <td data-label="DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d25780e352 ">Party Identification</td>

                </tr>
                <tr class="">
                  <td data-label="Data Stream" class="slds-cell-wrap" style="vertical-align:top;" headers="d25780e349 ">Behavioral Events</td>

                  <td data-label="DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d25780e352 ">
                    <ul>
                      <li>Product Browse Engagement</li>

                      <li>Product Order Engagement</li>

                      <li>Shopping Cart Engagement</li>

                      <li>Shopping Cart Product Engagement</li>

                      <li>Website Engagement</li>

                      <li>Communication Subscription Consent
                        (optional)<div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                          <div class="slds-media slds-media_responsive">
                            <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png" alt="Note"></span></div>
                            <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Map the Communication Subscription
                              Consent DMO only if you use consent data in
                              Marketing Cloud Next. It’s not required for the
                              marketing trigger.</div>
                          </div>
                        </div>
                      </li>

                    </ul>
                  </td>

                </tr>
              </tbody>
            </table>
    
    **Contact Point Email DMO**
    
    ![Mapping the fields of contactPointEmail profile data stream to the Contact Point Email DMO](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_admin_trigger_map_contact_point_email.png)
    
    **Contact Point Phone DMO**
    
    ![Mapping the fields of contactPointPhone profile data stream to the Contact Point Phone DMO](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_admin_trigger_map_contact_point_phone.png)
    
    **Individual DMO**
    
    ![Mapping the fields of identity profile data stream to the Individual DMO](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_admin_trigger_map_individual.png)
    
    **Party Identification DMO**
    
    ![Mapping the fields of partyIdentification profile data stream to the Party Identification DMO](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_admin_trigger_map_party_identification.png)
    
    **Behavioral Events**
    
    ![Mapping the fields of Behavioral Events data stream to the Product Browse Engagement, Product Order Engagement, Shopping Cart Engagement, Shopping Cart Product Engagement, Website Engagement, and Communication Subscription Consent DMOs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_admin_trigger_map_behavioral_events.png)
    
    See [Map Data Model Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_map_custom_data_model_objects.htm&type=5&language=en_US) and [DMO Mappings for Abandoned Shopping Cart Trigger](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_dmo_mappings_abandoned_cart_trigger.htm&type=5&language=en_US).

## Set Up an Abandoned Cart Trigger

Configure an abandoned shopping cart trigger to re-engage shoppers who add items to a cart, but leave before completing their purchase.

See [Configure the Abandoned Shopping Cart Trigger](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_set_up_abandoned_shopping_cart_trigger.htm&type=5&language=en_US).

## Create the Abandoned Cart Email

Create the email that your flow sends. To show each shopper’s abandoned product, add a content variable for the product image URL.

1. [Create an email](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_email_create.htm&type=5&language=en_US) from a template or components.
2. In the editor, on the **Data Sources** tab, add **Abandoned Shopping Cart**.
3. Insert merge fields from **Event Data Provider** | **Primary Objects**, such as **First Name**.
4. Add the product image by using a content variable, because the Abandoned Shopping Cart data source doesn’t include the product image URL as a field.
    
    1. On the **Data Sources** tab, click **Add Content Variables**, and enter a name and select the variable type.
    2. Select the email image, click **Add Merge Field**, and select the content variable as the image source.
    
    ![Sample abandoned cart email](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_admin_trigger_abandoned_cart_email.png)
5. Enter a subject line, set **Message Purpose** to **Promotional**, name the content, save it, and publish it.

## Build the Automation Flow for the Abandoned Cart Event

Build an automation event-triggered flow that sends your email when the trigger creates an Abandoned Shopping Cart event. The event doesn’t include the product image URL, so the flow retrieves it from the MC\_AbandonedShoppingCartSSPC DMO.

1. Go to **Flows**, click **New**, and select **Automation Event-Triggered Flow**.
2. Select the data space and click **Next**.
3. In Flow Builder, select the event and select the **Abandoned Shopping Cart** event from the Event Library.
4. To get the product image URL, add a **Get Records** element and name it Get Abandoned Products, and select the MC\_AbandonedShoppingCartSSPC DMO in the data space you’re working in.
5. Set the element conditions so that the DMO Individual ID equals the event Individual ID and the SSC cart ID equals the event cart ID.
    
    ![Get Records element conditions: Individual ID equals Event > Individual ID and SSC CartID equals Event > SSC CartID](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_admin_trigger_get_records_conditions.png)
6. In Flow Builder, add a **Send Email Message** action and select your published abandoned-cart email.
    
    See [Send Email Message Flow Element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_send_email_message.htm&type=5&language=en_US).
7. Under **Personalize Message**, select MC\_AbandonedShoppingCartSSPC, and map the **Product Image URL** to the email content variable.
    
    ![Product image URL in email content](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_admin_trigger_product_image_url.png)
8. Under **Select Communication Subscription**, select **Marketing**.
9. Save the flow, select the data space, and activate the flow.
    
    ![Automation event-triggered flow with the Abandoned Shopping Cart event, a Get Abandoned Products element, and a Send Email element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_admin_trigger_abandoned_cart_flow.png)
    
    When the trigger creates an event for an eligible shopper, the flow sends the personalized email.

## Optional: Create a Flow to Record Email Marketing Consent

Complete this task if your website captures email marketing consent from shoppers and you mapped the Communication Subscription Consent DMO. When a shopper opts in to email on the website, the SDK writes a Communication Subscription Consent record. This flow then creates the related consent record that email delivery requires.

1. Go to **Flows**, click **New**, and select **Data Cloud-Triggered Flow**.
2. Select the **Communication Subscription Consent** DMO as the triggering object.
3. Set an entry condition that identifies website marketing-consent records.
4. Add a decision element that identifies email consent.
5. On the email-consent path, add a **Create Consent** element that creates the related consent record required for email delivery, and add the contact point, channel, and communication subscription.
6. Save and activate the flow.
    
    ![Consent email flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_admin_trigger_consent_flow.png)
    
    When a shopper opts in to email on the website, the SDK writes a Communication Subscription Consent record and the flow creates the related email-delivery consent record.

## Test the Abandoned Cart Experience

Test the end-to-end experience with a test shopper to confirm that data flows into Data 360 and that an opted-in shopper receives the abandoned cart email.

 
| Website Activity | Verification in Salesforce |
| --- | --- |
| Open the website home page and register as a new user. Registration sends Individual, Contact Point Email, Contact Point Phone, Party Identification, Communication Subscription Consent, and Website Engagement events. | In Data Cloud, open **Data Explorer**. Confirm records in the Individual, Contact Point Email, Contact Point Phone, Party Identification, and Communication Subscription Consent DMOs. Confirm that the consent flow creates the additional consent record required for email delivery. |
| Open a product detail page. | Confirm new records in the Product Browse Engagement and Website Engagement DMOs. |
| Add a product to the cart with a single quantity. | Confirm records in the Shopping Cart Engagement and Shopping Cart Product Engagement DMOs. |
| Leave the product in the cart without completing the checkout. Wait for the configured inactivity period and the next trigger job. | On the Data Transforms tab, confirm that Abandoned Shopping Cart and Abandoned Shopping Cart SSC completed successfully. Confirm that Abandoned Shopping Cart writes to MC\_AbandonedShoppingCart\_Output\_\_dlm, and Abandoned Shopping Cart SSC writes to MC\_AbandonedShoppingCartSSC\_\_dlm and MC\_AbandonedShoppingCartSSPC\_\_dlm. From the Data Explorer, confirm that these output DMOs contain rows for the test shopper and cart. |
| Wait for the abandoned-cart event to be processed. | Open Data Actions and confirm that the abandoned-cart event was processed. Confirm that the automation event-triggered flow was completed and that the eligible, opted-in test shopper received the abandoned-cart email. |

The Abandoned Shopping Cart trigger identifies eligible shoppers on the custom website and sends the configured abandoned-cart email to shoppers with valid marketing consent.