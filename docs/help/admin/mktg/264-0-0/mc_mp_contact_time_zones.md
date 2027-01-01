---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38688c4fa2d168966cd784443de4a31517aefbda00ba54c533bc9b33a0e4b95d
title: Contact Time Zones
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mp_contact_time_zones.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mp_contact_time_zones.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d71427861193ea4f165b0a1f1e3550aca77a91fb6c4ddd7c721a5d799044a56d
description: In MobilePush, you can include a setting in your messages to override the time zone used in your account and honor the time zone specified by the contact instead. Find this setting under Advanced Options when you create a message.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Contact Time Zones

In MobilePush, you can include a setting in your messages to override the time zone used in your account and honor the time zone specified by the contact instead. Find this setting under Advanced Options when you create a message.

If you enable this setting, the message begins the send process at the scheduled time based on the contact time zone. For example, if you create and start a send at 10:30 UTC-6, and you honor the time zone value of the contact, a contact with a UTC-8 time zone receives the message at around 10:30 UTC-8. The actual receipt time varies slightly depending on list refreshes, network availability, and other factors.

MobilePush sends a message immediately to any time zones that have already occurred since you created the message. In this example, you created the message and told it to start sending at 10:30 UTC-6. Any contacts with a time zone that has already passed, such as UTC-4, are sent to immediately.

If you create a message to send in the future, MobilePush starts sending the message to users at the appropriate time in their time zones, and no immediate sends occur. For example, if you schedule a message to be sent next October 16 at 9:30 UTC-6 and select to honor the contact’s time zone, the message is sent to time zones earlier than UTC-6, such as UTC+4.

Each contact and mobile device record includes a time zone setting. The mobile device operating system controls this time zone setting and automatically sends a value to Marketing Cloud Engagement. For example, iOS devices that use a Set Automatically switch in the Date & Time settings use the device location to set the time zone.

When a mobile device updates to a different time zone and the app comes to the foreground of the mobile device, a registration update sends the new value to the contact record. If the app never comes to the foreground of the mobile device, the app never sends a registration update to the contact record, and the time zone value remains unchanged.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_example.png)

Example Northern Trail Outfitters schedules a message send for 2:00 PM UTC-5 and selects the Use time zone specified by the Contact option. A subscriber whose contact record specifies the UTC-5 time zone travels from New York (UTC-5) to Chicago (UTC-6) for the weekend. The contact never brings the app into the foreground while in Chicago. In this scenario, the mobile device doesn’t update the contact record time zone value from UTC-5 to UTC-6. This mobile device then receives the message shortly after 1:00 PM UTC-6 (2:00 PM UTC-5). If the app comes into the foreground and the phone updated its time zone to UTC-6 while the contact was in Chicago, the mobile device receives the scheduled message around 2:00 PM UTC-6.