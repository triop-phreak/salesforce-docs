---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93f02d704282c76ac6e3472e47be51eaa1b34f57c84eddec767643038ee829fc
title: Life Event Updates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_life_event_updates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_life_event_updates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13d157d7dccf4744dbbe594cbcd883d9770c3c171eba85480037b730fca5365d
description: Use the Life Event Updates Data Processing Engine Template to get a list of customer life event updates for the last three months.
products:
  - Insurance
release: "264"
---
# Life Event Updates

Use the Life Event Updates Data Processing Engine Template to get a list of customer life event updates for the last three months.

The Life Event Updates Data Processing Engine template includes these key nodes:

  
| Node Name | Node Type | Description |
| --- | --- | --- |
| Insurance Policies | Data Source | The data source for insurance policies. |
| Life Events | Data Source | The data source for life events. |
| Accounts | Data Source | The data source for accounts. |
| Event Date | Filter | Filters events that are older than three months. |
| Life Event Updates | Writeback Object | The dataset containing the list of life events from the last three months. |
| Accounts with Events and Policies | Join | Joins the account details for policies and events. |
| Accounts and Policies | Join | Joins insurance policies' details with accounts. |
| Dependents and Properties | Join | Adds number of assets and dependents to the dataset. |
| Months Since Event | Formula | Calculates the number of months between the creation date and the current date. |
| Total Premium | Groups And Aggregate | Calculates the total premium amount received from an account. |