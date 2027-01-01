---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0f08e1142a0dafdbcf455c4d873d7dc9e7961b3c973532e2b1b4cd3c46c0699
title: Entry Sources
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_entry_sources.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_entry_sources.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e01d690a064d01a1c983997d22669e97026f663002922a2d46e74291aaa88d7
description: The entry source on the canvas tells Journey Builder where customers entering this journey come from. Each journey must include an entry source.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Entry Sources

The entry source on the canvas tells Journey Builder where customers entering this journey come from. Each journey must include an entry source.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_important.png)

Important Don’t modify a data extension that is used as the entry source in an active journey. When activated, the journey uses a snapshot of the entry source data extension. The running journey doesn’t detect those fields added after activation. If you must add a field to the entry source data extension, create a version of the journey to include the updated data extension. For example, you can add a field to allow you to use personalization in messages within the journey.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note In an upcoming release, Contact Data Events aren’t supported. Events and journeys created before this change continue to run without interruption. Use the Data Extension entry source to admit contacts instead.

- **[Entry Source Administration](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_entry_source_administration.htm&release=264.0.0&type=5)**  
    An entry event is the action that prompts one or more contacts to enter a journey. Entry events are recorded in a data source, which Journey Builder monitors on a schedule you set. Entry events can be journey-specific or reusable.
- **[Edit an Entry Source](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_edit_an_entry_source.htm&release=264.0.0&type=5)**  
    After you configure an entry source, you can edit it or review its configuration before activation. After activation, you can review the entry source configuration, but you can’t edit it. To edit an active entry source, pause or stop the Journey and then create a new version.
- **[Configure a Mobile App Event Entry Source](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_mobile_app_event_entry_source.htm&release=264.0.0&type=5)**  
    Use the Mobile App Event entry source in Journey Builder to listen for user behavior and admit contacts who take specific actions in your mobile app, such as installing the app or making a purchase. You can set a filter using App Event data attributes to ensure that only intended customers enter the journey. Mobile App Events aren’t stored in a data extension, but you can use Mobile App Event metadata as journey data.
- **[Configure a MobilePush Message Engagement Entry Source](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_push_engagement_entry_source.htm&release=264.0.0&type=5)**  
    Easily retarget users by entering them into a journey when they open a push notification.
- **[Configure an In-App Engagement Entry Source](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_inapp_engagement_entry_source.htm&release=264.0.0&type=5)**  
    Easily retarget users by entering them into a journey when they dismiss, display, or click a button in an In-App message.
- **[Data Extension Entry Source](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_data_extension.htm&release=264.0.0&type=5)**  
    The data extension entry source lets you choose a sendable data extension, then admit contacts in that data extension into a journey in a batch. You can configure a filter to control which contacts enter or admit all contacts in the data extension. You can also use Automation Studio to create and refresh the data extension, or you can use an SMS list created in MobileConnect.
- **[The Audience Entry Source](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_audience.htm&release=264.0.0&type=5)**  
    Use an audience to admit a list of contacts into a journey. Select from the push, SMS, and published Audience Builder audiences available in your account. To create or edit audiences, use Contact Builder.
- **[Inbound Chat Message](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_inbound_chat_entry_source.htm&release=264.0.0&type=5)**  
    You can use the Inbound Chat entry source in Journey Builder to admit contacts who send one of the keywords that you selected to your app channel.
- **[The Contact Event Entry Source](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_entry_events.htm&release=264.0.0&type=5)**  
    An entry event uses data about customer behavior to put contacts into a journey. Entry events generally require a change in data about the customer that triggers an evaluation of that contact for admission in the journey. The records Journey Builder evaluates for events are stored in a data source, which Journey Builder monitors on a schedule that you set.
- **[Admit Contacts Via an API](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_admit_contacts_via_api.htm&release=264.0.0&type=5)**  
    The API event in Journey Builder connects the journey canvas to an API used to admit contacts into a journey. When the API fires an event, the contacts entering the journey are stored in your chosen Marketing Cloud Engagement data extension. You can set a filter using Marketing Cloud Engagement data attributes to ensure that only intended customers enter the journey.
- **[Honor Opt-Out Requests for Personalized Ads](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_honor_personalized_ads_opt_out.htm&release=264.0.0&type=5)**  
    Google integration partners can display personalized ads to your customers. If you use Google Analytics to manage your customers’ requests to opt out of personalized ad targeting, use these steps to observe those requests in Engagement.
- **[Google Analytics Use Case](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_ga360_use_case.htm&release=264.0.0&type=5)**  
    An NTO marketer wants to compel past purchasers to review the item or service they purchased. The marketer uses Journey Builder to create a journey in Marketing Cloud Engagement, which uses data from their company’s Google Analytics (GA) account.
- **[The Salesforce Data Event](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_salesforce_data_event.htm&release=264.0.0&type=5)**  
    A Salesforce Data Event is an action in Sales Cloud or Service Cloud, such as creating or updating an object record, that injects a contact into a journey. If the primary object meets rule criteria and reference object filtering criteria, Flow Builder initiates a Journey Builder event.
- **[Use CloudPages to Admit Contacts into Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_use_cloudpages_to_admit_contacts.htm&release=264.0.0&type=5)**  
    Use a CloudPages Smart Capture form and Journey Builder to admit Marketing Cloud Engagement contacts into a journey using the CloudPages Form Submit Event.

#### See Also

- [Marketing Cloud Connect](https://help.salesforce.com/s/articleView?id=mktg.mc_co_marketing_cloud_connect.htm&language=en_US)
- [Journey Builder API](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/how-to-fire-an-event.html)
- [Journey Builder API](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/journey-builder-api-overview.html)