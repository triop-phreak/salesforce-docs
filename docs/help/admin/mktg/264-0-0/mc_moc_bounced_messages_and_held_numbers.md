---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 748fe9d92d5922a8a1338ec858330399a9260a74880003cd6a21aeef30b3b2f4
title: Bounced Messages and Held Numbers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_moc_bounced_messages_and_held_numbers.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_moc_bounced_messages_and_held_numbers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70053ae4256673d1cdf6ba9287caecd0d4a0077029d6a8217e5a07bdaac2cc9f
description: MobileConnect logs a message send as a bounce when it receives a report from the aggregator that the message send failed.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Bounced Messages and Held Numbers

MobileConnect logs a message send as a bounce when it receives a report from the aggregator that the message send failed.

MobileConnect sends all SMS and MMS messages to an aggregator, which distributes the messages to its mobile networks. Mobile networks include networks maintained by the large wireless providers. The aggregator then notifies MobileConnect when it delivers or fails to deliver a message.

MobileConnect logs a message send as a bounce when it receives a report from the aggregator that the message send failed. Bounces can occur for several reasons, such as:

- An incorrect or out-of-service mobile number
- An inoperable or powered-down mobile device
- A mobile device roaming outside of the assigned service area
- An error between the aggregator and the mobile carrier

MobileConnect changes the status of a mobile number to held when two messages bounce more than 30 days apart with no successful message delivery in between. Even if many bounces occur between day one and day 31, the mobile number status isn’t changed to held until another bounce occurs on day 31 or later. If a message send is successful before day 31, the bounce count resets to zero.

MobileConnect doesn’t attempt to deliver a message to a held mobile number until it receives notification that at least one of the previously sent messages delivered successfully.

The MobileNumber is automatically removed from the held List when a message is sent to the short or long code from the handset or when a message is delivered successfully to the handset.

- **[Disable Bounce Logic and Clear Held Numbers in MobileConnect](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_disable_bounce_logic.htm&release=264.0.0&type=5)**  
    You can disable or enable bounce logic, clear numbers from your held list, and view how many numbers are on the held list. Disabling bounce logic prevents bounced numbers from being added to a held list. Clearing the held list allows you to resume sending to contacts whose numbers bounced twice in more than 30 days.