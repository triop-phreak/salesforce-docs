---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89057f6513c85b43ec81267a6fee0cab90d6a436895c6ac5d9f520a94a09f3e9
title: Send Field Service Technicians to a Custom LWC from a Push Notification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fieldservice_264_mobile_push_lwc.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_264_mobile_push_lwc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7b2ea40c433eb7dc347c87d66e12e39ddb866426fc2ea11e23d15e4341b6afe
description: Custom notifications in the Field Service mobile app now support Target Page Reference, in addition to Target ID. Route your technicians to a specific destination—such as a custom Lightning web component tab—when they tap a notification. Previously, tapping a custom notification could only open a record page, so technicians had to hunt for the relevant tab or field.
products:
  - Cross Cloud
release: "264"
---
# Send Field Service Technicians to a Custom LWC from a Push Notification

Custom notifications in the Field Service mobile app now support Target Page Reference, in addition to Target ID. Route your technicians to a specific destination—such as a custom Lightning web component tab—when they tap a notification. Previously, tapping a custom notification could only open a record page, so technicians had to hunt for the relevant tab or field.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions, and to the Field Service mobile app for Android and iOS.

**How:** In Flow Builder, add the **Send Custom Notification** action, and set **Target Page Reference** to a JSON page reference—for example, a `standard__component` reference to a custom Lightning web component tab—instead of (or alongside) **Target ID**. When the technician taps the notification in the Field Service mobile app, the app navigates to the page reference. If both Target Page Reference and Target ID are set on the same notification, the page reference takes priority.

#### See Also

- [_Salesforce Help_: Send Custom Notification Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_sendcustomnotification.htm&type=5&language=en_US)
- [_Salesforce Help_: Customize Push Notifications for the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_push_notifications.htm&type=5&language=en_US)