---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 715be55baaefcfcaa4643828aab7ec0680097fccb3d6a4cd6a6d639511b8ba07
title: getShortElapsedTime(timerId)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_getshortelapsedtime.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_getshortelapsedtime.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f50e6000fffd0fea337e4b8e3439262913c29f4e3382c97c25144fa9174a0e0d
description: The function returns the elapsed time in seconds if a short timer with the corresponding timer ID exists.-1 otherwise.
products:
  - Consumer Goods
release: "264"
---
# getShortElapsedTime(timerId)

The function returns the elapsed time in seconds if a short timer with the corresponding timer ID exists.-1 otherwise.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

If the short timer is already expired the duration is returned.

## Parameters

- `timerid`: is the internal name used to refer to the short timer.

## Returns

- `elapsed time in seconds`: if the short timer exists, returns the elapsed time in minutes.
- `-1`: if the short timer doesn’t exist, returns -1.