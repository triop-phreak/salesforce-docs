---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83564235a4555ef200b3f233c29043227314c740b11f1024a8e2e6bb2d5a8709
title: Interaction Errors
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_bindings/guides/bi-dashboard-bindings-functions-wave-designer-errors.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-errors.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d32cef28121b4ecac24e3242ed80eecbb2b2953d4132344814864c5c7d50461
products:
  - CRM Analytics
---
# Interaction Errors

If you create an invalid interaction in a dashboard, the widget that uses the interaction displays an error in the dashboard.

Generally, there are two types of errors.

## Validation Errors

These errors occur when CRM Analytics is unable to parse the interaction due to the wrong syntax or illegal arguments used in your interactions. Another typical issue is that you didn’t escape double quotes when they’re inside other double quotes. For example, notice how the inner set of double quotes is escaped.

```javascript
    "numberColor": "{{cell(color_1.result, 0, \"color\").asString()}}"
```

## Execution Errors

These errors occur when CRM Analytics executes the interaction and either the expected columns or rows are missing or the data is in the wrong shape. For example, the interaction received a row, when it expected a cell.

Review error messages to understand how to resolve interaction issues. Here’s an example of an interaction error in a dashboard.

![Binding error](https://developer.salesforce.com/docs/media/bi_dev_guide_bindings/bi_dashboard_bindings_error.png)
