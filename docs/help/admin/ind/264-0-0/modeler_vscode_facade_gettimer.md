---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dee1bc96c0e550cd54809bc6a26d75cf63952042a41b4001b7359a30a9089ee1
title: getTimer(timerId)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_gettimer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_gettimer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e45a60cdb269c80ba42f8369a33bbfd0ff875340eb33ca0dad0e33fa277c1344
description: The function returns an object containing getter functions defined in the table under Returns section, if the timer with the corresponding timer ID exists.
products:
  - Consumer Goods
release: "264"
---
# getTimer(timerId)

The function returns an object containing getter functions defined in the table under Returns section, if the timer with the corresponding timer ID exists.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- `timerid`: is the internal name used to refer to the timer.

## Returns

- object containing the following functions
    
     
    | Attributes | Meaning |
    | --- | --- |
    | getTimerId() | returns the internal name used to reference the timer |
    | getStartTime() | returns a date object that contains the time when the timer has been started |
    | getIsRunning() | returns false if timer has been stopped, true otherwise |
    | getEndTime() | returns a date object that contains the time when the timer expires |
    | getElapsedTime() returns | returns current time - start time \[minutes /integer\] \* |
    | getDuration() | returns the duration of the timer in minutes |