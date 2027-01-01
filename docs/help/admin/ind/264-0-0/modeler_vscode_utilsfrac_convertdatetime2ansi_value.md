---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 806361c33bd42b07db266d5d622196ed750ba5e6235f89b90583e634aa8c8113
title: convertDateTime2Ansi(value)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_utilsfrac_convertdatetime2ansi_value.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_utilsfrac_convertdatetime2ansi_value.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 020195e55159612b20a5587d60ea43f3467643afcbf118f58746277cc7bb387e
description: This function returns an ANSI date-time string for the specified date.
products:
  - Consumer Goods
release: "264"
---
# convertDateTime2Ansi(value)

This function returns an ANSI date-time string for the specified date.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

**Parameters**

JavaScript date object.

**Returns**

ANSI date-time string for the specified date.

**Example**

```
Utils.convertDateTime2Ansi(new Date())
```

Yields 2016-11-24 16:13:50.