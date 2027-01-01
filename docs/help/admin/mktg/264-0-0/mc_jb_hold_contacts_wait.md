---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7b7694e7418c31d78c492a7b3bebd06ab15f0874d7ef48e7fa04f4d71955cc1
title: Hold Contacts with the Journey Builder Wait by Attribute Activity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_hold_contacts_wait.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_hold_contacts_wait.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e513e77c77b959931777ab6eab9f788d199a6da233774f33f9f8d844c174796f
description: The Wait by Attribute activity ensures that a contact receives your message at a specific time of day by holding the contact until the day and time value stored in their date-based attribute.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Hold Contacts with the Journey Builder Wait by Attribute Activity

The Wait by Attribute activity ensures that a contact receives your message at a specific time of day by holding the contact until the day and time value stored in their date-based attribute.

If the specified day and time passes before the contact reaches the wait activity, or if the attribute value is missing, the contact immediately proceeds to the next activity. If you enable the configuration to extend the wait duration until a specific time, the contact is held in the wait activity. Even if the original configured time has passed, the contact waits until the next occurrence of that specific time.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_example.png)

Example The marketer configures the Wait by Attribute activity to expire 1 day after the date-based attribute is selected in the Indiana GMT-5:00 time zone. The marketer also selects to extend the wait until 1:00 AM (also in the Indiana GMT-5:00 time zone).

When the date-based attribute for a contact equals May 1, 2025 and the contact reaches the Wait by Attribute activity on May 5, 2025, the contact is released from the wait at 1:00 AM Indiana GMT-5:00 on May 6, 2025. The date-based attribute date of May 1, 2025 plus one day is May 2, 2025. Since today is May 5, 2025, the contact is released to the next activity. However, since the marketer added the configuration to extend the wait until 1:00 AM, the contact waits until the next occurrence of 1:00 AM Indiana GMT-5:00.