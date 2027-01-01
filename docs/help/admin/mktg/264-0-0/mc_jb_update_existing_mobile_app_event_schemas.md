---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84aa775d4b717f3025e9ff4e98091412ae4a4d055bdfb18a2ae410d24d081086
title: Update Existing Mobile App Event Schemas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_update_existing_mobile_app_event_schemas.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_update_existing_mobile_app_event_schemas.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e1e626b15916d2e3d97970602d896bfed4a02357c6b2edc08a9fe399ad7d215
description: Use care when updating events that are being used in running journeys. Changing the names or data types of app events can cause errors if newly defined event doesn't match the inbound data coming from the MobilePush SDK.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Update Existing Mobile App Event Schemas

Use care when updating events that are being used in running journeys. Changing the names or data types of app events can cause errors if newly defined event doesn't match the inbound data coming from the MobilePush SDK.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note To edit existing events, upload an updated .csv file, and then select the option **Add and update events for your selected apps**. To delete existing events, upload an updated .csv file with the removed event, and then select the option **Overwrite and Replace existing schema for your selected apps**.

## Constructive Schema Changes

Extending an event: If you add attributes to an existing event, this action doesn't change your active running journeys that are using that event.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_example.png)

Example A Purchase event exists with a Price attribute. You later upload a new schema with the same Price definition, but add a Currency attribute. Since the Price attribute hasn't changed, journeys using that event aren't disrupted.

## Destructive Schema Changes

Deleting an Event or Attribute: If you Overwrite and Replace your existing event schema with a new schema that doesn't include the same event names or attributes, the event definitions and attributes are deleted from your account. As a result, all journeys using those definitions and attributes are affected.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_example.png)

Example You have a Purchase event that's referenced by many journeys. You later upload a new schema file that doesn't contain any information about this Purchase event. You select **Overwrite and Replace the existing schema for your selected apps.** As a result, Journey Builder is unable to listen for Purchase events because the Purchase event schema is deleted from your account.