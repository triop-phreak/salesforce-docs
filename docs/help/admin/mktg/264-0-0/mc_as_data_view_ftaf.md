---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25fd0da5f689ffc973700b5a7a65e18ca4624652d44d16c47bdd7e5614bc6d61
title: "Data View: FTAF"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_data_view_ftaf.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_data_view_ftaf.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5492a81d206b04421697202c8747fef04e63c8d725a0224dc88b451ef39c43ec
description: To view data about messages that were forwarded to friends, query the _FTAF data view in Automation Studio. Forward data is retained for six months.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Data View: FTAF

To view data about messages that were forwarded to friends, query the \_FTAF data view in Automation Studio. Forward data is retained for six months.

Dates and times are stored in Central Standard Time. Daylight Savings Time isn’t observed. To view time-related data in your time zone, set time zone user preferences.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note When profile attributes are created in Enterprise 2.0 accounts, new columns are added to the \_EnterpriseAttribute table. Data view queries in Enterprise 2.0 accounts can return results from profile attribute columns in addition to the columns listed here.

    
| Name | Description | DataType | Data Extension Data Type | Nullable |
| --- | --- | --- | --- | --- |
| AccountID | Your account ID number | int | Number |   |
| OYBAccountID | The account ID number for any related On-Your-Behalf accounts and applies to enterprise accounts only. | int | Number | X |
| JobID | The job ID number for the email send | int | Number |   |
| ListID | The list ID number for the list used in the send | int | Number |   |
| BatchID | The batch ID number for any batches used in the send | int | Number |   |
| SubscriberID | The subscriber ID for the affected subscriber. This number represents the unique ID for each subscriber record. | int | Number |   |
| SubscriberKey | The subscriber key for the affected subscriber | nvarchar(254) | Text |   |
| TransactionTime | The date the forward took place | datetime | Date |   |
| Domain | The domain at which the forward occurred | varchar(128) | Text |   |
| IsUnique | Whether the event is unique or repeated | bit | Boolean |   |
| TriggererSendDefinitionObjectID | The object ID for the triggered send definition | uniqueidentifier | Text | X |
| TriggeredSendCustomerKey | The customer key for the triggered send | varchar(36) | Text | X |