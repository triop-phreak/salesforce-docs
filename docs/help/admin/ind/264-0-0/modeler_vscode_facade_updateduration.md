---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c122591f0b22509c3d4b2689d0ddbcfed6c6b05e2418271b738c1ca56b3886ed
title: updateDuration(timerId, duration)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_updateduration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_updateduration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77ad4a1eaa4184040856b102eee973ec9c7d0e776690ce208fff1802ca98b317
description: This function updates the timer duration.
products:
  - Consumer Goods
release: "264"
---
# updateDuration(timerId, duration)

This function updates the timer duration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The timer isn’t restarted from the current time. The new end time is calculated as: start date + new duration. If updateDuration() is called with a non-existent timer ID, timer isn’t created and false value is returned. If the timer was stopped and restarted, then duration= (restart date + new duration) - elapsed time before stop.

## Parameters

- `timerId`: is the internal name used to refer to the timer.
- `duration`: is the duration of timer in minutes.

## Returns

- `true`: returns true value if the update duration is successful.
- `false`: returns false if the function is called with a non-existent timer.