---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a380ff7af9be8152d6b997bad242d4cc3ad336969b0823d653660fadb8bcc9e
title: The Salesforce Data Event
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_salesforce_data_event.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_salesforce_data_event.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2685120bdc91684b395193a849c047ffd822b64d4495361adfaad4dbfc7dcd31
description: A Salesforce Data Event is an action in Sales Cloud or Service Cloud, such as creating or updating an object record, that injects a contact into a journey. If the primary object meets rule criteria and reference object filtering criteria, Flow Builder initiates a Journey Builder event.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# The Salesforce Data Event

A Salesforce Data Event is an action in Sales Cloud or Service Cloud, such as creating or updating an object record, that injects a contact into a journey. If the primary object meets rule criteria and reference object filtering criteria, Flow Builder initiates a Journey Builder event.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note You can grant users access to create or edit Salesforce events, except users with the Marketing Cloud Engagement Administrator role.

Consider these items when you configure the event:

- Use the Sales Cloud or Service Cloud object as the source of the entry event
- Who enters the journey, such as users, leads, or contacts
- When the user, lead, or contact enters the journey, such as when a record is created or updated
- Select attributes from object data to filter who enters the journey
- Select fields from related objects and the entry object to use for journey data
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)
    
    Note Limit selection to 250 fields or less. Limit journeys per object to 80 or less.

Each record includes the ID for the user, lead, or contact entering the journey, their email address, and the email opt-out flag status.

After the entry source is configured, you can’t edit the object it uses or who enters the journey. To select a different object, delete and recreate the entry source. You can edit the entry criteria, filters, and event data for a configured entry source before it’s published. You can copy journeys that contain Salesforce entry sources and entry sources are reusable.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note Salesforce entry sources are only editable when no other running journey or version uses them.

After you save the entry source, Engagement creates a data extension that uses event data as columns and the contact ID as the Subscriber ID. Records that meet the entry source criteria are imported into this data extension when the journey is published. A row is created in the data extension every time a record meets the criteria, but existing rows aren’t updated. You can have the same record in the data extension multiple times when it enters the journey more than one time. For more details, see [Journey Settings](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_journey_settings.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note The Test Mode feature in Journey Builder doesn’t support Salesforce Entry Sources.

The integration between Engagement and Sales Cloud uses [Flows](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_limit.htm&language=en_US), [Process Builder](https://help.salesforce.com/s/articleView?id=platform.process_limits.htm&language=en_US), [Apex](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm), [Platform Events](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_event_extras.htm), and [SOAP APIs](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apicalls.htm). Therefore, Salesforce Data Events are subject to all APEX Governor Limits. Adding Journey Builder events or your own processes or flows into the save order of an object can expose or exceed limits within your org. When an integrated journey is activated, the Sales Cloud [Flow Metadata API](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_visual_workflow.htm) launches the flow for the object with the conditions specified in the entry configuration. These tools allow your business to run behind the scenes. Here’s an example that illustrates how the objects are used and how they work from end to end.

## Required Permissions

To configure or activate a journey that includes a Salesforce Data Event, your user account must have a role assigned with these permissions allowed:

- Email | Integrations | Salesforce CRM
- Journey Builder | Sales and Service Cloud

## APEX Governor Limits

Salesforce Data Events are subject to all APEX limits, or governors, and process limits within the platform. Introducing Journey Builder Events or Process Builder and Flows into the save order of an object can expose or exceed limits within your org.

- 50 Future invocations: Before the 5.496 Marketing Cloud Connect package, Journey Builder made direct callouts using the `future` annotation. This action causes an error on any transaction exceeding 50 records, meeting the Journey Builder Event criteria. To avoid this error, use Marketing Cloud Connect package 5.496 or above.
- Transactions with more than 2,000 records: A save transaction is limited to less than 2,000 flow invocations. This limit allows up to 2,000 records to enter a flow within a transaction. If multiple flows are triggered or your org has custom logic generating transactions with more than 2,000 records, the flow invocation fails. To interact with a smaller number of objects, modify transactions.
- Maximum CPU Time: The event adds steps to the target objects save order transaction, which uses a small portion of the allocated CPU for a transaction. To avoid exceeding this limit, monitor the addition of processes.
- 50 System.enqueueJob limit: Each Journey Builder callout is queued as an invocable method. Each transaction can enqueue up to 50 invocable methods and can process up to 200 records. If objects meet the criteria for multiple events, this limit can be reached with 50 unique events on a single object. This limit is shared with non-Journey Builder triggers and flows.

## Associated Sales or Service Org Changes

If the Sales or Service Cloud org connected to the Engagement account changes, delete all associated journeys and events. Journeys can reference objects or fields that don’t exist in the new org and cause publishing to fail. Create journeys and events to reference the new org.

- **[Configure the Salesforce Data Event](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_configure_salesforce_data_event.htm&release=264.0.0&type=5)**  
    Using this Journey Builder event, contacts enter the journey when a Sales Cloud record is created or updated.
- **[Create a Salesforce Campaign Event](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_salesforce_campaign_event.htm&release=264.0.0&type=5)**  
    The Salesforce Campaign event in Journey Builder adds contacts to a Marketing Cloud Engagement journey when they’re added to a Sales Cloud campaign. You can also use this event to send Salesforce object data into the data extension created upon entry.
- **[Salesforce Experience Cloud](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_salesforce_community.htm&release=264.0.0&type=5)**  
    The Salesforce Experience Cloud entry source in Journey Builder starts activities in a journey when new members are added to your Experience Cloud site. Use the Salesforce Data Event for activities that aren’t related to adding new members.
- **[Person Accounts and Salesforce Data Events](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_person_accounts_salesforce_data_events.htm&release=264.0.0&type=5)**  
    A person account is a type of account that stores information about individual consumers. By default, Salesforce accounts are business accounts, but administrators can choose to set up person accounts. Person accounts facilitate business-to-consumer functionality within Sales and Service Clouds. Use the Salesforce Data Event to tell Journey Builder to perform one of these actions: