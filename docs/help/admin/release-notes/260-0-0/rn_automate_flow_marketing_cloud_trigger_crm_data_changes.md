---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bcff82d23deff5ea3c5d72620b2d604b71b2adf9039ecb8c3a024b52bce083aa
title: Trigger Automation Event-Triggered Flows When CRM Records Change
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_automate_flow_marketing_cloud_trigger_crm_data_changes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_marketing_cloud_trigger_crm_data_changes.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67dbffb14c446e750afd1944e96be8937f2fc89a1f1632e65797ed6199ed1ab2
description: Now you can trigger an automation event-triggered flow when a prospect, lead, or contact record changes, or when a record related to a prospect, lead, or contact record changes. For example, send a personalized email to a contact when a case is closed, or trigger a follow-up flow that notifies a lead owner when an opportunity moves to a new stage. This update helps you engage customers immediately when key business events occur, with prospect, lead, or contact data available for personalization in your messages.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Trigger Automation Event-Triggered Flows When CRM Records Change

Now you can trigger an automation event-triggered flow when a prospect, lead, or contact record changes, or when a record related to a prospect, lead, or contact record changes. For example, send a personalized email to a contact when a case is closed, or trigger a follow-up flow that notifies a lead owner when an opportunity moves to a new stage. This update helps you engage customers immediately when key business events occur, with prospect, lead, or contact data available for personalization in your messages.

**Where:** This change applies to Lightning Experience in Starter, Foundations, Marketing Cloud Growth, Marketing Cloud Advanced, and Data 360 editions.

**How:** Create an automation event-triggered flow and select “Prospect, Lead, Contact or Related Record Change” as the trigger type. Select the triggering Prospect, Lead, or Contact object, or an object that has a relationship field with the Prospect, Lead, or Contact object. If the selected object isn’t Prospect, Lead, or Contact, select the related Prospect, Lead, or Contact object. Then configure when to trigger and set entry conditions. The triggering object becomes available as a variable in the Flow Resource Panel.

#### See Also

- [_Salesforce Help_: Individual Related Record Event](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_event_individual_related_record_event.htm&type=5&language=en_US)