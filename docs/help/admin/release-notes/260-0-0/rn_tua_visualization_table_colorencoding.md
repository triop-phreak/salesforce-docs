---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b76f45bc13b3e891747881886d1ad79a30386ab31bb0925c80245a1f01afdc7
title: Highlight Data Patterns in Tables with Color Encoding
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_tua_visualization_table_colorencoding.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_visualization_table_colorencoding.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e371eed011c72faac8fc7ac4c9859d11794a5fdedc74d38f2a827ccf1a124b3
description: Add color to measure values or cell backgrounds in Tableau Next tables to focus on columns with key values, such as profit or sales. You can also apply a range of colors to measure values to make them easier to interpret. For example, color rows with higher profit ratio values in shades of green, while lower values shift toward red. To draw attention to values that meet specific criteria, combine color encoding with a calculated field. For example, pinpoint underperforming product categories by creating a calculated field that evaluates profitability and assign colors to rows based on the results.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Highlight Data Patterns in Tables with Color Encoding

Add color to measure values or cell backgrounds in Tableau Next tables to focus on columns with key values, such as profit or sales. You can also apply a range of colors to measure values to make them easier to interpret. For example, color rows with higher profit ratio values in shades of green, while lower values shift toward red. To draw attention to values that meet specific criteria, combine color encoding with a calculated field. For example, pinpoint underperforming product categories by creating a calculated field that evaluates profitability and assign colors to rows based on the results.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**How:** In Table view, drag a measure or calculated field onto **Color** and click it. Set colors or color range in **Edit Colors**. Specify whether you want to apply color to cell values or backgrounds in the All dropdown menu.

![Color encoding settings in Tableau Next](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/analytics/rn_tua_table_color_encoding.png)

![Table with color encoding applied in Tableau Next](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/analytics/rn_tua_table_color_applied.png)