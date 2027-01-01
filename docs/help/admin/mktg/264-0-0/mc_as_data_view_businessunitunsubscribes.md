---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7ea3d98c7f6cb619655674d37de244f8c8b23a9620f1156fa93c389a1bb666e
title: "Data View: BusinessUnitUnsubscribes"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_data_view_businessunitunsubscribes.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_data_view_businessunitunsubscribes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc3ff9c21707b3987e9cec8a84481ce27fec81ea58070aae5def759f984f185c
description: To find unsubscribe data for subscribers in your account at the enterprise level, query the _BusinessUnitUnsubscribes data view in Automation Studio. You can run this data view on the parent account only and not on child business units.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Data View: BusinessUnitUnsubscribes

To find unsubscribe data for subscribers in your account at the enterprise level, query the \_BusinessUnitUnsubscribes data view in Automation Studio. You can run this data view on the parent account only and not on child business units.

Dates and times are stored in Central Standard Time. Daylight Savings Time isn’t observed. To view time-related data in your time zone, set time zone user preferences.

## Columns

SubscriberID and SubscriberKey columns are indexed.

    
| Name | Description | DataType | Data Extension Data Type | Nullable |
| --- | --- | --- | --- | --- |
| BusinessUnitID | The Account ID for the Business Unit (BU). | bigint | Number |   |
| SubscriberID | The subscriber ID for the affected subscriber. This number represents the unique ID for each subscriber record. | bigint | Number |   |
| SubscriberKey | A potential alternate identifier for subscribers. Defaults to the value of Email Address. | varchar(254) | Text |   |
| UnsubDateUTC | The date the subscriber unsubscribed from messages sent by BU. | smalldatetime | Date | X |
| UnsubReason | The reason listed is a custom value configured by your administrator. | varchar(100) | Text | X |