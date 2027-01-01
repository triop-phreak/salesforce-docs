---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6972451f04d991a088642eef69d13079047922f0b9d3aa4882d489c718b0cb35
title: InsQuoteService:invokeRules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insquoteservice__invokerules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__invokerules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3ed1cd0b78f863af01b87202fd56fae37b40cb49abe2e24da1e42dab3f09fdf
description: Use this service to Invoke state transition rules associated with a target state transition on a target quote.
products:
  - Insurance
release: "264"
---
# InsQuoteService:invokeRules

Use this service to Invoke state transition rules associated with a target state transition on a target quote.

If the rules satisfy the transition criteria, this service executes actions associated with the transition, optionally logs the results of the rule executions, and transitions the target quote to the new state.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

Before this service runs, the system runs a guest user check.

This service can be used by guest users. A guest user who's running an OmniScript, Integration Procedure, or UI task will be able to continue; this service will run. However, the `quoteId` and `opportunityId` are encrypted in these cases, so guest users cannot see these Ids.

Class: `InsQuoteService`

Method: `invokeRules`

## How It Works

1. This service retrieves the object specified by the **quoteId** option.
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77966e145">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77966e151">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d77966e145 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">quoteID</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77966e151 ">
              <p>Required.</p>
              <p style="margin-bottom:0;" id="insurance_insquoteservice__invokerules__uuid-8a8d6f3e-6dbc-af00-c82a-71fbd000c613_para-idm1883247908884776"><a name="insurance_insquoteservice__invokerules__uuid-8a8d6f3e-6dbc-af00-c82a-71fbd000c613_para-idm1883247908884776"><!-- --></a>The <code>QuoteId</code>, or the encrypted <code>QuoteId</code> if the
                request is for a customer or guest user.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d77966e145 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">toState</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77966e151 ">
              <p>Required</p>
              <p style="margin-bottom:0;">State to move target quote to based on state
                transition criteria</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d77966e145 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">lastDefaultState</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77966e151 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">Name of last default state of target
                quote</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d77966e145 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">invokeStateTransitionRules</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77966e151 ">
              <p>Optional</p>
              <p><strong class="uicontrol">true</strong> Use to have state
                transition rules invoked. This is the
                default.</p>
              <p style="margin-bottom:0;"><strong class="uicontrol">false</strong> Use if you do not want
                to invoke state transition rules.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d77966e145 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">invokeProductRules</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77966e151 ">
              <p>Optional</p>
              <p><strong class="uicontrol">true</strong> Use to have product
                rules invoked. This is the default.</p>
              <p style="margin-bottom:0;"><strong class="uicontrol">false</strong>
                Use if you do not want to invoked product rules.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d77966e145 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">invokeActionType</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77966e151 ">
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
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d77966e145 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">actionScope</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77966e151 ">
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
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d77966e145 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">logResults</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77966e151 ">
              <p>Optional</p>
              <p><strong class="uicontrol">true</strong> Use to have results
                logged. This is the default.</p>
              <p style="margin-bottom:0;"><strong class="uicontrol">false</strong> Use if
                you do not want to log results.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d77966e145 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">fromNoneState</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77966e151 ">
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
    "quoteId": "02i3h0000009OqCAAU",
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
    "transition": true,
    "transitedState": "Review",
    "stateTransitionRules": {
        "result": true,
        "ruleDetails": [{
            "result": true,
            "conditions": "Quote.Status == 'Draft'",
            "name": "Status is Draft",
            "ruleId": "a5Q6g0000005vSPEAY",
            "transitionName": "Draft > Review",
            "objId": "02i3h0000009OqCAAU"
        }, {
            "result": false,
            "conditions": "Quote.Name == 'Test'",
            "name": "Name is Test",
            "ruleId": "a5Q6g0000005vSPEAZ",
            "transitionName": "Draft > Review",
            "objId": "02i3h0000009OqCAAU"
        }]
    },
    "productRules": {
        "allFalse": false,
        "trueRules": {
            "Quote": [{
                "ruleDetails": {
                    "ruleId": "a5Q6g0000005vSPEBX",
                    "objectId": "02i3h0000009OqCAAU",
                    "transitionName": "Draft > Review",
                    "productId": "01t6g000000RzFAAA0",
                    "action class": null,
                    "action method": null,
                    "message": "Name is not blank",
                    "conditions": "Quote.Name != ''",
                    "requirement name": "Name is not blank"
                } 
            }]
        },
        "falseRules": {
            "Quote": [{
                "ruleDetails": {
                    "ruleId": "a5Q6g0000005vSPEBX",
                    "objectId": "02i3h0000009OqCAAU",
                    "transitionName": "Draft > Review",
                    "productId": "01t6g000000RzFAAA0",
                    "action class": null,
                    "action method": null,
                    "message": "Name is blank",
                    "conditions": "Quote.Name == ''",
                    "requirement name": "Name is blank"
                } 
            }]
        }
    }
}
```

## Result Description

**result** Overall result of executed rules. If true, the target object is transitioned to **toState**. If false, the target state remains the same or transitions to the **Alternate** state defined on the state transition.

**ruleDetails** List of the executed rules and their results

This JSON includes these key/value pairs:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77966e484">
              <p style="margin-bottom:0;">Key</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77966e490">
              <p style="margin-bottom:0;">Value</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d77966e484 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">conditions</strong>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d77966e490 ">
              <p style="margin-bottom:0;">Rule condition</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d77966e484 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">name</strong>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d77966e490 ">
              <p style="margin-bottom:0;">Name of rule</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d77966e484 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">objId</strong>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d77966e490 ">
              <p style="margin-bottom:0;">Object ID that rules were executed against</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d77966e484 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">result</strong>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d77966e490 ">
              <p style="margin-bottom:0;">Result of rule condition evaluation against target quote</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d77966e484 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">ruleId</strong>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d77966e490 ">
              <p style="margin-bottom:0;">Rule Id</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d77966e484 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">transitionName</strong>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d77966e490 ">
              <p style="margin-bottom:0;">Name of transition associated with rule</p>
            </td>

          </tr>
        </tbody>
      </table>