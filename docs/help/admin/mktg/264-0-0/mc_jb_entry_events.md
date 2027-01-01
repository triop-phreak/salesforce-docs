---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a5ad6ee8f7fe50399a5dd94def154d255dd5ac3b37b9d513a98350d24d16d2c
title: The Contact Event Entry Source
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_entry_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_entry_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 316a8dc1e0c3844e3de21711b19042986c2f68b56b4d5b5357101833e14ff601
description: An entry event uses data about customer behavior to put contacts into a journey. Entry events generally require a change in data about the customer that triggers an evaluation of that contact for admission in the journey. The records Journey Builder evaluates for events are stored in a data source, which Journey Builder monitors on a schedule that you set.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# The Contact Event Entry Source

An entry event uses data about customer behavior to put contacts into a journey. Entry events generally require a change in data about the customer that triggers an evaluation of that contact for admission in the journey. The records Journey Builder evaluates for events are stored in a data source, which Journey Builder monitors on a schedule that you set.

For a Welcome Series journey, for example, the action or behavior is typically a customer opting into a marketing campaign. For an Abandoned Cart journey, a contact enters a journey when they leave items in their web shopping cart. Other events include:

- The contact purchases a product.
- A contact signs up for a conference.
- A customer publishes a restaurant review.
- Marketing Cloud Engagement customers using CloudPages or Mobile Studio create profile centers or use the email subscription template to opt users into mobile or email communications.
- A user changes to an object’s data stored in Sales or Service Cloud to place a contact into a journey.
- Using a point of sale system in a retail store or on a website, a customer elects to sign up for promotional emails and coupons.

Date-based events use data stored in Contact Builder. Use a date-based event if you want to send a promotion to your customers to celebrate their birthday or a reminder for an appointment.

If you use a date-based event, make sure that you have the data you need, such as a client’s birthday, in your Contact Builder data model. Consider timing in your journey. You can set the journey start either before or after the date, so think about the best time for your clients to get the information: on the specific date, like for a birthday message? Or a month before a renewal date?

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note In an upcoming release, Contact Data Events aren’t supported. Events and journeys created before this change continues to run without interruption. Use Data Extension or Audiences to admit contacts instead. Some examples of ways entry events place contacts into a journey are:

- Events can be journey-specific or shared between journeys.
- Configure journey-specific events within a journey for use only in that journey.
- Create shared events in Entry Source Administration for use in multiple journeys.

- **[Select a Reusable Entry Source](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_select_shared_entry_event.htm&release=264.0.0&type=5)**  
    Select a reusable entry source in Journey Builder when the event you want to use was already created in another Marketing Cloud Engagement journey or on the Entry Sources page.
- **[Create a Journey-Specific Event](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_create_journey_specific_entry_event.htm&release=264.0.0&type=5)**  
    A journey-specific event in Marketing Cloud Engagement Journey Builder is configured within a single journey. Only that journey can use the event.
- **[Create a Date-Based Event Entry](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_create_date_based_event.htm&release=264.0.0&type=5)**  
    Use Date-Based Events in Journey Builder to use a date-based attribute from Contact Builder to determine when contacts enter the journey. Common use cases include birthday and anniversary campaigns. Other typical cases are journeys based on subscription dates or the last time a contact opened or used an app. If a contact doesn’t have a contact record in Marketing Cloud Engagement, they aren’t admitted into the journey.
- **[Create a Shared Entry Event](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_create_a_shared_entry_event.htm&release=264.0.0&type=5)**  
    An Entry Event is an action that prompts one or more contacts to enter a journey in Journey Builder. This topic contains information for IT administrators to set up shared entry events for marketer use.
- **[Events and Data Extensions](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_entry_events_data_extensions.htm&release=264.0.0&type=5)**  
    When a journey's entry source is configured in Journey Builder, the data source from which contacts are admitted is usually a data extension.
- **[Entry Results](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_entry_results.htm&release=264.0.0&type=5)**  
    Use this page to understand and gauge the flow of contacts into a journey in Journey Builder. This page also shows the journeys that use this entry source under Journey Usage. View a list of contacts that weren’t accepted and an explanation by clicking View Rejected Contacts.
- **[Test an Entry Event](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_test_entry_event.htm&release=264.0.0&type=5)**  
    Test your entry event in Journey Builder to ensure that it admits contacts as intended without contacts entering a live journey and receiving messages.
- **[Prioritization Example: Update Entry Event](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_update_entry_events.htm&release=264.0.0&type=5)**  
    In this decision split prioritization example, Journey Builder updates the entry events for a post-purchase confirmation and follow-up journey.
- **[View Rejected Contacts](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_view_rejected_contacts.htm&release=264.0.0&type=5)**  
    Follow these steps in Journey Builder to view a list of contacts that weren’t accepted into a journey.
- **[Fire an Event](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_fire_event.htm&release=264.0.0&type=5)**  
    Entry events prompt Journey Builder to evaluate Marketing Cloud Engagement contacts for journey entry. An entry event occurs when records in a journey's entry event data source, often a data extension, are added, updated, or overwritten. Firing an event lets you kick off a journey using an API or an automation created in Automation Studio.

#### See Also

- [Linked Data Extensions in Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_data_relationships.htm&release=264.0.0&type=5 "Your data setup affects how Marketing Cloud Engagement evaluates the contact attributes used in journey entry source filters, wait activities, or decision splits. Review what happens when a data extension is linked to one or more other data extensions.")