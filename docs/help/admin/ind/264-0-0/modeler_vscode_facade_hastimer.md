---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b5c47d1deba889063a068f3c5b569fce5a82d6282e5ad93a40aac08e8c64081
title: hasTimer(timerId)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_hastimer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_hastimer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 008fc80227c5f6823cc0b379b89fe4815ed93aada4352f115564f114e39ff56b
description: Here are the parameters and returns.
products:
  - Consumer Goods
release: "264"
---
# hasTimer(timerId)

Here are the parameters and returns.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

`timerid`: is the internal name used to refer to the timer.

## Returns

`true`: returns true if the timer with the corresponding timer ID exists.

`timerid`: false: if the timer ID doesn’t exist.