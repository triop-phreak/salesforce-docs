---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40ff85bdce42616b865533da462209cbf5b6fcb96ce371e75958eaf247455f4f
title: startTimer(timerId)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_starttimer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_starttimer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c1e21c3a77e19bcccc2ae17d260dcfc5c9e0e3083feaec0410d48fb405c25aa
description: This function starts the timer. A formerly stopped timer continues with the remaining duration.
products:
  - Consumer Goods
release: "264"
---
# startTimer(timerId)

This function starts the timer. A formerly stopped timer continues with the remaining duration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

`timerId`: is the internal name used to refer to the timer.

## Returns

- `true`: returns true if the function is successful.
- `false`: returns false if the function is called with a non-existent timer ID.