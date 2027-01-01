---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58daf281db7cf09019a9cd69aed899a7ea97b4c2c5c7740a09aeb526da235a78
title: Set Field-Level Security to Enable Creation of the Analytics for Healthcare App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_analytics_health_field_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_analytics_health_field_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0f6e8bcd69ba63744e423b2818ed7a01bc9a02a59da0002e5194fca3295c0c3
description: Before creating the Analytics for Healthcare app, make sure the Analytics Integration User has access to all fields used in the app.
products:
  - Health
release: "264"
---
# Set Field-Level Security to Enable Creation of the Analytics for Healthcare App

Before creating the Analytics for Healthcare app, make sure the Analytics Integration User has access to all fields used in the app.

1. From Setup, enter Profiles in the Quick Find box, then select **Profiles**.
2. Click **Analytics Cloud Integration User**.
3. In the Field-Level Security section, next to Account, click **View**.
4. Confirm that **Read Access** is selected for all fields. If any fields aren’t selected, click **Edit** and select **Read Access** for those fields.
5. Save your changes, then click **Back to Profile**.
6. Repeat these steps for the Contact object, and then for any other objects and fields used by the Analytics Integration User profile.

You can now create the Analytics for Healthcare app.