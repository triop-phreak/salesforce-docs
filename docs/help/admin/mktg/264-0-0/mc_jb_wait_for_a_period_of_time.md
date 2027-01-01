---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ac726f2e0e115a2f5fdce81445f6b121d5f1f78f5aa99c28556adf6c3181dc4
title: Configure a Wait by Duration Activity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_wait_for_a_period_of_time.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_wait_for_a_period_of_time.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c7b1de4c634c64db74365e537906266f13f75b36b5d5aa8047abe02ae59cd0c
description: Follow these steps to configure a Wait by Duration Activity in Journey Builder.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Configure a Wait by Duration Activity

Follow these steps to configure a Wait by Duration Activity in Journey Builder.

- To improve overall Journey Builder performance, the last wait of any Journey Builder Path before the Exit is ignored in the following scenarios.
    - Re-Entry Mode is Re-Entry Anytime OR No Re-Entry
    - AND the journey doesn’t have a Goal Activity

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note By default, one Wait by Duration activity is on the canvas and configured to a duration of 1 day.

1. If necessary, drag the Wait by Duration activity onto the canvas.
2. Click the activity.
3. Set the duration.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)
    
    Note The maximum duration is 5 years.
4. To specify an end time, select **Extend wait duration until specific time**. Then choose the time and time zone.
5. Click **Done**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_example.png)

Example

Northern Trail Outfitters (NTO) previously set up a journey to send messages to customers who buy shoes from their company. Every time a customer purchases a pair of shoes online, NTO sends them a confirmation message. Then NTO sends another message to follow up on the order and ask the customer to complete a review 3 days later. In the journey’s second version, NTO wants to ensure that the product review message is sent after 9:00 AM.

After creating another version of the Shoe Sales Email Series journey, the marketer edits the Wait By Duration activity that follows the Purchase Confirmation email. Then the marketer adds an end time of 9:00 AM and sets the time zone to (GMT-05:00) Eastern Time (US and Canada). Then the marketer configures the rest of the journey and clicks **Activate**.

- In scenario one, a customer enters the Wait By Duration activity on Monday at 8:00 AM. The wait duration is observed, which equates to Thursday at 8:00 AM. The wait then ends on the next instance of 9:00 AM, which is Thursday at 9:00 AM, at which point the contact proceeds to the next activity.
- In scenario two, a customer enters the Wait By Duration activity on Monday at 9:30 AM. The wait duration is observed, which equates to Thursday at 9:30 AM. The wait then ends on the next instance of 9:00 AM, which is Friday at 9:00 AM, at which point the contact proceeds to the next activity.

#### See Also

- [Configure a Wait by Attribute Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_wait_for_a_date_based_on_an_attribute_value.htm&release=264.0.0&type=5 "Follow these steps to configure a Wait by Attribute activity in Journey Builder.")
- [Configure a Wait Until Date Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_wait_until_a_specific_date.htm&release=264.0.0&type=5 "Follow these steps to configure a Wait Until Date activity in Journey Builder.")