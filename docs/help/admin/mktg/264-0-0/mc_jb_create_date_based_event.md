---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c653ff2c5da33fb28765024583e203f30f4bdab2bfb9e50fe419f3abc2f02652
title: Create a Date-Based Event Entry
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_create_date_based_event.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_create_date_based_event.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c08214e7abc44828ccc0edd97d42f231e6b7b40f721fc6a09e5f4229d56fd64
description: Use Date-Based Events in Journey Builder to use a date-based attribute from Contact Builder to determine when contacts enter the journey. Common use cases include birthday and anniversary campaigns. Other typical cases are journeys based on subscription dates or the last time a contact opened or used an app. If a contact doesn’t have a contact record in Marketing Cloud Engagement, they aren’t admitted into the journey.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create a Date-Based Event Entry

Use Date-Based Events in Journey Builder to use a date-based attribute from Contact Builder to determine when contacts enter the journey. Common use cases include birthday and anniversary campaigns. Other typical cases are journeys based on subscription dates or the last time a contact opened or used an app. If a contact doesn’t have a contact record in Marketing Cloud Engagement, they aren’t admitted into the journey.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_important.png)

Important Journey data is not available for messaging personalization or decision split criteria when you use the Date-Based Event entry.

Only sendable data extensions are available to use.

1. Drag **Event** onto the canvas.
2. Click **Event**.
3. Click **Date Based Event**.
4. Click **Next**.
5. Configure these settings.
    
    - Choose a Date type attribute. Data type is set in Contact Builder when adding attributes.
    - Choose how often this event fires for all contacts found in the data model in Contact Builder.
        - Yearly: Allows the event to fire a maximum of one time per year for each contact. This setting is used in birthday and anniversary scenarios.
        - Monthly: Allows the event to fire at most one time each month for each contact. This setting works well for monthly notices based on a billing date, for example.
        - None (run one time): This event fires one time for each contact. This setting is used for subscription reminders.
            
            Contacts are reevaluated for inclusion each time they're added to the event source data extension.
    - Determine the number of days, weeks, or months before or after the date of the event.
    - To configure the event by entering a number and using the menu, click **Custom**.
    - Set the time of day of the event and time zone.
6. Complete the configuration and click **Next**.

#### See Also

- [Get Started with Contact Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_getting_started_with_contact_builder.htm&language=en_US)