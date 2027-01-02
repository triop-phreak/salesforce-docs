---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4d0f52f851351be845004cf244c7a918335204ce286e2cf92647effcfb53bb5
title: Transactional Messaging API Activities
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/transactional-messaging-activities.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/transactional-messaging-activities.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f785cfaeb0194be7431b1550a7d04d115a4b62e471bf7f32373aa44fd1ac5f3d
products:
  - Marketing Cloud Engagement
---
# Transactional Messaging API Activities

When you send a message using the Transactional Messaging API, it goes through these steps.

1.  Your system sends a transactional message using the Marketing Cloud Engagement Transactional Messaging API.
2.  Information from the API request is applied to the transactional message definition. This step personalizes the message per recipient, assigns recipients to a contact list, and saves request parameters to a data extension, if used.
3.  The Event Notification Service sends the status of the message via a webhook to another system.

![A chart that displays the steps that a transactional message goes through. The flowchart begins by showing a message being sent from REST API. Marketing Cloud Engagement retrieves personalization content applies it to the message. The message is then sent to the subscriber’s inbox, while the response data is sent to the sender’s webhook URL.](https://developer.salesforce.com/media/images/transactional-messaging-activities.png)
