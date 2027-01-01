---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6ddbec45c25db98c420af488c14c55aca9816533262598931d67d8b68297251
title: Clicks and Opens Behavior
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_clicks_and_opens_behavior.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_clicks_and_opens_behavior.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c53c1381cf5f9664b0a7cca43c0157dbe38478b0d2fce9d2457ebe186f12703
description: Marketing Cloud Engagement tracks details about email engagement, such as when a message was opened or when a link was clicked. Click and open events are always related to the original subscriber in a send. Email Studio records all events that occur, as there are no clear indicators whether opens are from a human or a bot program. So if an email is shared, opens or clicks that occur show in tracking or reports as belonging to the original subscriber.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Clicks and Opens Behavior

Marketing Cloud Engagement tracks details about email engagement, such as when a message was opened or when a link was clicked. Click and open events are always related to the original subscriber in a send. Email Studio records all events that occur, as there are no clear indicators whether opens are from a human or a bot program. So if an email is shared, opens or clicks that occur show in tracking or reports as belonging to the original subscriber.

For recorded data, an extra parameter for a unique open and click limits the subscriber to having a single unique open and a single unique click.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_example.png)

Example Person A receives an email from Marketing Cloud Engagement, opens the email, and clicks a single link. The engagement displays in tracking as a single open and a single click. After this subscriber forwards the email to a friend, Person B opens and clicks within the email. Tracking shows two opens, one unique, and two clicks, one unique, in tracking for Person A's subscriber record.

## Non-Subscriber Activity

All activities, including activities initiated by processes or systems, are recorded to the original subscriber. For example, a virus scan from an internet service provider follows each link in an email to check for security risks. The act of following these links registers as a click event on behalf of the subscriber. These non-subscriber initiated activities count towards the tracking aggregate totals for the original subscriber.

Reports sometimes show that a subscriber has no open activities but several click activities. There are three common scenarios that cause this behavior.

- Recipient Email Client Settings: The recipient’s email client doesn’t load images. Because open tracking depends on an image being loaded, Email Studio doesn’t record an open activity. The recipient can still click links within the message, which results in the report having a higher click rate than open rate.
- Spam and Virus Scanners: A virus scan by an ISP followed links in the email before the subscriber opened it. Virus scans crawl the message and click the links. This event doesn’t register as an open, as they often don’t load images as part of this process. This external change can have a different scale of impact depending on the audience of the send. These changes are external in nature and out of our control. Email Studio continues to record all opens and clicks, regardless of the initiator of the action. Identifying domains where your messages are crawled for this behavior and segmenting those domains out of a send can protect your engagement metrics for the campaign from being skewed.
- Recipient Shared Message on Social Media: Recipients share links from the message on social media and other users click those links. Sharing on social media results in skewed open and click tracking data.