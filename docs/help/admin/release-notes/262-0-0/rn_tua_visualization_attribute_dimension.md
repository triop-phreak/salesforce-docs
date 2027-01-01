---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec266a91b6c56725187c865c46fec40ff7c3774c978a93244ac96e2a94a37bce
title: Aggregate Dimensions as Attributes in Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_tua_visualization_attribute_dimension.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_visualization_attribute_dimension.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3c948deb7aa250982e3db8301ba064a9e08aece9765e124da4aeb91d47da6bc
description: To provide additional context for aggregated measures in a visualization while keeping your view focused on summarized results, aggregate dimensions as attributes. Use aggregated dimensions for color, labels, tooltips, and detail in tables and charts. For example, in a table that shows sales by sub-category, aggregate Category as an attribute to color cells and visually distinguish related sub-categories. In a chart that shows profit ratio by state, aggregate Region as an attribute to add regional context without changing the structure of the view.
products:
  - Cross Cloud
release: "262"
---
# Aggregate Dimensions as Attributes in Tableau Next

To provide additional context for aggregated measures in a visualization while keeping your view focused on summarized results, aggregate dimensions as attributes. Use aggregated dimensions for color, labels, tooltips, and detail in tables and charts. For example, in a table that shows sales by sub-category, aggregate Category as an attribute to color cells and visually distinguish related sub-categories. In a chart that shows profit ratio by state, aggregate Region as an attribute to add regional context without changing the structure of the view.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**How:** From a dimension's context menu, select **Use as Attribute**.

![Dimension as an attribute in a Tableau Next table](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/analytics/rn_dimen_table_attcat.png)

![Dimension as an attribute in a Tableau Next chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/analytics/rn_dimen_chartattribute.png)