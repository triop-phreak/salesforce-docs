---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b69cb95d0d242e9dace9b452f589d32807c8c55b4a9d5813ba6ed9cbbcd8a8d
title: "Data View: Unsubscribe"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_data_view_unsubscribe.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_data_view_unsubscribe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42d2ba5ecedfc57e815ad4c8a17542d2e673e0bd68f1cc3e1c73a8e33981aa85
description: To find unsubscribes related to your email sends, query the _Unsubscribe data view in Automation Studio.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Data View: Unsubscribe

To find unsubscribes related to your email sends, query the \_Unsubscribe data view in Automation Studio.

To view all unsubscribe data, use the [StatusChanges](https://help.salesforce.com/s/articleView?id=mktg.mc_as_statuschanges.htm&release=264.0.0&type=5 "The StatusChanges file shows instances of change in a subscriber's status. Only data from the most recent six months is available.") extract. Records dating back six months from the day the query runs are available.

Dates and times are stored in Central Standard Time. Daylight Savings Time isn’t observed. To view time-related data in your time zone, set time zone user preferences.

When subscribers mark Marketing Cloud emails as spam or file a complaint, the system processes their response and marks them as unsubscribed, reflecting this change in the data view. For more information, see [ISP Feedback Loops for Marketing Cloud](https://help.salesforce.com/s/articleView?id=000380562&type=1&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note When profile attributes are created in Enterprise 2.0 accounts, new columns are added to the \_EnterpriseAttribute table. Data view queries in Enterprise 2.0 accounts can return results from profile attribute columns in addition to the columns listed here.

## Columns

    
| Name | Description | DataType | Data Extension Data Type | Nullable |
| --- | --- | --- | --- | --- |
| AccountID | Your account ID number | int | Number |   |
| OYBAccountID | The account ID number for any related On-Your-Behalf accounts. This field applies to enterprise accounts only. | int | Number | x |
| JobID | The job ID number for the email send | bigint | Number |   |
| ListID | The list ID number for the list used in the send | int | Number |   |
| BatchID | The batch ID number for any batches used in the send | bigint | Number |   |
| SubscriberID | The subscriber ID for the affected subscriber. This number represents the unique ID for each subscriber record. | int | Number |   |
| SubscriberKey | The subscriber key for the affected subscriber | nvarchar(254) | Text |   |
| EventDate | The date the unsubscribe took place | datetime | Date |   |
| IsUnique | Whether the event is unique or repeated | bit | Boolean |   |
| Domain | The domain at which the unsubscribe occurred | varchar(128) | Text |   |