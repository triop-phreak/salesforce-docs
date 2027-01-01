---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25228116c761513f22e28ea70ce7f3d309b577e7776614fc515fc92b0e75d053
title: Subscriber Key
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_subscriber_key.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_subscriber_key.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba27ff5fe39d7245cb0236fc0abbd62dbf79ec2bdc9578a253c74fba94f4286d
description: A subscriber key is a text field that contains a value that uniquely identifies a subscriber in your Marketing Cloud Engagement account. Marketing Cloud Connect for Marketing Cloud Engagement uses the subscriber key to identify the Sales or Service Cloud record associated with the tracking data returned from Engagement.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Subscriber Key

A subscriber key is a text field that contains a value that uniquely identifies a subscriber in your Marketing Cloud Engagement account. Marketing Cloud Connect for Marketing Cloud Engagement uses the subscriber key to identify the Sales or Service Cloud record associated with the tracking data returned from Engagement.

The Contact ID, Lead ID, and User ID are converted into the 18-digit subscriber key that is stored in Engagement during sends. These IDs must be included when sending to reports, campaigns, or Salesforce data extensions through Marketing Cloud Connect.

## Best Practices for Sending from Multiple Clouds

- Send to a Sales or Service Cloud report, campaign, or Salesforce data extension when sending through Marketing Cloud Connect.
- If manually importing Sales or Service Cloud data files into Engagement, create a custom formula field for Contact and Lead records to generate an 18-digit ID based on the Contact ID, Lead ID, or User ID. Use a text field and input "CASESAFEID(Id)" as the formula, with the Contact or Lead ID in parentheses. When exporting data out of Sales or Service Cloud to import into Marketing Cloud, include this value to use as the subscriber key.
- Send only from a single cloud for each subscriber. For example, use Sales Cloud to send to subscribers who exist first as a contact or lead. Use Engagement to send to subscribers who didn’t originate in Sales Cloud.
- If you want to send to the same recipients from both Engagement and Sales or Service Cloud, implement extra measures to manage subscriptions across clouds. Contact your Engagement account executive for further assistance.

#### See Also

- [Subscriber Key in Marketing Cloud](https://help.salesforce.com/s/articleView?id=mktg.mc_es_subscriber_key.htm&language=en_US)