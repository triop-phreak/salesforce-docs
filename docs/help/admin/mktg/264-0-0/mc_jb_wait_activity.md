---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d721294cae6af49d2ae8acf1e610ab25d892732fd5335df8e97df73ada23158e
title: Wait Activities in Journey Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_wait_activity.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_wait_activity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00b24ef4720c70554142b6c88eeb760875ef256d7d89cdc0d6ad130685be6f5f
description: To manage the timing of messages in Journey Builder, add wait activities. A wait activity holds customers between activities for a specified amount of time before they move to the next activity. During wait activities, Journey Builder evaluates customers to see if they met a goal, reached criteria for a decision split, or engaged with a message.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Wait Activities in Journey Builder

To manage the timing of messages in Journey Builder, add wait activities. A wait activity holds customers between activities for a specified amount of time before they move to the next activity. During wait activities, Journey Builder evaluates customers to see if they met a goal, reached criteria for a decision split, or engaged with a message.

Here are some things to keep in mind when you use wait activities.

- Plan the timing of waits based on your content and the message cadence expectations that you want to set.
- Determine the best time of day to reach your customers and an optimal wait duration.
- Avoid waits that are shorter than 1 hour, except when testing a journey.
- Avoid unnecessary waits, especially at the beginning of a journey.
- Don't place two wait activities next to each other on the canvas.
- If a wait activity at the end of a journey is 3 minutes or less, it’s ignored unless the journey contains a Goal activity.
- An asterisk next to a time zones in the picklist indicates that the time zone observes Daylights Savings Time (DST).

## Wait by Duration

Use the Wait by Duration activity to provide a consistent experience for all contacts processing through a journey. A wait ends after a specified amount of time elapses. The default duration is 1 day. To change the duration, add an expiration time and a time zone. When a contact reaches the activity, the expiration date and time of the wait duration begins at the time the contact entered. A contact who reaches this activity after the specified end time remains in the activity until the following day at the configured end time.

## Wait Until Date

Use the Wait Until Date activity to hold contacts until the day and time that you configure. After the wait expires, the contact immediately proceeds to the next activity. If the contact reaches the activity after the date, the contact immediately proceeds to the next activity.

## Wait by Attribute

Use the Wait by Attribute activity to hold contacts until the day and time value stored in a contact’s date-based attribute that you select. If the specified day and time passes before the contact reaches the wait activity, or if the attribute value is missing, the contact immediately proceeds to the next activity.

## Wait Until Chat Response

Use the Wait Until Chat Response activity to hold contacts until they respond to an outbound message or the maximum configured wait time expires. If a contact doesn’t respond with a keyword before the maximum wait time expires, they exit the wait activity and continue along the no response journey path.

## Wait Until API Event

Use the Wait Until API Event activity to allow an external event to trigger an action mid-journey. Configure the activity to hold contacts until an event, such as a purchase, occurs before moving to the next activity in a journey. You can also create customized experiences for contacts who don’t take the specified action within a defined timeframe.

## Evaluate Goal and Exit Criteria During Wait Activities

If you configure a goal for the journey, Journey Builder evaluates each contact daily while they’re held by the wait activity. If the contact meets the goal while in the wait and the exit option is selected for the goal, the contact exits the journey. If the goal’s exit option isn’t selected, the contact proceeds to the next activity when the wait expires. When you configure a goal and exit criteria, contacts are evaluated against both criteria when the wait expires. If a contact meets the goal and the exit criteria, the goal is evaluated first. This order of operations ensures that if the contact met the goal during the wait, the journey records goal statistics accurately.

- **[Journey Builder Last Wait Recommendations](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_last_wait_recommendations.htm&release=264.0.0&type=5)**  
    For better journey management and orchestration, we removed the final wait requirement as of the Summer ’25 release. Journeys created after the Summer ’25 release no longer include a final wait activity by default.
- **[Configure a Wait by Duration Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_wait_for_a_period_of_time.htm&release=264.0.0&type=5)**  
    Follow these steps to configure a Wait by Duration Activity in Journey Builder.
- **[Configure a Wait Until Date Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_wait_until_a_specific_date.htm&release=264.0.0&type=5)**  
    Follow these steps to configure a Wait Until Date activity in Journey Builder.
- **[Configure a Wait by Attribute Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_wait_for_a_date_based_on_an_attribute_value.htm&release=264.0.0&type=5)**  
    Follow these steps to configure a Wait by Attribute activity in Journey Builder.
- **[Configure a Wait Until Chat Response Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_wait_until_chat_response.htm&release=264.0.0&type=5)**  
    Follow these steps to configure a Wait Until Chat Response activity in Journey Builder.
- **[Configure a Wait Until API Event Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_wait_until_api_event.htm&release=264.0.0&type=5)**  
    Follow these steps to configure a Wait Until API Event activity in Journey Builder. This feature uses the same API events configured for journey entry events.
- **[Configure a Wait Until Push Event Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_wait_until_push_eng.htm&release=264.0.0&type=5)**  
    Orchestrate a journey and react in real time based on whether the contact opens a push notification within a certain period. If the engagement doesn’t occur within the predefined time, you can send the contact on an alternate path.
- **[Configure a Wait Until In-App Engagement Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_wait_until_inapp_eng.htm&release=264.0.0&type=5)**  
    Orchestrate a journey and react in real time based on whether the contact interacts with an in-app message within a certain period. If the engagement doesn’t occur within the predefined time, you can send the contact on an alternate path.

#### See Also

- [Configure a Wait Until Chat Response Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_wait_until_chat_response.htm&release=264.0.0&type=5 "Follow these steps to configure a Wait Until Chat Response activity in Journey Builder.")
- [Create a WhatsApp Session Transfer Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_whatsapp_session_transfer_activity.htm&release=264.0.0&type=5 "Transfer a WhatsApp conversation initiated in a Marketing Cloud Engagement interaction to a Service Cloud interaction. The information passed as part of the transfer includes conversation history, journey data, the recipient’s WhatsApp number, and the cross-cloud WhatsApp phone number.")