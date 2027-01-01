---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5fe73f4e39ee9f14e6a612741f572e27ae4015d748c3a78a802bf8cfca13612e
title: "Data View: Complaint"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_data_view_complaint.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_data_view_complaint.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f658ab4c09011b974099dbcdac3cf135c55755381d1b21ae81501ae9fa415b64
description: To view complaint data for emails sent from your account, query the _Complaint data view in Automation Studio. Complaint data is retained for six months.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Data View: Complaint

To view complaint data for emails sent from your account, query the \_Complaint data view in Automation Studio. Complaint data is retained for six months.

Dates and times are stored in Central Standard Time. Daylight Savings Time isn’t observed. To view time-related data in your time zone, set time zone user preferences.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note When profile attributes are created in Enterprise 2.0 accounts, new columns are added to the \_EnterpriseAttribute table. Data view queries in Enterprise 2.0 accounts can return results from profile attribute columns in addition to the columns listed here.

## Columns

    
| Name | Description | DataType | Data Extension Data Type | Nullable |
| --- | --- | --- | --- | --- |
| AccountID | Your account ID number | int | Number |   |
| OYBAccountID | The account ID number for any related On-Your-Behalf (OYB) accounts. This field applies to enterprise accounts only. | int | Number | X |
| JobID | The job ID number for the email send | bigint | Number |   |
| ListID | The list ID number for the list used in the send | int | Number |   |
| BatchID | The batch ID number for any batches used in the send | bigint | Number |   |
| SubscriberID | The subscriber ID for the affected subscriber. This number represents the unique ID for each subscriber record. | int | Number |   |
| SubscriberKey | The subscriber key for the affected subscriber | nvarchar(254) | Text |   |
| EventDate | The date the complaint took place | datetime | Date |   |
| IsUnique | Whether the event is unique or repeated | bit | Boolean |   |
| Domain | The domain at which the complaint occurred | varchar(128) | Text |   |