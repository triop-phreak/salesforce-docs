---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7b957a8878d4303bd5d81a7c7e5608be0055cb82704f6234952c73afd7490c9
title: Repeater Widget Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_repeater_widgets_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_repeater_widgets_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8fe15e3893cd5b39320fa1d9b04086cee97feaf4bd95d7ed352859360938743b
description: Keep these considerations in mind when using repeater widgets.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Repeater Widget Considerations

Keep these considerations in mind when using repeater widgets.

- To facet repeater widget data, use a query with a grouping. For example, use a Compare or Pivot table in your query.
- Changing the mode in a query used by a repeater widget can cause errors in the widgets used in the repeater widget. For example, if you change a query from Table Mode to Chart Mode, the widgets within the repeater widget don’t show data.
- If a dashboard uses multiple layouts, such as mobile, tablet, and desktop, changes made to a repeater widget are shown in all layouts.
- When adding one-click actions, such as opening a Salesforce record, include the dataset row identifier, such as Record ID, in the table to help locate the record.
- You can’t select a border color for a text widget in a repeater when setting a conditional formatting rule that applies to the field only.

## Fix Scroll Bar Misalignment in Repeater Widget Columns

If your operating system always shows scroll bars, headers and values in a repeater widget can appear misaligned, especially in the last column. This misalignment happens because the scrollable section allocates space for a vertical scroll bar that the header row lacks. To keep headers and columns aligned, configure your operating system to show scroll bars only when scrolling.

- On Windows, select **Settings** | **Accessibility** | **Visual effects**, and then turn off **Always show scrollbars**.
- On macOS, select **System Settings** | **Appearance**, and then set **Show scroll bars** to **Automatically based on mouse or trackpad** or **When scrolling**.