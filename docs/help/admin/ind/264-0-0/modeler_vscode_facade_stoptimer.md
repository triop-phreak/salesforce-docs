---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5284d20a482db1d8cd52f27be183f969a43a1d50cbc357b7ca142b0aeb0caa1b
title: stopTimer(timerId)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_stoptimer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_stoptimer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bbb88093428c1656ae28b76bb0dffba7c8d7023770c57b34af2f62e635fc934
description: This function stops the timer. If stopTimer() is called with a timer ID that doesn’t exist, the function returns a false value. The elapsed time is saved in the timer.
products:
  - Consumer Goods
release: "264"
---
# stopTimer(timerId)

This function stops the timer. If `stopTimer()` is called with a timer ID that doesn’t exist, the function returns a false value. The elapsed time is saved in the timer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

`timerId`: is the internal name used to refer to the timer.