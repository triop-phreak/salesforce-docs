---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c00ce8307acace7bc2aee300b3a88c2f1dada3b3918f044773c82e01e86c4ee8
title: stopShortTimer(timerId)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_stopshorttimer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_stopshorttimer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c00f475aee32309de6836e501ac491766a03007c526aa962b9da344060a19769
description: This function stops the short timer. If stopshortTimer() is called with a timer ID that doesn’t exist, the function returns a false value. The elapsed time is saved in the short timer.
products:
  - Consumer Goods
release: "264"
---
# stopShortTimer(timerId)

This function stops the short timer. If `stopshortTimer()` is called with a timer ID that doesn’t exist, the function returns a false value. The elapsed time is saved in the short timer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

`timerId`: is the internal name used to refer to the short timer.