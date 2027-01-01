---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62ab5cf77ba0dc23331989ec96552e73e6f60351fb78770d42057330218a8c19
title: setGroupId(timerId, groupId)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_setgroupid.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_setgroupid.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 468a7c260d16693f1567b1d4fe98b2ab4948ed1c8ce38da9e101c97e146eba95
description: This function is used to create a timer in the logic action based on the specified parameters.
products:
  - Consumer Goods
release: "264"
---
# setGroupId(timerId, groupId)

This function is used to create a timer in the logic action based on the specified parameters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

This function sets the specified group ID on the timer with the defined timer ID. If the `setGroupId()` is called with a non-existent timer ID, the timer isn’t changed and false value is returned.

- `timerId`: is the internal name used to refer to the timer.
- `groupId`: is the internal name used to refer to the timer group.

## Returns

- `true` value.
- `false`: If `setGroupId` is called with a non-existing timer ID. No timer is changed.