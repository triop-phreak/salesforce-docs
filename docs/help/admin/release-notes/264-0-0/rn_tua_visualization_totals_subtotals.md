---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 448f489918412f1349c2d3e395efdecec41fd6725320b90787e2a16c67731907
title: Draw Comparisons with Grand Totals and Subtotals Across Visualizations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_tua_visualization_totals_subtotals.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_visualization_totals_subtotals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: add734707184a649f5b316e2c2601181592f98f34957779a4512ce5d03eb936c
description: Compare individual values with subtotals for their groups and grand totals for all groups in a Tableau Next visualization. Add grand totals and subtotals to bar charts, stacked bar charts, and crosstabs, plus grand totals to line charts. Display totals and subtotals for nested groups and multiple measures horizontally or vertically. Choose which totals and subtotals appear before or after crosstab detail rows and columns. Hover over stacked subtotal or grand total bar segments to see their values in tooltips.
products:
  - Cross Cloud
release: "264"
---
# Draw Comparisons with Grand Totals and Subtotals Across Visualizations

Compare individual values with subtotals for their groups and grand totals for all groups in a Tableau Next visualization. Add grand totals and subtotals to bar charts, stacked bar charts, and crosstabs, plus grand totals to line charts. Display totals and subtotals for nested groups and multiple measures horizontally or vertically. Choose which totals and subtotals appear before or after crosstab detail rows and columns. Hover over stacked subtotal or grand total bar segments to see their values in tooltips.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**Why:** For example, compare sales and profit for product subcategories with category subtotals and grand totals across all categories. Hover over regional segments in the total bars to see each region’s sales or profit.

**How:** Click the ![Totals icon in the toolbar](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/tua_totals.png) in the toolbar. Select **Show Row Grand Totals** or **Show Column Grand Totals** to include grand totals. For nested groups, select **Show All Row Subtotals** or **Show All Column Subtotals**. To display totals before the detail rows or columns, select **Row Totals to Top** or **Column Totals to Top**. To customize total labels, select **Label Options**.

![Totals menu options in the Tableau Next viz builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_totals_menu.png)

![Sales and profit bars stacked by region, with grand totals at the top, category subtotals above subcategories, and a tooltip showing regional sales.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_tua_viz_totals_subtotals.png)