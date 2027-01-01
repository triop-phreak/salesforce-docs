---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c7bc76b083d634ba5e2814deb5d560910f9a38d38d411da0bc46b41ea8de1ef
title: Data Extension Limits and Guidelines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_limits_data_extensions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_limits_data_extensions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6742390df5ef9862eb898a60f0183d697a7a93899c474a944cdab57b966ffa52
description: The size, structure, and number of data extensions and contact attributes data can impact their performance. To optimize the performance of your data extensions and contact attributes, stay within recommended ranges.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Data Extension Limits and Guidelines

The size, structure, and number of data extensions and contact attributes data can impact their performance. To optimize the performance of your data extensions and contact attributes, stay within recommended ranges.

## Guidelines by Entity Type

For each data element, this table shows an approximate range for each of these performance categories.

These values are guidelines for best performance, not hard limits. If your account falls into the Aggressive or Extreme categories for one or more entity types but you don’t experience any performance issues, then you aren’t required to make any changes.

- **Efficient**: The optimum range for time-sensitive imports and high performance.
- **Typical**: High performance for general use.
- **Aggressive**: Values in this range can impact performance.
- **Extreme**: Values in this range are likely to degrade performance.

    
| Entity | Efficient | Typical | Aggressive | Extreme |
| --- | --- | --- | --- | --- |
| Number of sendable data extensions | Fewer than 1,000 | 1,000–4,999 | 5,000–9,999 | 10,000 or more |
| Number of columns, fields, or attributes | Fewer than 30 | 30–75 | 76–150 | 151 or more |
| Number of fields with high character limits | 0 | 1–2 | 3–4 | 5 or more |
| Number of rows | Fewer than 10 million | 10 million–100 million | 100 million–1 billion | More than 1 billion |

If your account experiences performance issues, consider these solutions:

- Delete unused data extension or contact attribute fields.
- Split up fields across several data extensions, rather than creating one large data extension. Then, connect multiple related data extensions in [Contact Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_link_data_extensions_1.htm&language=en_US) or [Email Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_es_create_data_relationship.htm&language=en_US).
- Delete older data from data extensions. For example, [implement a data retention policy](https://help.salesforce.com/s/articleView?id=mktg.mc_es_manage_de_policies.htm&language=en_US) to delete rows when they reach a certain age. You can also [use SOAP API to delete specific rows](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/deleting_a_row_from_a_data_extension_via_the_web_service_api.html).
- Reduce the number of text fields that have a high character limit. To implement this solution, add a column to the data extension with a smaller character limit. Next, [use a query](https://help.salesforce.com/s/articleView?id=mktg.mc_as_using_the_query_activity.htm&language=en_US) to move data from the older column to the newer one. Finally, delete the older column.
- Move the data from large data extensions into an archive. To implement this solution, click the Clear Records button in the data extension to move the data to the Recycle Bin. Next, from the Recycle Bin, click Restore to move the cleared data to a new data extension. The new data extension acts as an archive. Delete the archived data extension when you no longer need the data. See [Manage Data Extension Records](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_data_extensions_manage_records.htm&language=en_US).
- Mark any data extensions that are no longer used for sending email messages as not sendable. See [Manage Data Extensions](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_data_extensions_manage.htm&language=en_US).
- For data extensions that aren't needed, you can modify their data retention policy to delete them when the retention period expires. See [Enable and Modify Data Extension Retention Policies](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_manage_data_retention_policy.htm&language=en_US).