---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38456ef926b483645f182d8c74f7690f38b5caeca6b44217269422b15dd6545a
title: restartTimer(timerId)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_restarttimer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_restarttimer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de9274f6fef23e3ae165a2f1c5f0d89e19d2c4f1e066222957ce36d7fcaace1b
description: This function restarts the timer. If restartTimer() is called with a timer ID that doesn’t exist, a false value is returned. During the restart process, the duration of the short timer is reset to the initial value. The values of 'message' and 'appContextValues' remains as is.
products:
  - Consumer Goods
release: "264"
---
# restartTimer(timerId)

This function restarts the timer. If `restartTimer()` is called with a timer ID that doesn’t exist, a false value is returned. During the restart process, the duration of the short timer is reset to the initial value. The values of 'message' and 'appContextValues' remains as is.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

`timerid`: is the internal name used to refer to the timer.