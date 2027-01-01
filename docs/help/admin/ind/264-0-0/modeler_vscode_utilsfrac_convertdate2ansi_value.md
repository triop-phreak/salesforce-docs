---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20dca230e784c836ff9d96de7a01eb90787531c6e5c49338fbee35820334204a
title: convertDate2Ansi(value)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_utilsfrac_convertdate2ansi_value.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_utilsfrac_convertdate2ansi_value.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1016a586f1c589259707a72b6ddba0ee0534d3158fb68abcfe42a8a65eddebf5
description: This function returns an ANSI date-time string for the specified date.
products:
  - Consumer Goods
release: "264"
---
# convertDate2Ansi(value)

This function returns an ANSI date-time string for the specified date.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

**Parameters**

Javascript date object.

**Returns**

ANSI date-time string for the specified date.

**Example**

```
Utils.convertDate2Ansi(new Date()) 
```

Yields 2016-11-24.