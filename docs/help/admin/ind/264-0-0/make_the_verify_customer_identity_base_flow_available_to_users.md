---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: accb13f5618323afb9bf042dfa7ed0c95a7e807dd658519435ff902f65cfefb8
title: Make the Verify Customer Identity Base V2 Flow Available to Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/make_the_verify_customer_identity_base_flow_available_to_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.make_the_verify_customer_identity_base_flow_available_to_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a73929356f8d0b52fcfe05e1cebc5839314ef4a93c40e31c568c9ccd5e44df8
description: To enable users to use the Verify Customer Identity Base V2 flow, create an Engagement Interaction, Messaging Session, or Voice Call Lightning record page, and then add the flow to that page. Or, add the flow to the utility bar of your Lightning app.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Make the Verify Customer Identity Base V2 Flow Available to Users

To enable users to use the Verify Customer Identity Base V2 flow, create an Engagement Interaction, Messaging Session, or Voice Call Lightning record page, and then add the flow to that page. Or, add the flow to the utility bar of your Lightning app.

A customer or a customer representative and a CSR or CCA can interact via Salesforce Call Center or Omni-Channel. If your company uses Salesforce Call Center (Open CTI) as the solution to bring your customers and users together, then Engagement Interaction is the point of entry into the identity verification process. Engagement Interaction also remains the entry point for engagements initiated in person (physically). If your company uses Service Cloud Omni-Channel for voice calls, in-app messaging, web messaging, SMS, Facebook Messenger, or WhatsApp chat, then Voice Call or Messaging Session is the point of entry. To use Open CTI or Omni-Channel with the engagement objects, you must already have Open CTI or Omni-Channel set up in your org.

#### See Also

- [Omni-Channel](https://help.salesforce.com/s/articleView?id=service.omnichannel_intro.htm&type=5&language=en_US)
- [Salesforce Voice](https://help.salesforce.com/s/articleView?id=service.voice_about.htm&type=5&language=en_US)
- [Prepare for Messaging for WhatsApp, Facebook Messenger, and SMS](https://help.salesforce.com/s/articleView?id=service.messaging_prepare.htm&type=5&language=en_US)
- [Create a WhatsApp Channel in Service Cloud](https://help.salesforce.com/s/articleView?id=service.messaging_set_up_whatsapp.htm&type=5&language=en_US)
- [Set Up Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.miaw_setup_stages.htm&type=5&language=en_US)
- [_Open CTI Developer Guide_: Get Started with Open CTI](https://developer.salesforce.com/docs/atlas.en-us.api_cti.meta/api_cti/sforce_api_cti_intro.htm)

## Add the Flow to a Page

1. From Setup, in the Quick Find box, enter Lightning App Builder, and then select **Lightning App Builder**.
2. Click **New**.
3. In Create a New Lightning Page, select **Record Page**, and click **Next**.
4. Enter a label and select an object. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <tbody><tr class="">
              <th style="vertical-align:top;" headers="d5708e118-option" id="d5708e122">Engagement Interaction</th>

              <td style="vertical-align:top;" headers="d5708e118-desc d5708e122">Select if adding the flow to a Lightning record page.</td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d5708e118-option" id="d5708e131">Messaging Session</th>

              <td style="vertical-align:top;" headers="d5708e118-desc d5708e131">Select if adding the flow to a Messaging Session Lightning record page. <p>To pin
                  messages and conversations to the right side of the record page, select the
                  <strong class="uicontrol">Pinned Right Sidebar (3 regions)</strong> template.
                </p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d5708e118-option" id="d5708e145">Voice Call</th>

              <td style="vertical-align:top;" headers="d5708e118-desc d5708e145">Select if adding the flow to a Voice Call Lightning record page. </td>

            </tr>
          </tbody></table>
5. Save your changes.
6. Select a page template, and then click **Finish**.
    
    For Lightning record pages, you see a message that the selected object has no records. Don’t worry! An engagement interaction, messaging session, or voice call record is autocreated when a CSR or CCA accepts an Open CTI call, incoming message, or voice call. If an engagement is physically initiated, the CSR or CCA manually creates an engagement interaction record.
7. Close the window.
8. Add the Flow component to the page.
    1. Select the flow that you created in the Flow field.
    2. In the properties panel, select **Pass record ID into this variable**.
9. To show the related engagement attendee record details, drag the **Related List - Single** component onto the page, and then enter Engagement Attendees in the Related List field in the properties panel.
10. To add the related engagement topic record details to the engagement interaction record page, drag the **Related List - Single** component onto the page, and then enter Engagement Topics in the Related List field.
11. Optional: If adding the flow to the Messaging Session Lightning Record page:
    
    - To show page-level actions and key messaging session record fields, add the Highlights Panel component to the page.
    - Add the Conversation component, if you’re using WhatsApp, or the Enhanced Conversation component, if you’re using in-app messaging or web chat, so that users can chat with customers or their representatives.
    - Make other changes as necessary.
12. Optional: If adding the flow to the Voice Call Lightning record page:
    1. To show page-level actions and key voice call record fields, add the Highlights Panel component to the page.
    2. To enable users to mute, put on hold, or end a voice call, add the Phone component.
        
        The Phone component appears on the record page only when a CSR or CCA is on a voice call.
    3. To enable users to play back and analyze a recorded call, add the Call Recording Player component.
    4. Make other changes as necessary.
13. Save and activate your changes.

## Add the Flow to the Utility Bar

1. From Setup, in the Quick Find box, enter App Manager, and select **App Manager**.
2. Edit the app that you want to add the flow component to.
3. In the Lightning App Builder, select **Utility Items (Desktop Only)**.
4. Click **Add Utility Item**, and then select **Flow**.
5. Enter a label for the flow, select the flow that you created in the Flow field, and then save your changes.