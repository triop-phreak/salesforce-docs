---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c113119e85911ed7e1dd270a390395e5a10cda6686d0246432e84471ff1eae4e
title: addDays2AnsiDateTime(sDate, iDays)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_utilsfrac_adddays2ansidatetime.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_utilsfrac_adddays2ansidatetime.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c72a0bc55709eb9d0f261dc554aa35755a80d4c15754e68b2c5ab1968c653e54
description: This function returns a new ANSI string, which iDays shifts.
products:
  - Consumer Goods
release: "264"
---
# addDays2AnsiDateTime(sDate, iDays)

This function returns a new ANSI string, which iDays shifts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

**Parameters**

ANSI date-time string and integer.

**Returns**

New ANSI string that iDays shifts.

**Example**

```
Utils.addDays2AnsiDateTime("2016-11-23 10:00:00", 1)
```

Yields 2016-11-24 10:00:00.