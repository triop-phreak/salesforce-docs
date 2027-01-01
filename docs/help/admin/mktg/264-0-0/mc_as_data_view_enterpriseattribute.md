---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b72088afd3307ab6cd7ef5ac8f37fbeb732c1ba7dfff6ac70879eee8b1c3bb5
title: "Data View: EnterpriseAttribute"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_data_view_enterpriseattribute.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_data_view_enterpriseattribute.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07faa5303688e1ff16fac5e6d373231ce8aed8177cdda50b1f4fff003c50083e
description: To view your subscribers and their profile attributes, query the _EnterpriseAttribute data view in Automation Studio.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Data View: EnterpriseAttribute

To view your subscribers and their profile attributes, query the \_EnterpriseAttribute data view in Automation Studio.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note This data view is for Enterprise 2.0 clients only. When profile attributes are created in Enterprise 2.0 accounts, new columns are added to the \_EnterpriseAttribute table. Data view queries in Enterprise 2.0 accounts can return results from profile attribute columns in addition to the columns listed here.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note This data view is only available in the Parent account and can't be used in a child business unit.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note Preference attributes, such as HTML Email, aren't available in this data view

## Columns

The \_subscriberID field is an indexed field.

    
| Name | Description | DataType | Data Extension Data Type | Nullable |
| --- | --- | --- | --- | --- |
| \_SubscriberID | The subscriber ID for the affected subscriber. This number represents the unique ID for each subscriber record stored. | bigint | Number |   |