---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd4b78db4748a36d29605c7b53ea7382b3045dc41a9bbde05ef39a9ac631ead7
title: StateRuleService:invokeRules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_stateruleservice__invokerules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_stateruleservice__invokerules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a40c017cfde9381c74a874f2f94bbe76d64ab5ef23044ae0ec125cf321373f7e
description: Use this service to invoke state transition rules associated with a target state transition on a target object. If the rules satisfy the transition criteria, this service executes actions associated with the transition, optionally logs the results of the rule executions, and transitions the target object to the new state.
products:
  - Insurance
release: "264"
---
# StateRuleService:invokeRules

Use this service to invoke state transition rules associated with a target state transition on a target object. If the rules satisfy the transition criteria, this service executes actions associated with the transition, optionally logs the results of the rule executions, and transitions the target object to the new state.

Class: `StateRuleService`

Method: `invokeRules`

## How It Works

1. This service retrieves the object specified by the **objectId** option.
2. Based on the object type, the object's current state, and the **toState** option, the target state transition is determined.
3. From the state transition, state transition rules and rule actions are retrieved and executed.
    
    If a state transition has more than one rule, its **State Transition Completion Criteria** setting determines how the rules are evaluated:
    
    - **Any True** specifies that at least one rule must be true for the transition to occur. This is the default.
    - **All True** specifies that all rules must be true for the transition to occur.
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d119979e145">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d119979e151">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d119979e145 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">objectID</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d119979e151 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">ID of target object</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d119979e145 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">toState</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d119979e151 ">
              <p>Required</p>
              <p style="margin-bottom:0;">State to move target object to based on state
                transition criteria</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d119979e145 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">lastDefaultState</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d119979e151 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">Name of last default state of target
                object</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d119979e145 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">invokeActionType</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d119979e151 ">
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
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d119979e145 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">actionScope</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d119979e151 ">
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
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d119979e145 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">logResults</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d119979e151 ">
              <p>Optional</p>
              <p><strong class="uicontrol">true</strong> Use to have results
                logged. This is the default.</p>
              <p style="margin-bottom:0;"><strong class="uicontrol">false</strong> Use if
                you do not want to log results.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d119979e145 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">fromNoneState</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d119979e151 ">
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

The following sample shows state rules input JSON.

```
{ 
	"objectId": "02i3h0000009OqCAAU",
	"toState": "Review",
	"lastDefaultState": "Draft",
	"invokeActionType": "draft",
	"actionScope": "version",
	"logResults": true,
	"fromNoneState": false
}
```

## Output JSON

The service returns several key/value pairs, an array of rules evaluated to false, and an array of rules evaluated to true.

```
{  
    "transition": true,
    "transitedState": "Review",
    "result": {
        "result": true,
        "ruleDetails": [{
            "result": true,
            "conditions": "Asset.Status == 'Draft'",
            "name": "Status is Draft",
            "ruleId": "a5Q6g0000005vSPEAY",
            "transitionName": "Draft > Review",
            "objId": "02i3h0000009OqCAAU"
        }, {
            "result": false,
            "conditions": "Asset.Name == 'Test'",
            "name": "Name is Test",
            "ruleId": "a5Q6g0000005vSPEAZ",
            "transitionName": "Draft > Review",
            "objId": "02i3h0000009OqCAAU"
        }]
    }
}
```

## Result

**result** Overall result of executed rules. If true, the target object is transitioned to **toState**. If false, the target state remains the same or transitions to the **Alternate** state defined on the state transition.

**ruleDetails** List of the executed rules and their results

This JSON includes these key/value pairs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d119979e423">
              <p style="margin-bottom:0;">Key</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d119979e429">
              <p style="margin-bottom:0;">Value</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d119979e423 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">result</strong>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d119979e429 ">
              <p style="margin-bottom:0;">Result of rule condition evaluation against target
                object</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d119979e423 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">conditions</strong>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d119979e429 ">
              <p style="margin-bottom:0;">Rule condition</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d119979e423 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">name</strong>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d119979e429 ">
              <p style="margin-bottom:0;">Name of rule</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d119979e423 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">ruleId</strong>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d119979e429 ">
              <p style="margin-bottom:0;">Rule Id</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d119979e423 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">transitionName</strong>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d119979e429 ">
              <p style="margin-bottom:0;">Name of transition associated with rule</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d119979e423 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">objId</strong>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d119979e429 ">
              <p style="margin-bottom:0;">Object ID that rules were executed against</p>
            </td>

          </tr>
        </tbody>
      </table>