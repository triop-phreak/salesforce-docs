---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb029265cca814d9d11a9e6755ea21e49ba28285f0a1fb393f3c4c15c2b0cc13
title: Geofence Messaging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mp_geofence_messaging.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mp_geofence_messaging.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0c35575ea53f9c7521a67af4a6a795d17c035623d3c299128a58a11efbacbb3
description: Contacts can receive a message when their mobile device enters or exits the geofence. A geofence location is a circular boundary that surrounds a geographical point. Contacts can receive a message when their mobile device enters or exits the geofence. In MobilePush, specify the geofence location by address or by dragging a pin onto the map. Also specify the size of the geofence, which is the radius of the circular boundary.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Geofence Messaging

Contacts can receive a message when their mobile device enters or exits the geofence. A geofence location is a circular boundary that surrounds a geographical point. Contacts can receive a message when their mobile device enters or exits the geofence. In MobilePush, specify the geofence location by address or by dragging a pin onto the map. Also specify the size of the geofence, which is the radius of the circular boundary.

You can use geofence messaging to message users arriving at an event or traveling to a new city.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)

Note Use geofence locations with Location Entry and Location Exit message templates.

- **[Create a Geofence Location](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_create_a_geofence_location.htm&release=264.0.0&type=5)**  
    Create a geofence location in MobilePush.
- **[Delete a Geofence Location](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_delete_a_geofence_location.htm&release=264.0.0&type=5)**  
    Delete a geofence location in MobilePush. You can only delete a geofence location that is associated with an inactive message or with no messages. If the geofence location is associated with an active or scheduled message, make the message inactive before deleting the geofence location. If the geofence location is associated with a draft message, associate the message with a different location or remove the association before deleting the geofence location.
- **[Create a Location Entry Message](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_create_a_location_entry_message.htm&release=264.0.0&type=5)**  
    Use the Location Entry Message template to send a push message to mobile devices that enter a specific geographic location. MobilePush limits outbound messages to 2048 bytes, including sounds and features.
- **[Create a Location Exit Message](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_create_a_location_exit_message.htm&release=264.0.0&type=5)**  
    Use the Location Exit Message template to send a push message to mobile devices that leave a specific geographic location. Outbound messages that you send using MobilePush are limited to 2,048 bytes, including sounds and features.