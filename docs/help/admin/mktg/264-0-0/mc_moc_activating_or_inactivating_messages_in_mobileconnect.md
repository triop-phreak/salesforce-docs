---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fce0b097605f8107019e01d3fad60b6cba8c307cab10725e990f4c6781a4533
title: Inactivate a Message
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_moc_activating_or_inactivating_messages_in_mobileconnect.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_moc_activating_or_inactivating_messages_in_mobileconnect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb4c03016a9849927493dd14d7e23e6fa542ceb5fffbfc5d9ea4e659fa234010
description: You can inactivate a message after evaluating its send status in MobileConnect.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Inactivate a Message

You can inactivate a message after evaluating its send status in MobileConnect.

When you create and schedule a message, the message status is set to Active/Scheduled. An active scheduled message performs send as scheduled and responds to inbound messages.

Messages created with the Outbound or Outbound Media templates also have a real-time send status. The send status is set to Running if a Send is in progress and Not Running if there’s no send currently in progress. Inactivating an Outbound or Outbound Media message that’s Running will cancel both the current send and future sends. Inactivating one that is Not Running will cancel the future sends.

For messages created with all other templates, there’s no send status. Inactivating one of these messages only cancels future sends.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)

Note You can’t reactivate an inactive message. However, you can create an active copy of an inactive message.

1. In Overview, click the message to change.
2. For Outbound or Outbound Media messages, review the Send Status near Make Inactive to cancel the current and future sends or only future sends.
3. Click **Make Inactive**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)
    
    Note If one or more automations or active journeys currently use the message, you can’t make the message Inactive. Remove the message from the necessary automations in Automation Studio or stop the active journeys, and then make the message inactive.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)
    
    Note After 180 days, MobileConnect archives inactive messages and removes them from view. You can still review information on archived messages in the calendar on the day the message was sent.

#### See Also

- [Copy and Reuse a Message](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_copy_and_reuse_an_inactive_message.htm&release=264.0.0&type=5 "Once you copy a message in MobileConnect, you can make further edits and send the SMS or MMS message as necessary.")
- [Automation Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_as_automation_studio.htm&language=en_US)