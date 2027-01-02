---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 819bdce3633d4b40aaf90e95e710ebc1cec9f3db8c99bbe5b4f59262a5eaac9e
title: Range Filter Interactions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_bindings/guides/bi-dashboard-bindings-wave-designer-use-case-filter-range.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-filter-range.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c75c644dd8198e783b012b2948e58571783de8e3c75ca1adbf64d84b26560a0c
products:
  - CRM Analytics
---
# Range Filter Interactions

Use the `asRange()` serialization function to bind filters based on numeric ranges.

Let’s look at some examples with inclusive ranges.

The source query for an interaction produces these results.

```json
[ {grouping: "first", measure: 19} {grouping: "second", measure: 32} ]
```

You can bind the filter using this syntax.

```javascript
q = filter q by {{row(stepFoo.selection, [0], ["min", "max"]).asRange("bar")}};
```

After evaluating the interaction, CRM Analytics produces this range filter.

```javascript
q = filter q by bar >= 19 && bar <= 32;
```
