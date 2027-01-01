---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03276e5a7ff990622067d96028ac5f14b8b7fa58f198615fe81d3922f06bc6dc
title: Data Filter Definition for Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_data_filter_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_data_filter_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42b3df67344aba3422c8cbd8bea12806090b56f467271ec516251021925c8a9b
description: You can create a data filter definition on the Subscribers tab in Email Studio. Choose whether to create a filter that segments a subscriber list or a data extension.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Data Filter Definition for Marketing Cloud Engagement

You can create a data filter definition on the Subscribers tab in Email Studio. Choose whether to create a filter that segments a subscriber list or a data extension.

If you choose to create a data filter to segment a subscriber list, use any combination of the following types of information. The chosen types determine whether the subscriber satisfies these conditions:

- Profile attributes
- Preference attributes, except the HTML email preference
- Measures you create and predefined measures

You don’t have to specify a subscriber list in the filter definition. You can associate the same data filter to multiple different lists using different filter activities or groups.

If you choose to create a data filter to segment a data extension, you use the field columns in the data extension. Those field columns determine whether the record satisfies the conditions. Because different data extensions can have different field columns, specify the data extension to segment when you create the data filter.

When you create a filter, you create conditions that the system evaluates against for each subscriber or data extension row. The conditions determine whether it qualifies for the segment. You can select one of these parameters for each condition:

- The profile attribute, field column, or measure to evaluate
- The operator to use to compare the values
- The value to compare against

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_example.png)

Example You can create a condition where:

- The profile attribute is AGE
- The operator is IS GREATER THAN
- The value is 17

When you segment a subscriber list against this condition, only subscribers whose age is 18 or older satisfies the condition. It’s added to the segment. You can put multiple conditions together in a grouping using an AND or OR operator.

You can also put multiple groupings together into an outer grouping that uses an AND or OR operator. When you use the OR operator, a subscriber or row that meets one or more of the conditions satisfies the grouping. When you use the AND operator, a subscriber or row must meet all the conditions to satisfy the grouping.

The data filter creation interface provides graphical tools for creating the conditions and groupings. The SQL created using the graphical tools appears on the screen in the Filter Text section for your reference.