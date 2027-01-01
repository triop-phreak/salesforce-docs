---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f00b87db7e8c72a40a176dc23ea22cc68e20a03aade1106b38f32b519412bc3
title: Enable Advanced Data Manipulation for Your Real-Time Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_realtime_insights_advanced_functions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_realtime_insights_advanced_functions.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a02019b866747548c1fbcb1263b6f4548462cf7a1b95323b1d3648442984fddf
description: You can now expand the analytical power of your Real-Time Insights by incorporating advanced data manipulation functions. This update enables more powerful aggregations such as Min and Max directly in the Aggregate node for instant data analysis. Additionally, you can now use the Case node for conditional logic and several Transform node functions, including string manipulation and data cleansing with RTrim, LTrim, Trim, Lowercase, Uppercase, and Null If.
products:
  - Cross Cloud
release: "262"
---
# Enable Advanced Data Manipulation for Your Real-Time Insights

You can now expand the analytical power of your Real-Time Insights by incorporating advanced data manipulation functions. This update enables more powerful aggregations such as Min and Max directly in the Aggregate node for instant data analysis. Additionally, you can now use the Case node for conditional logic and several Transform node functions, including string manipulation and data cleansing with RTrim, LTrim, Trim, Lowercase, Uppercase, and Null If.

**Where:** This change applies to Visual Insight Builder in all Data 360 editions.

**When:** This feature is available June 2026.

**How:** Using the Visual Insight Builder, you can now incorporate the new functions when building a real-time insight. Drag and drop the Case, Aggregate, or Transform nodes onto your canvas.

- When configuring the Aggregate node, select Min or Max from the list of metric functions.
- When configuring the Case node, you can use the Case function to apply conditional logic to your fields.
- When configuring the Transform node, the new string manipulation functions (Lowercase, Uppercase, Trim, RTrim, LTrim) and the Null If function can be used to prepare and standardize your data fields before saving and enabling the insight.

#### See Also

- [_Salesforce Help_: Working with Nodes in Visual Insight Builder](https://help.salesforce.com/s/articleView?id=data.c360_a_working_with_nodes_in_builder.htm&language=en_US)