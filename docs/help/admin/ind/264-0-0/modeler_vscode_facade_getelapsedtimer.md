---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d85460c0db64d37574ad79cd2c29ea1e6989b56a9da6911c274acc96812c60a
title: getElapsedTime(timerId)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_getelapsedtimer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_getelapsedtimer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c6be2db224af156a8d6e7481587647cf0563f813e60f276b4a2b4aa0fb90562
description: The function returns the elapsed time in minutes if the timer with the corresponding timer ID exists.-1 otherwise.
products:
  - Consumer Goods
release: "264"
---
# getElapsedTime(timerId)

The function returns the elapsed time in minutes if the timer with the corresponding timer ID exists.-1 otherwise.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

If the timer is already expired the duration is returned.

## Parameters

- `timerid`: is the internal name used to refer to the timer.

## Returns

- `elapsed time in minutes`:if the timer exists, returns the elapsed time in minutes.
- `-1`: if the timer doesn’t exist, returns -1.