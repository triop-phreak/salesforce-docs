---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24272dcca93630bd4a89cb9c28976b8f1d43ed72e0b33a35190307334ef6683c
title: updateShortDuration(timerId, duration)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_updateshortduration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_updateshortduration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b2613145327d9c0da8aadfbeaf38cfd091e54d263e84bb051dc11345fab68fb
description: This function updates the short timer duration.
products:
  - Consumer Goods
release: "264"
---
# updateShortDuration(timerId, duration)

This function updates the short timer duration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The short timer isn’t restarted from the current time. The new end time is calculated as: start date + new duration. If `updateshortDuration()` is called with a non-existent timer ID, timer isn’t created and false value is returned. If the short timer was stopped and restarted, then duration= (restart date + new duration) - elapsed time before stop.

## Parameters

- `timerId`: is the internal name used to refer to the short timer.
- `duration`: is the duration of timer in seconds.

## Returns

- `true`: returns true value if the update duration is successful.
- `false`: returns false if the function is called with a non-existent short timer.