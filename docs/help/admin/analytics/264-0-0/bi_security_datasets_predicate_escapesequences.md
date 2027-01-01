---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f43df36b4b931033edd865fd12c6e6d6e1af745cd67eacd7e1306aa03ab73d44
title: Escape Sequences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_security_datasets_predicate_escapesequences.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_security_datasets_predicate_escapesequences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79e61a858debfa6e1b98577c7b0d1df1e936f419cef85c7fe7bb0020682b75c6
description: You can use the backslash character (\) to escape characters in column names and string values in a predicate expression.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Escape Sequences

You can use the backslash character (\\) to escape characters in column names and string values in a predicate expression.

You can use the \\’ escape sequence to escape a single quote in a column name. For example:

```
‘Team\’s Name’ == "West Region Accounts"
```

You can use the following escape sequences for special characters in string values.

 
| Sequence | Meaning |
| --- | --- |
| \\b | One backspace character |
| \\n | New line |
| \\r | Carriage return |
| \\t | Tab |
| \\Z | CTRL+Z (ASCII 26) |
| \\” | One double-quote character |
| \\\\ | One backslash character |
| \\0 | One ASCII null character |