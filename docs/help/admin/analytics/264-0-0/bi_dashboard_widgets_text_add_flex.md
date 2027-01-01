---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 415b7c9a6aff7406e7cccc8f46624120c7bcddfcd2f54ed66228e484ede60c0a
title: Enrich Your Data with Dashboard Text
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_widgets_text_add_flex.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_text_add_flex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bf8cec7e5bc0e59bc6ad6f3e55cff402941ebbf59ab43f305295644077432f5
description: Use text widgets to emphasize important data, make your dashboards more scannable, and tell a more compelling data story.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Enrich Your Data with Dashboard Text

Use text widgets to emphasize important data, make your dashboards more scannable, and tell a more compelling data story.

1. Drag a text widget (![Text widget icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_text_widget_icon.png)) onto your dashboard.
2. Type in the text box.
3. Select and format text.
    
    Use standard and custom colors, adjust character size, and apply formatting to words and individual characters.
4. To format text that’s based on query data, first select and add the query field.
    
    For example, add an \[Account\_Type\] field (1). Then, highlight and format the text (2).
    
    ![Add query and then format text](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_text_widget_format_query.png)
5. When you’re done, save the dashboard.

Keep these considerations in mind when using enhanced text formatting.

- When you create a binding using a text widget, text widget controls are unavailable. Additional changes to text and text formatting must be done using JSON.
- Conditional formatting colors take precedence over colors applied using a text widget. Although conditional formatting is defined at the widget level, it gets applied at the query level. That means conditional formatting colors show up and override other colors wherever the query is used, including in text widgets. Other formats, like bold and italic, show in query-based text along with conditional formatting.
- Apply formatting to the entire portion of query-based text. For example, select and apply formatting to all of an “\[Account\_Type\]” query, including the brackets. If you select a portion of the query (such as “\[Account\_Ty”) and apply a format, the query changes to plain text.
- The text widget doesn’t support multiple selections from a filter widget. By default the text widget uses the first value when multiple values are selected from the filter widget.

#### See Also

- [Widget Properties for Analytics Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widget_properties_flex.htm&release=264.0.0&type=5 "Widget properties define how widgets appear in the Analytics dashboard. For example, you can apply labels, backgrounds, and borders. To make widgets look consistent, you can set up default widget properties in the layout and then assign them to each widget. Widget properties vary based on the widget type and the designer used to create them. The properties listed here apply only to widgets created in the dashboard designer.")