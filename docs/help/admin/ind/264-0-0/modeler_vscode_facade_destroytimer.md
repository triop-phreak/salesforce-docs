---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b7458ef86fb8487659e1f54574356466d830582cd4f8c77ce59e03c40c137cd
title: destroyTimer(timerId)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_destroytimer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_destroytimer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3961fef82da35a8f210484b5eb7958096581478c6b02dd6e011392f9fb0d21ee
description: This function removes the timer from the TM without any further action (e.g Message box, app context modifications, or callbacks).
products:
  - Consumer Goods
release: "264"
---
# destroyTimer(timerId)

This function removes the timer from the TM without any further action (e.g Message box, app context modifications, or callbacks).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- `timerId`: is the internal name used to refer to the timer.

## Returns

- `true`: if the function is successful, returns true.
- `false`: if the function is called with a non-existent timer ID, returns false.