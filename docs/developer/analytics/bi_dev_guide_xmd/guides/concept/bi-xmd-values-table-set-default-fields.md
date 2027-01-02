---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 669c7ab3c351e3e6ddae38d1f5c6aa3704368e3346117eb94c56098783d470f3
title: Change the Default Fields for a Values Table
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_xmd/guides/concept/bi-xmd-values-table-set-default-fields.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-values-table-set-default-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2577c8507ba18ec1c83edaaaa726d2a65cefee15066e39138c3b22ecd150b4f5
products:
  - CRM Analytics
---

# Change the Default Fields for a Values Table

When you create a values table, particular dataset fields are shown by default. When the fields are sorted in alphabetical order, which includes dates, the table shows the first five measures and first five dimensions. You can change the default fields by editing the XMD.

For example, the explorer shows the following default fields.

![The values table shows the first 5 measures and first 5 dimensions, when they are sorted alphabetically.](https://developer.salesforce.com/media/bi_dev_guide_xmd/bi_xmd_values_table_default_fields.png)

To change the default fields, specify the field names, not the labels, in the XMD.

```nolang
"showDetailsDefaultFields":[
  "CreatedDate_day_epoch",
  "Id",
  "Type",
  "Name",
  "Owner.Name",
  "Account.Name",
  "Amount"
]
```

After applying the XMD to the dataset, here’s the values table with the default fields.

![The values table shows the new, default fields.](https://developer.salesforce.com/media/bi_dev_guide_xmd/bi_xmd_values_table_custom_fields.png)

**See Also**

- [ShowDetailsDefaultFields in XMD](https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/reference/bi-xmd-reference-showdetailsdefaultfields.md)
