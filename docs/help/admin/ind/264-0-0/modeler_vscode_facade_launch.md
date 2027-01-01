---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fbc58768d22939670af31978bf84b4ada26ee6319818d0ea3a5f66f81afc79e
title: Launch()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_launch.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_launch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5feac876b192ebd8350bc35fa9e0ca7983b1d4a6f5d5d7bacc54d09670815b3a
description: Time Manager leverages Framework Timer APIs to manage multiple timers. All the timers that are created or changed are stored in the database on the device.
products:
  - Consumer Goods
release: "264"
---
# Launch()

Time Manager leverages Framework Timer APIs to manage multiple timers. All the timers that are created or changed are stored in the database on the device.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

Time Manager functions only when it’s launched. Launch () is called to launch the Time Manager when the user successfully logs in. The function restores persisted Timers from the database and restarts them.

## Returns

- `true`: if the Time Manager is launched correctly and wasn’t launched earlier.
- `false`: if the Time Manager isn’t launched as it was launched earlier.

The following API functions are used to create timers:

- createTimer(timerId, autoDestroy, \[duration\[, message\[, appContextValues\]\]\])
- createCallbackTimer(timerId, autoDestroy, duration, objectClassName, objectMethodName)

The following functions are used to manage persistent timers:

- setGroupId(timerId, groupId
- updateDuration(timerId,duration)
- updateMessage(timerId,message)
- updateAppContextValues(timerId,message)
- stopTimer(timerId)
- startTimer(timerId)
- restartTimer(timerId
- destroyTimer(timerId
- clear(\[groupId\])