---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b8b5124306ceabd2804234f6c66623c15ba84c94670e6e2ed102b5d5f1a79c7
title: updateMessage(timerId, message)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_updatemessage.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_updatemessage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 721ed919c36068b75d6aa9506ad70124ee7f507529c418b4ab63e26b76be6348
description: This function updates the message. If the updateMessage() is called with a non-existent timer ID, the timer isn’t created and false value is returned. This option can’t be used on callback-timers.
products:
  - Consumer Goods
release: "264"
---
# updateMessage(timerId, message)

This function updates the message. If the `updateMessage()` is called with a non-existent timer ID, the timer isn’t created and false value is returned. This option can’t be used on callback-timers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- `timerId`: is the internal name used to refer to the timer.
- `message`: is a JSON Object with two properties: 'Header' and 'Content', which specify the corresponding label IDs.

## Returns

- `true`: returns true value if the update message is successful.
- `false`: returns false if the function is called with a non-existent timer.