---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: afa1fb2bc3b4d37a03f96cd4b347a5035fcfc25edaf35380dbd2f6f0d597b38f
title: Why am I receiving a syntax error in the formula node?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_troubleshoot_syntax_in_formula_node_error.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_troubleshoot_syntax_in_formula_node_error.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3dacba8ac5827f0c94e5e30640f176192b455fe9baebd8380bc3925d76178021
description: You can perform several types of transformations on fields in Data Prep. However, some field API names are unavailable for these transformations.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Why am I receiving a syntax error in the formula node?

You can perform several types of transformations on fields in Data Prep. However, some field API names are unavailable for these transformations.

If you receive an error similar to this, you could be using an unavailable API name.

```
There’s a syntax error in the formula node REPLACE0’s SQL expression. Update the formula’s SQL syntax in target column Title_replace at row 1, column 14.
```

You can’t use these API names in a transformation.

- DAY
- DAYOFWEEK
- DAYOFMONTH
- DAYOFYEAR
- HOUR
- LAST\_DAY
- MONTH
- SECOND
- TITLE
- WEEK

To use these fields, use an Edit Attributes transformation to change the field’s API name.

If you still receive an error, the cause could be another type of syntax error.