---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4240bdf651b0180a29ab96bb0758d6ac48dc791dcb6f24ffcac98577033495a9
title: startShortTimer(timerId)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_startshorttimer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_startshorttimer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3fa1b99dbbd72c8dec927eb870fa195f72ecb485c9e1828a0822455c0e02e000
description: This function starts the short timer. A formerly stopped short timer continues with the remaining duration.
products:
  - Consumer Goods
release: "264"
---
# startShortTimer(timerId)

This function starts the short timer. A formerly stopped short timer continues with the remaining duration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

`timerId`: is the internal name used to refer to the short timer.

## Returns

- `true`: returns true if the function is successful.
- `false`: returns false if the function is called with a non-existent timer ID.