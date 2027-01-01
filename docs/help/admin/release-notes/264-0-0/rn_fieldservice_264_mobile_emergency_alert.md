---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41418f8f6c75b0f01ed13b13c6ce83bcdbfd0aeac7b9a0c58d99a091f9f44af7
title: Alert Technicians to Emergency Dispatches with a Distinct Notification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fieldservice_264_mobile_emergency_alert.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_264_mobile_emergency_alert.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e02c221791e9af369777e49b476dea70edbcdf95cdf55c6b701b054210516e94
description: Make emergency dispatches impossible to miss. When you dispatch an emergency appointment, technicians hear a unique sound and feel a strong vibration that sets the alert apart from routine notifications. Previously, every Field Service mobile app notification sounded the same, making critical dispatches easy to miss.
products:
  - Cross Cloud
release: "264"
---
# Alert Technicians to Emergency Dispatches with a Distinct Notification

Make emergency dispatches impossible to miss. When you dispatch an emergency appointment, technicians hear a unique sound and feel a strong vibration that sets the alert apart from routine notifications. Previously, every Field Service mobile app notification sounded the same, making critical dispatches easy to miss.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions, and to the Field Service mobile app for Android and iOS.

**How:** From Setup, in Field Service Mobile Settings, select **Send emergency appointment notifications on dispatch**. Salesforce uses the Emergency field on the service appointment to identify emergencies. The built-in emergency sound is admin-controlled.

#### See Also

- [_Salesforce Help_: Customize Push Notifications for the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_push_notifications.htm&type=5&language=en_US)