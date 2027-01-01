---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5d2bc03557743c4b09069a3a34f26d763f9a55b383270981625cebdb7af497c
title: "Data View: Sent"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_data_view_sent.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_data_view_sent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fd157b0a28b01b6aa6d0668e817897ebe796e825568d9ada2d326286cb8ea14
description: View the subscribers you sent emails to by querying the _Sent data view.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Data View: Sent

View the subscribers you sent emails to by querying the `_Sent` data view.

## Considerations

- You can query only records from the last six months.
- Dates and times are stored in Central Standard Time. Daylight Savings Time isn’t observed.
- The `_Sent` data view doesn’t update in real-time. It can take several minutes or multiple sends before new messages are available.
- You can’t view data for a deleted subscriber.

## Columns

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note When you create profile attributes in Enterprise 2.0 accounts, Marketing Cloud Engagement adds new columns to the `_EnterpriseAttribute` table. Data view queries in Enterprise 2.0 accounts can return results from both profile attribute columns and the columns listed in this table.

    
| Name | Description | Data Type | Data Extension Data Type | Nullable |
| --- | --- | --- | --- | --- |
| AccountID | Your account ID number. | int | Number | No |
| BatchID | The batch ID number for any batches used in the send. | int | Number | No |
| Domain | The domain at which the send occurred. | varchar(128) | Text | No |
| EventDate | The date the send took place. | datetime | Date | No |
| JobID | The job ID number for the email send. | int | Number | No |
| ListID | The list ID number for the list used in the send. | int | Number | No |
| OYBAccountID | The account ID number for any related On-Your-Behalf accounts. This field applies to enterprise accounts only. | int | Number | Yes |
| SubscriberID | The subscriber ID for the affected subscriber. This number represents the unique ID for each subscriber record. | int | Number | No |
| SubscriberKey | The subscriber key for the affected subscriber. | nvarchar(254) | Text | No |
| TriggeredSendCustomerKey | The customer key for the triggered send. | varchar(36) | Text | Yes |
| TriggererSendDefinitionObjectID | The object ID for the triggered send definition. | varchar(36) | Text | Yes |