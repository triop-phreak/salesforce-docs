---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ceb0359703f6af460c35ed557d927a440f8eedc5daa6d50ebf3357cb068bc36
title: Do Not Track Email Opens and Clicks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_do_not_track_email_opens_and_clicks.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_do_not_track_email_opens_and_clicks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f743d334ee40d2a1efdbb3c8aaa89608e1b4825041f41fc32597e371f3115f7
description: At send time, in accounts without Do Not Track, Marketing Cloud Engagement tracking IDs are applied while rendering subscriber messages. The Do Not Track functionality adds a send-time check that honors a subscriber’s preference. For subscribers who don’t want to be tracked, the check suppresses Engagement tracking IDs from being applied to the rendered message. So, open and click events aren’t known.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Do Not Track Email Opens and Clicks

At send time, in accounts without Do Not Track, Marketing Cloud Engagement tracking IDs are applied while rendering subscriber messages. The Do Not Track functionality adds a send-time check that honors a subscriber’s preference. For subscribers who don’t want to be tracked, the check suppresses Engagement tracking IDs from being applied to the rendered message. So, open and click events aren’t known.

Marketing Cloud Engagement offers two subscriber preferences. Do Not Track turns off both email open and click tracking. Do Not Track Opens turns off only email open tracking and continues tracking the clicks. See [How Do Not Track and Do Not Track Opens Work in Email Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_es_how_do_not_track_and_do_not_track_opens_work_in_email_studio.htm&release=264.0.0&type=5 "Do Not Track Opens turns off only email open tracking for a subscriber and continues tracking their clicks. Do Not Track turns off both opens and clicks.")

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note Subscriber messages sent before before you add the Do Not Track or Do Not Track Opens attribute have tracking IDs. Open and click events are processed and logged. Also, existing open and click data can still be used in reporting and extracts.

## Configuration

- Add a [Do Not Track attribute](https://help.salesforce.com/s/articleView?id=mktg.mc_es_configure_the_preference_attribute_for_do_not_track_email_opens_and_clicks.htm&release=264.0.0&type=5 "Configure a DoNotTrack preference attribute to store subscriber’s preferences to not track email opens and clicks. To turn off only open tracking and keep click tracking, create a DoNotTrackOpens attribute instead. You can create a preference attribute only in a top-level business unit.") with a default value.
    - To turn off both email open and click tracking, add a DoNotTrack preference attribute.
    - To turn off only email open tracking while tracking the clicks, add a DoNotTrackOpens attribute.
- Enable the attribute on each subscriber who doesn’t want to be tracked by [modifying the subscriber’s data](https://help.salesforce.com/s/articleView?id=mktg.mc_es_modify_subscriber_data.htm&release=264.0.0&type=5 "View subscriber data and modify subscribers from subscriber properties in Email Studio. Regardless of where you access subscriber properties, changes you make take effect throughout the application.") or [importing the subscriber data](https://help.salesforce.com/s/articleView?id=mktg.mc_es_import_subscribers_from_file.htm&release=264.0.0&type=5 "You can import email subscribers to Email Studio in Marketing Cloud Engagement by uploading a CSV file."). After the DoNotTrack attribute is set, you can update it through the application, preference center, API calls, or data import.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)
    
    Note When importing, set the DoNotTrack value to True to indicate that the subscriber doesn't want to be tracked. Set the value to False to indicate they're tracked.
- Modify triggered send requests and sendable audiences. A subscriber who passes through a triggered send request is created as a new subscriber. A subscriber who is found in a sendable data extension is also created as a new subscriber. In these cases, the DoNotTrack preference is honored, if provided. To support this functionality for new subscribers in your sendable sources:
    
    - Add a DoNotTrack column to your sendable data extensions. And set each subscriber row with a value of 1 or true to indicate that they don’t want to be tracked. A value of null, 0, or false indicates they’re tracked. Any new subscriber found at send time is added, and the DoNotTrack value is added to the subscriber’s properties.
    - Add either a DoNotTrack attribute or a DoNotTrackOpens attribute to the subscriber in your triggered sends. Republish all related triggered sends. While processing the request, all new subscribers found are added to the system and the DoNotTrack value persists to the subscriber’s properties.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)
    
    Note Enabling or disabling Do Not Track is managed on the subscriber’s properties, not through a sendable data extension or triggered send request.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_example.png)

Example

```
<Objects xsi:type="TriggeredSend">

  <PartnerKey xsi:nil="true"/>

  <ObjectID xsi:nil="true"/>

  <TriggeredSendDefinition>

     <PartnerKey xsi:nil="true"/>

     <ObjectID xsi:nil="true"/>

     <CustomerKey>MyTriggeredSend</CustomerKey>

  </TriggeredSendDefinition>

  <Subscribers>

     <PartnerKey xsi:nil="true"/>

     <ObjectID xsi:nil="true"/>

     <EmailAddress>example@example.com</EmailAddress>

     <SubscriberKey>example@example.com</SubscriberKey>

     <Attributes>

        <Name>DoNotTrack</Name>

        <Value>true</Value>

     </Attributes>

  </Subscribers>

</Objects>
```

- **[How Do Not Track and Do Not Track Opens Work in Email Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_es_how_do_not_track_and_do_not_track_opens_work_in_email_studio.htm&release=264.0.0&type=5)**  
    Do Not Track Opens turns off only email open tracking for a subscriber and continues tracking their clicks. Do Not Track turns off both opens and clicks.
- **[Configure a Preference Attribute for Do Not Track Email Opens and Clicks](https://help.salesforce.com/s/articleView?id=mktg.mc_es_configure_the_preference_attribute_for_do_not_track_email_opens_and_clicks.htm&release=264.0.0&type=5)**  
    Configure a DoNotTrack preference attribute to store subscriber’s preferences to not track email opens and clicks. To turn off only open tracking and keep click tracking, create a DoNotTrackOpens attribute instead. You can create a preference attribute only in a top-level business unit.