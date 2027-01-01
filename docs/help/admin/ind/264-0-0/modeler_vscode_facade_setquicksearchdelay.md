---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a84fcd82f1aa10018ef4b1aaed04f993f633fcaf2512aab6095e6b5fc58d119
title: setQuickSearchDelay()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_setquicksearchdelay.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_setquicksearchdelay.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d97bf9f549378b35a36ccd28e198a149fd37be1e5e1d35c601cc7e71ddae02c4
description: Sets the delay time in milliseconds for successive quick search operations.
products:
  - Consumer Goods
release: "264"
---
# setQuickSearchDelay()

Sets the delay time in milliseconds for successive quick search operations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

This enhances the usability of the CG Cloud offline mobile app by providing an option for clients to optimize the delay time based on their need.

## Parameters

- `milliseconds (Integer)`: Number of milliseconds to delay. This must be an integer value from 10 through 5000.

## Returns

The Quick Search Delay sets the delay time on the following conditions:

- Sets Quick Search Delay time same as input, if the input parameter is an integer value from 10 through 5000.
- Sets Quick Search Delay time as 900, if the input parameter isn’t an integer value from 10 through 5000. A warning message is logged at runtime for all the invalid parameters.

## Sample Code

```

<Action name="SetDelay600" actionType="LOGIC" call="Facade.setQuickSearchDelay">
   <Parameters>
      <Input name="milliSeconds" value="600" />
   </Parameters>
   <TransitionTo action="GetListagain" />
</Action>
```