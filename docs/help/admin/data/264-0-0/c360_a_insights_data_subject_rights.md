---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77618ac0321c5cdcc2540ffcb45801fa4c846f78db3ff8d48eb7b9a17f29e9d2
title: Customer Data Subject Rights in Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_insights_data_subject_rights.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_insights_data_subject_rights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba452c42fe4d08998f90ffcf6372cd0dadceffab0921214bb12b1642471fe870
description: A customer’s data subject rights relate to the storage and use of their personal data. When an insight uses the individual data model object (DMO), Data 360 automatically applies your customers’ data subject rights requests to the insight output.
products:
  - Data 360
release: "264"
---
# Customer Data Subject Rights in Insights

A customer’s data subject rights relate to the storage and use of their personal data. When an insight uses the individual data model object (DMO), Data 360 automatically applies your customers’ data subject rights requests to the insight output.

Submit all data subject rights requests using the Salesforce Consent API. You can request restriction of processing for common General Data Protection Regulation (GDPR) scenarios, such as data deletion. For more information, see [Data Subject Rights](https://help.salesforce.com/s/articleView?id=data.c360_a_data_subject_rights.htm&release=264.0.0&type=5 "A customer’s data subject rights, such as those granted to them by the European Union’s General Data Protection Regulation (GDPR), relate to the storage and usage of their personal data. Data 360 offers tools to support your consumer’s data subject rights in alignment with various data protection and privacy regulations.").

To make sure that data subject rights are applied to your insights, map your personal data to the individual DMO. Insights that use DMOs other than the individual DMO don’t have any automatic data subject rights checks. See [Impact of Data Modeling on Data Subject Rights Requests](https://help.salesforce.com/s/articleView?id=data.c360_a_data_modeling_impact_on_dsr_requests.htm&release=264.0.0&type=5 "Learn more about how Data Modeling impacts your Data Subject Rights Requests in Data 360.").

Based on the data sent through the Consent API, each insight type handles data subject rights requests as described in this table.

Data Subject Rights Handling by Insight Type  
| Insight Type | Data Subject Rights Handling |
| --- | --- |
| Calculated insight | The calculated insight job automatically removes individuals with a data subject rights request from the output each time it runs. |
| Streaming insight | Because a streaming insight processes data continuously and doesn’t recompute past windows, a data subject rights request is applied only to future window processing. Individuals with a data subject rights request aren’t removed from window data that’s already aggregated. |
| Real-time insight | Data subject rights requests aren’t referenced during per-event processing. A companion batch calculated insight performs the check, and the results are applied on the next scheduled real-time data graph refresh. |

## Calculated Insights

When a calculated insight definition uses the individual DMO, the calculated insight job automatically removes individuals with a data subject rights request from the calculated insight object output each time it runs.

## Streaming Insights

When a streaming insight definition uses the individual DMO, the streaming insight applies data subject rights requests to future window processing only. Because a streaming insight processes data continuously and doesn’t recompute past windows, an individual with a data subject rights request isn’t removed from window data that’s already aggregated.

## Real-Time Insights

Real-time insights don’t reference data subject rights requests during per-event processing. Instead, each real-time insight has a companion batch calculated insight that performs the data subject rights check. On the next scheduled real-time data graph refresh, the real-time insight metrics and dimensions are updated to reflect the check.

Because the check is applied on a scheduled refresh rather than during event processing, an individual with a recent data subject rights request can still appear in real-time insight results until the next real-time data graph refresh.

#### See Also

- [_Salesforce Help_: Data Subject Rights](https://help.salesforce.com/s/articleView?id=data.c360_a_data_subject_rights.htm&release=264.0.0&type=5 "A customer’s data subject rights, such as those granted to them by the European Union’s General Data Protection Regulation (GDPR), relate to the storage and usage of their personal data. Data 360 offers tools to support your consumer’s data subject rights in alignment with various data protection and privacy regulations.")
- [_Salesforce Help_: Impact of Data Modeling on Data Subject Rights Requests](https://help.salesforce.com/s/articleView?id=data.c360_a_data_modeling_impact_on_dsr_requests.htm&release=264.0.0&type=5 "Learn more about how Data Modeling impacts your Data Subject Rights Requests in Data 360.")