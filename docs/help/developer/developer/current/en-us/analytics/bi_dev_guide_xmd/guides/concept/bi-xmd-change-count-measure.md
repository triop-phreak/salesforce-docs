---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c36dad85b66272412f4968b6f1d7e0618de8729dc87e814079802303cd93016c
title: Change the Label for the Row Count Measure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_xmd/guides/concept/bi-xmd-change-count-measure.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-change-count-measure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e26cbd9fea24b01723c19e143df4f402f2298724ad5203333b0c3af59dc8fddf
products:
  - CRM Analytics
---

# Change the Label for the Row Count Measure

When you add a row count measure, it appears as “Count of Rows” by default. You can change this label to whatever you want.

Here’s the default label.

![The default label for a count measure is "Count of Rows."](https://developer.salesforce.com/media/bi_dev_guide_xmd/bi_xmd_count_rows_default_label.png)

You can specify a new label in the `derivedMeasures` section of the XMD. Because you’re counting rows and not a particular field, use `*` as the field name.

```nolang
"derivedMeasures": [{
  "field": "*",
  "label": "Data Points"
}],
```

This change yields the following results.

![The new label for a count measure is Count of Data Points.](https://developer.salesforce.com/media/bi_dev_guide_xmd/bi_xmd_count_rows_custom_label.png)

**See Also**

- [Measures and Derived Measures in XMD](https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/reference/bi-xmd-reference-measures.md)
