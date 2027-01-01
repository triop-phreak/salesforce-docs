---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5679779da01f95938ad0b6e152a7d610f094bc6cfbcd9671f6c149d75af3c5a1
title: Set Up Messaging in the Salesforce Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_app_setup_messaging.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_setup_messaging.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b15f1635e826566b66561d8f8fcf0e8a22b015c7b14668986cb24a1fe407f5c9
description: Create your messaging channel, customize a mobile-friendly agent interface, and then let your agents do the talking.
products:
  - Mobile App Mobile App Mobile App
  - Cross Cloud Cross Cloud Cross Cloud
release: "264"
---
# Set Up Messaging in the Salesforce Mobile App

Create your messaging channel, customize a mobile-friendly agent interface, and then let your agents do the talking.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">Available in: Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View required
                editions.</a></td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/resources-global/_corporate/images/checkmark.png" alt="Checkmark icon indicating true"></span><strong>This article applies to:</strong></td>
            <td class="slds-cell-wrap" style="vertical-align:top;">Messaging for In-App, Messaging for Web, enhanced WhatsApp, enhanced Facebook
              Messenger, enhanced SMS, enhanced Apple Messages for Business, enhanced LINE, Bring Your Own
              Channel, and Bring Your Own Channel for CCaaS</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><a name="salesforce_app_setup_messaging__image_pmm_khg_5cc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="salesforce_app_setup_messaging__image_pmm_khg_5cc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/resources-global/_corporate/images/crossmark.png" alt="X"></span><strong>This article doesn’t apply to:</strong></td>
            <td class="slds-cell-wrap" style="vertical-align:top;">Standard WhatsApp, standard Facebook Messenger, and standard SMS channels</td>
          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2636e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2636e56 ">To send and receive messages in the Salesforce mobile app:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2636e56 ">Messaging User permission set license AND Message on Mobile permission</td>
          </tr>
        </tbody>
      </table>

While the end result is the ability to message customers from the Salesforce app on a smartphone or tablet, setup and configuration for this functionality is done on the Salesforce desktop site.

## Set Up Enhanced Omni

Our messaging channel types don’t require enhanced omni when used on the desktop site. You must enable enhanced omni to message from the Salesforce app.

[Enable enhanced Omni](https://help.salesforce.com/s/articleView?language=en_US&id=sf.omnichannel_enable.htm&type=5).

## Set Up Your Messaging Channel

Follow the setup guide for the type of messaging you want to offer.

The Salesforce mobile app is compatible with these messaging types.

1. [Enhanced Chat](https://help.salesforce.com/s/articleView?language=en_US&id=sf.miaw_intro_landing.htm&type=5)
2. [Enhanced Messaging for WhatsApp](https://help.salesforce.com/s/articleView?language=en_US&id=sf.messaging_set_up_whatsapp.htm&type=5)
3. [Enhanced Facebook Messenger](https://help.salesforce.com/s/articleView?id=service.livemessage_setup_facebook_messenger_channels.htm&type=5&language=en_US)
4. [Apple Messaging for Business](https://help.salesforce.com/s/articleView?id=service.messaging_create_apple_channel.htm&type=5&language=en_US)
5. [Enhanced SMS Messaging](https://help.salesforce.com/s/articleView?language=en_US&id=sf.livemessage_setup_sms_channels.htm&type=5)

## Optimize Your Agent Console for the Salesforce app

Customize how the agent console appears.

1. On the desktop site, open the agent console.
2. Click the **Setup** icon, and then select **Edit Page**.
3. Click the **Pages** dropdown menu, and then select **\+ New Page**.
4. Select **Record Page**, and then click **Next**.
5. Give your layout a Label, and then select **Messaging Session** as the Object.
6. Select a page template, and click **Done**.
7. In the layout field, select **Phone** if your team primarily messages from their smartphones. Select one of the **Tablet** options if your team primarily messages from their tablets. .
    
    ![Layout field dropdown expanded to show options including Phone.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/salesforce_app/images/messaging_mobile.png)
8. Add the Enhanced Conversation component to the mobile layout.
    
    While you can add more Lightning components, doing so can affect app performance. For optimal performance, add only the Enhanced Conversation component.
9. Save your changes.
10. Click **Activation…**.
11. Click **Assign as Org Default**.
12. In the Assign Form Factor window, select **Phone**, and then click **Next**.
13. Save your changes.

## Prepare Your Users to Message in the Salesforce App

The Messaging User permission set license is required to message with the Salesforce app.

1. If the setup steps for your respective messaging type don’t include assigning the Messaging User permission set license, [assign it to your agents](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_assign.htm&type=5&language=en_US).
2. [Assign the Message on Mobile permission to your agents](https://help.salesforce.com/s/articleView?id=platform.admin_userperms.htm&type=5&language=en_US).