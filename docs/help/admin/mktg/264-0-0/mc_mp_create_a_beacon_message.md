---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd68d813240d095fe984170c8866ace6361bc1775e43db704c06bac74a82f50c
title: Create a Beacon Message
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mp_create_a_beacon_message.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mp_create_a_beacon_message.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c53828cecf04c59f247feeb64d7f4e0c685b7b4544879eb7291a197810591ade
description: Complete these steps to create a message in MobilePush that users receive when they come near your beacon. Save your message at any point and return to it later. To use custom sounds, OpenDirect, or Custom Keys, enable them for your app before you create a message.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create a Beacon Message

Complete these steps to create a message in MobilePush that users receive when they come near your beacon. Save your message at any point and return to it later. To use custom sounds, OpenDirect, or Custom Keys, enable them for your app before you create a message.

#### See Also

- [Create a Beacon Location](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_create_a_beacon_location.htm&release=264.0.0&type=5 "Create beacon locations in Marketing Cloud Engagement to specify the physical location of your beacons.")
- [MobilePush App Administration](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_manage_your_app.htm&release=264.0.0&type=5 "Salesforce admins can manage MobilePush in Setup. Here, access the send blockout period, stored headers and footers, subscription information, custom sound optional settings, OpenDirect, custom keys, interactive notifications, and other account-level settings.")
- [Control App Badging](https://developer.salesforce.com/docs/marketing/mobilepush/guide/control-app-badging.html)
- [AMPscript for Marketing Cloud Engagement](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/overview)

## Select Template

1. Under **Overview**, click **Create Message**.
2. Select **Beacon**.

## Define Content

1. Enter the name of your message.
2. Select the **App** that displays the message.
3. Select the push method.
4. Type and save your message.
5. If you selected Alert + CloudPage as the push method, select the page to use.
6. Select whether to play a sound when a push message arrives. If you enabled custom sounds for your app, you can select a custom sound.
7. Select whether to update the iOS Badge. Select **Yes** to update the number of unread messages the iOS icon displays for this app when you conduct the send.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)
    
    Note Enable your mobile app to use badge count correctly and use the correct API calls to increment and reset your badge count.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)
    
    Note Changing this switch to **No** doesn’t reset the badge count for users of your app.
8. If you enabled OpenDirect for your app, type the URL that the screen displays when the user selects a message. Type the full URL, including applicable subdomains and https://.
9. If you enabled **Custom Keys** for your app, enter the key values. To insert unique keys based on Contact attributes or campaigns, include an AMPscript value.
10. Add a campaign association, if desired.
11. Click **Next**.

## Select Locations

1. Select the location of the beacon you want to add the message to. If the beacon location doesn’t exist, you can create a beacon location.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)
    
    Note You can select multiple beacons for a single message. If you select multiple beacons, we recommend a 65-meter buffer zone between selected beacons to avoid sending multiple messages to a single mobile device. While multiple beacons can have different GUIDs, the app can only track and send messages from one GUID at a time.
2. Click **Next**.

## Review and Send

1. Set the message activation date and time.
2. Click **Limit the total number of messages for mobile device to** and enter the total number of times a mobile device can receive this message during the active period.
3. To restrict the number of times a mobile device can receive this message in a specified time period, click **Limit the frequency of messages for mobile devices to one message every…** Enter a number and select the unit of time. Use this option when a mobile device enters the beacon’s range more than one time per day.
4. Click **Activate**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)
    
    Note It can take up to 2 minutes to activate or schedule the message.