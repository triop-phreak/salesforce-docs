---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ef79c4c661b5feba8e81495bb16bfb8a68e24ee8f3712841415dfe85762e474
title: updateAppContextValues(timerId, message)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_updateappcontextvalues.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_updateappcontextvalues.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13599db3f3c0282a2cf9d13976a6d13dfef2b0956911258fe5f3cc63bde0ab4d
description: If updateAppContextValues() is called with a timer ID that doesn’t exist, timer isn’t created and false value is returned. This function can’t be used on callback-timers.
products:
  - Consumer Goods
release: "264"
---
# updateAppContextValues(timerId, message)

If `updateAppContextValues()` is called with a timer ID that doesn’t exist, timer isn’t created and false value is returned. This function can’t be used on callback-timers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- `timerId`: is the internal name used to refer to the timer.
- `appContextValues`: is a JSON Object with PropertyName: Value pairs, which are set in the application context if the timer has expired.