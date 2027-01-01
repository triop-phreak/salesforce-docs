---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18030c6885fc5f6ae2d2e0284d9b84006b5411fdb9153b4c13d95906b8007c26
title: restartShortTimer(timerId)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_restartshorttimer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_restartshorttimer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b95accce0847a4740a6ba3c6537b0b68cf4e4d4b0a49cfbfd530631afb5b99c
description: This function restarts the short timer. If restartShortTimer() is called with a timer ID that doesn’t exist, a false value is returned. During the restart process, the duration of the short timer is reset to the initial value. The values of 'message' and 'appContextValues' remains as is.
products:
  - Consumer Goods
release: "264"
---
# restartShortTimer(timerId)

This function restarts the short timer. If `restartShortTimer()` is called with a timer ID that doesn’t exist, a false value is returned. During the restart process, the duration of the short timer is reset to the initial value. The values of 'message' and 'appContextValues' remains as is.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

`timerid`: is the internal name used to refer to the short timer.