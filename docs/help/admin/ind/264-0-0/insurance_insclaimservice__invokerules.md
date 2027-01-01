---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 537d61449e5985bcb50965cb7fde044cb64cd1fbac578d2be7a6c847646002ad
title: InsClaimService:invokeRules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insclaimservice__invokerules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimservice__invokerules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: febb982c42760608a8c119fc7c29042cd32823f258f2cdaf67675a2bb9d31636
description: Use this service to invoke state transition rules associated with a target state transition on a target claim. If the rules satisfy the transition criteria, this service executes actions associated with the transition, optionally logs the results of the rule executions, and transitions the target claim to the new state.
products:
  - Insurance
release: "264"
---
# InsClaimService:invokeRules

Use this service to invoke state transition rules associated with a target state transition on a target claim. If the rules satisfy the transition criteria, this service executes actions associated with the transition, optionally logs the results of the rule executions, and transitions the target claim to the new state.

Class: `InsClaimService`

Method: `invokeRules`

## How It Works

1. This service retrieves the object specified by the **claimId** option.
2. Based on the object type, the object's current state, and the **toState** option, the target state transition is determined.
3. From the state transition, state transition rules, and state transition rule actions, product rules are retrieved and executed.
4. If the state transition rules satisfy the transition completion criteria specified on the state transition, the object is transitioned to the **toState**.
    
    If the state transition has an action associated with it, that action is executed.
    
    If the transition completion criteria is not satisfied, the object is transitioned to the **Alternate** state specified on the state transition if it exists. If the state transition has no **Alternate** state, the object retains its current state.
5. If the **logResults** option is specified, the results from each rule and the result of the object transaction (success or failure) is logged.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d377813e120">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d377813e126">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d377813e120 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">claimId</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d377813e126 ">
              <p>Required</p>
              <p style="margin-bottom:0;">ID of target claim for which to apply rules
                against</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d377813e120 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">toState</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d377813e126 ">
              <p>Required</p>
              <p style="margin-bottom:0;">State to move target claim to based on state
                transition criteria</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d377813e120 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">lastDefaultState</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d377813e126 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">Name of last default state of target
                claim</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d377813e120 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">invokeStateTransitionRules</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d377813e126 ">
              <p>Optional</p>
              <p><strong class="uicontrol">true</strong> Use to have state
                transition rules invoked. This is the
                default.</p>
              <p style="margin-bottom:0;"><strong class="uicontrol">false</strong> Use if you do not want
                to invoke state transition rules.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d377813e120 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">invokeProductRules</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d377813e126 ">
              <p>Optional</p>
              <p><strong class="uicontrol">true</strong> Use to have product
                rules invoked. This is the default.</p>
              <p style="margin-bottom:0;"><strong class="uicontrol">false</strong>
                Use if you do not want to invoked product rules.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d377813e120 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">invokeActionType</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d377813e126 ">
              <p>Optional</p>
              <p>If specified, indicates the type of actions to
                invoke if criteria is fulfilled. The default setting is
                <strong class="uicontrol">default</strong>.
              </p>
              <p><strong class="uicontrol">default</strong>
                Only execute default actions associated with the state
                transition</p>
              <p><strong class="uicontrol">all</strong> Execute all actions
                associated with the state transition</p>
              <p style="margin-bottom:0;"><strong class="uicontrol">none</strong>
                Do not invoke any actions associated with the state transition</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d377813e120 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">actionScope</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d377813e126 ">
              <p>Optional</p>
              <p>If specified, indicates if invoked actions must
                be defined on the current state model version or on any state model
                versions. The default setting is
                <strong class="uicontrol">version</strong>.
              </p>
              <p><strong class="uicontrol">version</strong>
                Only execute actions associated with the current state model
                version</p>
              <p style="margin-bottom:0;"><strong class="uicontrol">any</strong> Execute actions associated
                with any state model version</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d377813e120 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">logResults</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d377813e126 ">
              <p>Optional</p>
              <p><strong class="uicontrol">true</strong> Use to have results
                logged. This is the default.</p>
              <p style="margin-bottom:0;"><strong class="uicontrol">false</strong> Use if
                you do not want to log results.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d377813e120 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">fromNoneState</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d377813e126 ">
              <p>Optional</p>
              <p><strong class="uicontrol">true</strong> Object is
                transitioning from <strong class="uicontrol">None</strong>
                state.</p>
              <p style="margin-bottom:0;"><strong class="uicontrol">false</strong> Object is not
                transitioning from <strong class="uicontrol">None</strong> state. This is the
                default.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

The following example shows sample input JSON.

```
{ 
    "claimId": "02i3h0000009OqCAAU",
    "toState": "Review",
    "lastDefaultState": "Draft",
    "invokeStateTransitionRules": true,
    "invokeProductRules": true,
    "invokeActionType": "draft",
    "actionScope": "version",
    "logResults": true,
    "fromNoneState": false
}
```

## Output JSON

The following example shows sample output JSON.

```
{ 
    "claimId": "02i3h0000009OqCAAU",
    "toState": "Review",
    "lastDefaultState": "Draft",
    "invokeStateTransitionRules": true,
    "invokeProductRules": true,
    "invokeActionType": "draft",
    "actionScope": "version",
    "logResults": true,
    "fromNoneState": false
}
```

## Results Description

**result** Overall result of executed rules. If true, the target object is transitioned to **toState**. If false, the target state remains the same or transitions to the **Alternate** state defined on the state transition.

**ruleDetails** List of the executed rules and their results

This JSON includes the following key/value pairs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d377813e454">
              <p style="margin-bottom:0;">Key</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d377813e460">
              <p style="margin-bottom:0;">Value</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d377813e454 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">result</strong>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d377813e460 ">
              <p style="margin-bottom:0;">Result of rule condition evaluation against target
                quote</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d377813e454 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">conditions</strong>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d377813e460 ">
              <p style="margin-bottom:0;">Rule condition</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d377813e454 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">name</strong>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d377813e460 ">
              <p style="margin-bottom:0;">Name of rule</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d377813e454 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">ruleId</strong>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d377813e460 ">
              <p style="margin-bottom:0;">Rule Id</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d377813e454 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">transitionName</strong>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d377813e460 ">
              <p style="margin-bottom:0;">Name of transition associated with rule</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d377813e454 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">objId</strong>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d377813e460 ">
              <p style="margin-bottom:0;">Object ID that rules were executed against</p>
            </td>

          </tr>
        </tbody>
      </table>