---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1889a7a716b2967783d47f30f0e7a13a866a183c533117f60d05c666758ce782
title: Experience Cloud and Integrating with Journey Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_journey_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_journey_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63d7d9745430382773c891bbb488b6f728b0976499961dc2bcd37e57000ba34b
description: Journey Builder in Marketing Cloud Engagement helps you create personalized journeys for your site based on triggering events or geared for specific audiences. Greet new users with rich content emails, send reminders to users who need profile pics, or schedule follow-up emails for users who log a case. To use this feature, you must have both Experience Cloud and Marketing Cloud Engagement licenses.
products:
  - Experiences
release: "264"
---
# Experience Cloud and Integrating with Journey Builder

Journey Builder in Marketing Cloud Engagement helps you create personalized journeys for your site based on triggering events or geared for specific audiences. Greet new users with rich content emails, send reminders to users who need profile pics, or schedule follow-up emails for users who log a case. To use this feature, you must have both Experience Cloud and Marketing Cloud Engagement licenses.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Beginning in Summer ’26, Chatter is turned off by default in all new orgs. For any features in these orgs that require access to Chatter functionality or the Chatter APIs, turn on Chatter by going to **Setup** | **Chatter Settings** and selecting **Enable**. For details, see [Chatter Is Turned Off by Default in New Orgs Beginning in Summer ’26](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_default_off.htm&type=5&language=en_US).

This feature passes member information, including email addresses, from the Experience Cloud to Engagement.

Trigger a personalized journey with events, or choose a specific audience.

Examples of events include:

- User joins a site
- Case creation
- User buys a product (depending on configuration)
- New Chatter group membership
- New Chatter post creation
- Chatter question and answer activity
- Create or update any custom object and most standard objects

Examples of audiences include:

- All users of the site
- Users who own a certain product (depending on configuration)
- Users with the highest number of reputation points
- Users who belong to the same Chatter group
- Users who haven’t contributed in the last number of days

The two clouds integrate through Marketing Cloud Connect (available on AppExchange). When it’s set up, you’re ready to go. The process and email creation is all handled in Journey Builder. The See Also links guide you to those steps.

A few things to do and consider before you get started:

- Make sure that the Engagement app is set up and you have at least one site.
- Install the Marketing Cloud Connect package.
- Decide whether to use contact or user data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Adding users to a community is slower when triggering journeys. If you’re adding lots of new users, like more than 1,000, at once, we suggest letting Journey Builder run overnight.

- **[Experience Cloud Journey Data Model](https://help.salesforce.com/s/articleView?id=experience.networks_jb_data_model.htm&release=264.0.0&type=5)**  
    When you create an Experience Cloud journey, you choose whether to add user or contact data. To avoid unintentionally sending emails to people who have opted out, you must stay consistent. There are also some event trigger and tracking limitations.
- **[Email Preferences](https://help.salesforce.com/s/articleView?id=experience.networks_jb_email_pref.htm&release=264.0.0&type=5)**  
    The Unsubscribe link at the bottom of a Marketing Cloud Engagement email opts the person out of all further emails from that instance of Engagement. If you want users to be able to unsubscribe from site emails without unsubscribing from other brand or company emails, some setup is required.
- **[Triggering Journeys Based on Events](https://help.salesforce.com/s/articleView?id=experience.networks_jb_event_triggers.htm&release=264.0.0&type=5)**  
    You can trigger journeys based on an event that happens in the site, like when members join.
- **[Triggering Journeys Based on Audiences](https://help.salesforce.com/s/articleView?id=experience.networks_jb_audience_triggers.htm&release=264.0.0&type=5)**  
    You can select a set of users—an audience—and put them into a journey. Your audience can be specific and include, say, a user who purchased a certain product and posted within the last 30 days.
- **[Determine If an Object Can Trigger Journeys](https://help.salesforce.com/s/articleView?id=experience.networks_jb_usable_objects.htm&release=264.0.0&type=5)**  
    Before you create an event-based journey, check that the object you want to use works. This test helps you identify available objects.
- **[Sync an Object to the Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=experience.networks_jb_sync_object.htm&release=264.0.0&type=5)**  
    To create an audience-based journey, sync object data to Marketing Cloud Engagement.
- **[Experience Cloud Objects for Creating Member Journeys](https://help.salesforce.com/s/articleView?id=experience.networks_jb_objects_ref.htm&release=264.0.0&type=5)**  
    Most, but not all, Experience Cloud objects can be used for creating journeys. This list includes the available objects along with a description, their eligibility status, API object, and use cases (as appropriate).

#### See Also

- [Connect the Clouds](https://help.marketingcloud.com/en/documentation/integrated_products__crm_and_web_analytic_solutions/marketing_cloud_connector_v5/connecting_the_clouds/)
- [Journey Builder](https://help.marketingcloud.com/en/documentation/journey_builder/)
- [Get Started With Journey Builder](https://help.marketingcloud.com/en/documentation/journey_builder/getting_started_with_journey_builder/)