---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93a050110d40b9ea4a7338c8e19d842343fad7775b6d533831990ef3b6ad8d1b
title: Spam Complaints
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_spam_complaints.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_spam_complaints.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5685d177c48343ad6651584b5a1a043d211f27c2e261ae64b59b0e6d8c7e0ce5
description: The Extract Spam Complaints extract file shows subscriber, list, and domain data, including sendID and date, for subscribers who received an email and reported it as spam.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Spam Complaints

The Extract Spam Complaints extract file shows subscriber, list, and domain data, including sendID and date, for subscribers who received an email and reported it as spam.

## Output Types

- .csv
- .txt
- .xml

## Columns

Spam Complaints     
| Name | Description | Possible Values | Data Type | Character Length |
| --- | --- | --- | --- | --- |
| ClientID | System account identifier associated with an attribute set | \-2^63 (-9,223,372,036,854,775,808) to 2^63-1 (9,223,372,036,854,775,807) | Number | Maximum length - big integer |
| SendID or JobID | Identifier associated to an email send |   | Number | Maximum length - big integer |
| SubscriberKey | Customer-specified unique identifier for a subscriber associated with an attribute set. The default value is the same as EmailAddress. |   | String | 254 |
| EmailAddress | Subscriber email address identifier associated with attribute set |   | String | 254 |
| SubscriberID | System-generated unique identifier for a subscriber associated with an attribute set. SubscriberID relates to the Subscribers file’s SubscriberIDcolumn. |   | Number | Maximum length - big integer |
| ListID | Identifier for the list the job sent to |   | Number | Maximum length - big integer |
| EventDate | Date the spam complaint event occurred |   | Datetime |   |
| EventType | Identifier for the event type | SpamComplaint | String | 6 |
| BatchID | Unique identifier for individual URL in the send |   | Number | Maximum length - big integer |
| TriggeredSendExternalKey | External key associated to a triggered send definition if the complaint resulted from a triggered send request |   | String | 100 |
| Domain | Recipient’s email address domain |   | String | 100 |