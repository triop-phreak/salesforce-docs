---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adfed76bc62da43cc0c9bd2d30573b1ebde48367792a97ce965a5f2eb33513e7
title: convertTime2Ansi(value)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_utilsfrac_converttime2ansi_value.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_utilsfrac_converttime2ansi_value.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09358b0ca58c9d3ee9a2256af8f4149208c3ca91d63fb414d84b43fd91d364f5
description: This function returns an ANSI time string for the specified date.
products:
  - Consumer Goods
release: "264"
---
# convertTime2Ansi(value)

This function returns an ANSI time string for the specified date.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

**Parameters**

JavaScript date object.

**Returns**

ANSI time string for the specified date.

**Example**

```
Utils.convertTime2Ansi(new Date())
```

Yields 16:16.