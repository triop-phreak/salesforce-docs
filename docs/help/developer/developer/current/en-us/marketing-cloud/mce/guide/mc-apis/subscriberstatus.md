---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69e3e7461669ccadb4cc865131dfb387b435f44bd66e6367bfe6475bb6fd20e3
title: SubscriberStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/subscriberstatus.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/subscriberstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0bcc906722b7a03a5135cc52dc7aec19a6503d40dd7203c23959a721e70a592a
products:
  - Marketing Cloud Engagement
---
# SubscriberStatus

The SubscriberStatus object specifies the status of a subscriber.

You can continue to send emails to a subscriber with a Bounced status until the subscriber changes to a Held status.

If a subscriber is being retrieved from a list, a Deleted status indicates that they have been deleted from the list. If a subscriber is being retrieved from the system and not a particular list, a Deleted status indicates that they have been deleted from the system.

## Properties

| Name           | Data Type   | Description                                                                                                                                                                                             |
| -------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Active`       | Enumeration | Indicates a subscriber can be sent emails. Allow a TriggeredSendDefinition to receive and send TriggeredSends.                                                                                          |
| `Bounced`      | Enumeration | Specifies if email to a subscriber has returned with a bounce notification.                                                                                                                             |
| `Deleted`      | Enumeration | SubscriberStatus: The subscriber has been deleted. TriggeredSendStatusEnum: SendDefinitionStatusEnum:                                                                                                   |
| `Held`         | Enumeration | Specifies if a subscriber has a status of held. The triggered send is held if three or more sequential message attempts bounced and the first and last sequential bounces were more than 14 days apart. |
| `Unsubscribed` | Enumeration | Indicates a subscriber has unsubscribed from a list.                                                                                                                                                    |
