---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b099e1f8d79d7ab919886bed21c83cbe8dc68724d81a1d25f55f9fd06038adb3
title: Journey Builder High-Throughput Sending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_high_throughput_sending.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_high_throughput_sending.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0cfa809e3d999282eff3ef0571cf4d84b2d225ca647df0e92c9f3f3d8791bb55
description: You can enable HTS for an individual journey in Journey Settings. After you activate HTS in a journey, it can't be deactivated for that specific journey. You can also ask your admin to turn on default HTS for all new journeys in a business unit.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Journey Builder High-Throughput Sending

You can enable HTS for an individual journey in Journey Settings. After you activate HTS in a journey, it can't be deactivated for that specific journey. You can also ask your admin to turn on default HTS for all new journeys in a business unit.

If you don’t see the HTS setting in your account, contact your account representative.

Using HTS can impact some tracking and sending features in Journey Builder, including but not limited to:

 
| Feature | HTS Impact |
| --- | --- |
| Analytics Reports for Journey Builder | The Journey Builder Email Send Summary and Journey Builder Email Send Summary By Day reports don’t track emails sent with HTS, but the metrics are available in [Journey Builder Analytics](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_email_activity_tracking.htm&type=5&language=en_US) and Marketing Cloud Intelligence. |
| Email Activity Error Handling | When a subscriber errors or is suppressed from an email activity, they remain in the journey but don’t receive an email.  |
| Email Activity Send Error Troubleshooting | HTS email errors aren’t listed in Journey History. To review HTS email errors, open the journey canvas and click the relevant email activity. Click **View Details**, and go to the Not Sent tab. You can also see which subscribers weren’t sent HTS emails by using the Not Sent Extract. |
| Email Studio Tracking Folders for Journeys | These folders aren’t created when HTS is enabled, but the metrics are available in [Journey Builder Analytics](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_email_activity_tracking.htm&type=5&language=en_US) and Marketing Cloud Intelligence. |
| [Field-Level Encryption](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_email_activity_tracking.htm&type=5&language=en_US) | You can’t use HTS if field-level encryption is enabled. |
| [Message Priority](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_configure_the_send_email_activity.htm&type=5&language=en_US) | When HTS is enabled, message priority isn’t recognized. |
| Triggered Send Subscriber Error Thresholds | HTS doesn’t recognize configured subscriber error thresholds. |