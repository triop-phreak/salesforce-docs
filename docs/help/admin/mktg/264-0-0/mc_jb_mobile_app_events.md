---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0b379e55b92312022d8d630bb7bbb7560f572ce05ed85924fbe0c1378ccbf90
title: Marketing Cloud Engagement Mobile App Events Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_mobile_app_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_mobile_app_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7bdffe9f8ddadac5ba602704a140320b6cbd94d10b5b58db30cda097f6508b15
description: Highly relevant and contextually aware interactions are the cornerstone of amazing customer experiences. Now, user behaviors on your mobile app can drive relevant and personalized touchpoints, powered by easy-to-configure listening rules in Journey Builder. Mobile App Events help your brand deliver mobile moments that matter by creating meaningful engagement, increasing brand loyalty, and generating a higher return on investment for your marketing campaigns.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Marketing Cloud Engagement Mobile App Events Overview

Highly relevant and contextually aware interactions are the cornerstone of amazing customer experiences. Now, user behaviors on your mobile app can drive relevant and personalized touchpoints, powered by easy-to-configure listening rules in Journey Builder. Mobile App Events help your brand deliver mobile moments that matter by creating meaningful engagement, increasing brand loyalty, and generating a higher return on investment for your marketing campaigns.

## What Is an App Event?

A Mobile App Event is a direct action taken by the user within your mobile app. Mobile App Events are tracked by the MobilePush SDK and then submitted to Journey Builder for actioning.

## Use Cases

You can use Mobile App Events to enter a user into a journey, trigger the display of an in-app message, and connect with your customers in several ways

Some examples include:

- Request permission to send push notifications.
- Ask to take a survey.
- Prompt to sign up or complete an account profile.
- Cross-sell products.
- Highlight a refer-a-friend program.
- Nudge to try a new feature.
- Ask to rate the app.
- Contact customer service.

- **[Get Started with Mobile App Events](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_get_started_with_mobile_app_events.htm&release=264.0.0&type=5)**  
    Before events can be used to trigger the display of in-app messages, they must first be defined in Marketing Cloud Engagement and then implemented in the MobilePush SDK.
- **[Define Your Mobile App Event Schema](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_define_mobile_app_event_schema.htm&release=264.0.0&type=5)**  
    An app event requires a name and can optionally contain many attributes. Depending on your app and use cases, you can capture events or attributes that are more descriptive than others.
- **[Upload Mobile App Events in Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_upload_mobile_app_events.htm&release=264.0.0&type=5)**  
    Before you can use events within Marketing Cloud Engagement, you must define the event schema for your applications. When you complete your .csv template, you can upload your file into Journey Builder.
- **[Update Existing Mobile App Event Schemas](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_update_existing_mobile_app_event_schemas.htm&release=264.0.0&type=5)**  
    Use care when updating events that are being used in running journeys. Changing the names or data types of app events can cause errors if newly defined event doesn't match the inbound data coming from the MobilePush SDK.
- **[Use Mobile App Events in Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_use_mobile_app_events_in_journey_builder.htm&release=264.0.0&type=5)**  
    After you upload your .csv file, you can use Journey Builder to start sending.