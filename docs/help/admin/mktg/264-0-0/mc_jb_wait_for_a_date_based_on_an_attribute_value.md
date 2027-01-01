---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b72e178c12beee8e0795bef8c5e195a83a2580ee8d77e01013c51db9b631385c
title: Configure a Wait by Attribute Activity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_wait_for_a_date_based_on_an_attribute_value.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_wait_for_a_date_based_on_an_attribute_value.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d96973205da8276f49acdc7abcc39d19eb510fcedf346b01bf61765c5fe647b
description: Follow these steps to configure a Wait by Attribute activity in Journey Builder.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Configure a Wait by Attribute Activity

Follow these steps to configure a Wait by Attribute activity in Journey Builder.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note If the attribute is part of contact data, it can be continually updated and appended. Depending on the journey’s entry settings, contacts sometimes continue in the journey when new data is added to the data extension. When new data is added, the wait activity’s duration doesn't change based on the new data. The wait time is determined at the moment the contact reaches the wait activity. To allow contacts to proceed based only on the attribute’s value when the contact entered the journey, use the attribute in journey data.

1. Drag the Wait By Attribute activity onto the canvas.
2. Click the activity.
3. Click **Select Attribute**.
4. To select the attribute, use the search box, or manually navigate to it in the attribute library.
5. Click **Summary**.
6. To set the wait interval, click **Edit**.
7. Set the duration and time zone.
8. To specify an end time, select **Extend wait duration until specific time**. Then choose the time and time zone.
    
    The time zone set in User Preferences for the user configuring the activity becomes the default time zone.
9. Click **Summary**.
10. Click **Done**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_example.png)

Example

Northern Trail Outfitters is hosting in-store fishing seminars for new anglers. The seminars happen three times per week. A customer can sign up for a seminar up to 5 days in advance. NTO wants to send a confirmation message at the time of registration, then wait until 3 days before the event to send a reminder.

NTO's marketer adds a Wait By Attribute activity to the journey. To select the attribute from the contact as they're admitted into the journey, the marketer goes to Journey Data | Entry: Fishing Seminars and selects SeminarDate. In Wait Interval, the marketer configures the wait to 3 days before. To ensure that messages are sent at a specific time, the marketer sets the end time to 9:00 AM and the time zone to (GMT-05:00) Eastern Time (US & Canada).

- **[Hold Contacts with the Journey Builder Wait by Attribute Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_hold_contacts_wait.htm&release=264.0.0&type=5)**  
    The Wait by Attribute activity ensures that a contact receives your message at a specific time of day by holding the contact until the day and time value stored in their date-based attribute.

#### See Also

- [Configure a Wait by Duration Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_wait_for_a_period_of_time.htm&release=264.0.0&type=5 "Follow these steps to configure a Wait by Duration Activity in Journey Builder.")
- [Configure a Wait Until Date Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_wait_until_a_specific_date.htm&release=264.0.0&type=5 "Follow these steps to configure a Wait Until Date activity in Journey Builder.")