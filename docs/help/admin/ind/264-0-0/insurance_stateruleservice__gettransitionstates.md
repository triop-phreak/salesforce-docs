---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0d3cf4a37b5754160685727642e3bd564b0b7fb3b67db822c4826e71e48e20d
title: StateRuleService:getTransitionStates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_stateruleservice__gettransitionstates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_stateruleservice__gettransitionstates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6e00881652be2523f6269fdfb921079d892719e1147320d28cbe824e3865d6d
description: Use this service to get default transition states, the To state of each from state transition, the current state, and the last default state for the target object.
products:
  - Insurance
release: "264"
---
# StateRuleService:getTransitionStates

Use this service to get default transition states, the **To** state of each from state transition, the current state, and the last default state for the target object.

Class: `StateRuleService`

Method: `getTransitionStates`

## How It Works

1. The service retrieves the object specified by the **objectId** option.
2. The service retrieves the object specified by the **objectId** option.
3. The current state is retrieved from the object.
4. If the object has log entries, the latest log entry is retrieved and the **lastDefaultState** value is returned as well as any associated failure messages.
    
    If the object has no log entries, the **lastDefaultState** is returned as null and an empty list is returned for the failure messages.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d252432e108">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d252432e114">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d252432e108 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">objectId</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d252432e114 ">
              <p style="margin-bottom:0;">Id of target object to retrieve state informations</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

```
{ 
    "objectId": "02i3h0000009OqCAAU"
}
```

## Output JSON

```
{
    "defaultTransitionStates": ["Draft", "Submitted", "Approved", "Underwriting"],
    "eachStateToStates": {
        "Underwriting": ["Approved"],
        "Submitted": ["Approved", "Decline", "Underwriting"],
        "Draft": ["Submitted"],
        "Approved": ["Issued"]
    },
    "currentState": "Submitted",
    "lastDefaultState": "Draft",
    "failureMessages": [{
        "name": "Rule 1",
        "message": "Failure Message"
    }, {
        "name": "Rule 2",
        "message": "Failure Message"
    }]
}
```