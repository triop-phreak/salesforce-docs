---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bb777c420a4050008fc066b78fe3d5c671ff9c5ab7d5615f317b8099b6b30a8
title: Create a Location Exit Message
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mp_create_a_location_exit_message.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mp_create_a_location_exit_message.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99a9f997095c23dd9c01195fbc66f22bd881998e6ade550bf5ce382ce5242623
description: Use the Location Exit Message template to send a push message to mobile devices that leave a specific geographic location. Outbound messages that you send using MobilePush are limited to 2,048 bytes, including sounds and features.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create a Location Exit Message

Use the Location Exit Message template to send a push message to mobile devices that leave a specific geographic location. Outbound messages that you send using MobilePush are limited to 2,048 bytes, including sounds and features.

1. Enter a name for the message.
2. Select the app to associate with the message.
3. Select the type of message to send.
4. Enter the message. If you insert personalization strings or AMPscript, the number of bytes used isn’t available.
5. Save the message.
6. Make the remaining selections.
    - If you enabled Custom Sound for your app, select which sound to play when a push message arrives.
    - Select whether to update the number of unread messages displayed on the iOS icon for this app when you send the message. Enable your mobile app to use badge count correctly and use the correct API calls to increment and reset your badge count. Changing this switch to **No** doesn’t reset the badge count for users of your app.
    - If you enabled OpenDirect for your app, enter the URL address for the screen to display when the user selects a message in the OpenDirect field. Specify a full URL address with subdomains, including http:// or https://.
    - If you enabled Custom Keys for your app, enter the key values. You can include an AMPscript value in Custom Key text fields to insert unique keys based on Contact attributes or campaigns.
7. Select or create the location.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_tip.png)
    
    Tip You can select multiple locations. To avoid sending too many messages to a mobile device, leave a 65-meter buffer zone between selected locations.
8. Schedule or send the message.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)
    
    Note To change a location entry message within an hour of the scheduled send time, deactivate the message, make your changes, and then reactivate the message.