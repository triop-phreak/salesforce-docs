---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da619d07c4d3c66ec17e29a71b51168f63603d7e0801bd96f34dd09e5bec7d6d
title: Connect Appointment Reasons to Engagement Channel Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/video_call_connect_appointment_reasons_to_engagement_channel_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.video_call_connect_appointment_reasons_to_engagement_channel_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b2f9df680d3bbbce00e1e6750d3740aa69907b51b2721cd083bca5bd04856d6
description: Create engagement channels, such as in-person, video, and phone, that service resources can add to their shifts and work types. For self-service video appointment scheduling it’s necessary to create Engagement Channel Type records in addition to adding video to the Service Appointment default appointment.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Connect Appointment Reasons to Engagement Channel Types

Create engagement channels, such as in-person, video, and phone, that service resources can add to their shifts and work types. For self-service video appointment scheduling it’s necessary to create Engagement Channel Type records in addition to adding video to the Service Appointment default appointment.

1. Create a Video Engagement Channel Type
    1. From the App Launcher, click **Engagement Channel Types**
    2. Click **New**.
    3. Enter Video for Name.
    4. Choose Video for Contact Point Type.
    5. Select **Is Active**.
    6. Choose Video as Usage Type.
    7. Choose Video as Contact Point.
    8. **Save** your work.
2. Create Appointment Reason Engagement Channel Type junction record.
    1. From the App Launcher, click **Appointment Reason Engagement Channel Type**
    2. Click **New**.
    3. Enter Video for Name.
    4. Select an Appointment Reason for which you would like to offer a Video Visit.
    5. Select Video as the Engagement Channel Type.
    6. Select the Default Work Type associated with this appointment.
    7. It’s optional, but you can select a Work Type to use for Established Patients.
    8. **Save** your work.