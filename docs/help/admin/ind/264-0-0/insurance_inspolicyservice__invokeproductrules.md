---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0cc3c092658828cc6695d1bf33efdd290b8c67a4acebf018f8bebd6eccf6e7e0
title: InsPolicyService:invokeProductRules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inspolicyservice__invokeproductrules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__invokeproductrules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55c98cc6fbe74ee178872ff4d2124cf35105716e4bb577f7c0003215dc03ca16
description: Use this service with a policy to invoke underwriting rules you've added to a product.
products:
  - Insurance
release: "264"
---
# InsPolicyService:invokeProductRules

Use this service with a policy to invoke underwriting rules you've added to a product.

For example, if you'd added rules that send certain policies to an underwriter for approval, this service invokes those rules.

Class: `InsPolicyService`

Method: `invokeProductRules`

## How It Works

1. Finds the policy (asset) based on the `objectID` and extracts the products for that object based on that `objectID`.
2. Looks for the specified `transitionName`.
3. Runs the rules associated with the product and applicable to the `transitionName`
4. If any of the rules evaluate to true, the service executes the Vlocity action specified in those rules.
    
    For example, if the action specifies that a task is created, the service creates a task.
5. Looks for the value of the `includeStateTransition` option. If the value = true, the service looks for the state model for this object, finds the `fieldAPIName` value, and changes that value based on the transition.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d131856e123">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d131856e129">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d131856e123 ">
              <p style="margin-bottom:0;">
                <code>includeStateTransition</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d131856e129 ">
              <p>If true, the service changes the state field specified in the state model's <code>fieldAPIName</code> to the state specified in the transition.</p>
              <p style="margin-bottom:0;">If false, the service does not do any state transition.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d131856e123 ">
              <p style="margin-bottom:0;">
                <code>objectId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d131856e129 ">
              <p style="margin-bottom:0;">The policy (asset) Id queried.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d131856e123 ">
              <p style="margin-bottom:0;">
                <code>transitionName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d131856e129 ">
              <p>The state transition name associated with the rules you want to run.</p>
              <p>The service will run only rules associated with the <code>transitionName</code> you specify.</p>
              <p style="margin-bottom:0;">To find a Transition Name, go to the state model for this object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d131856e123 ">
              <p style="margin-bottom:0;">
                <code>falseTransitionState</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d131856e129 ">
              <p>Optional.</p>
              <p>The state the service transitions the object to when all rules run by the service evaluate to false.</p>
              <p style="margin-bottom:0;">The service transitions the object to this state only if <code>includeStateTransition</code> = true.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service doesn't use anything in the input JSON.

## Output JSON

The service returns several key/value pairs, an array of rules evaluated to false, and an array of rules evaluated to true.

```
{
	"stateTransit": " updated Status from Submit to Underwriting",
	"canTransitState": true,
	"allFalse": false,
	"falseRules": [...]
	"trueRules": [...]
	"error": "OK"
}
```

This JSON includes the following key/value pairs:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d131856e273">
              <p style="margin-bottom:0;">Key</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d131856e279">
              <p style="margin-bottom:0;">Value</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d131856e273 ">
              <p style="margin-bottom:0;">
                <code>stateTransit</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d131856e279 ">
              <p style="margin-bottom:0;">Describes what the service changed in the Status field on the policy (asset) object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d131856e273 ">
              <p style="margin-bottom:0;">
                <code>canTransitState</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d131856e279 ">
              <p><code>true</code> or <code>false</code> </p>
              <p style="margin-bottom:0;">Tells whether or not the service transitions the object to a new state.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d131856e273 ">
              <p style="margin-bottom:0;">
                <code>allFalse</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d131856e279 ">
              <p>If all of the rules run by the service evaluate to false, <code>allFalse</code> = <code>true</code>.</p>
              <p style="margin-bottom:0;">If any of the rules run by the service evaluates to true, <code>allFalse</code> = <code>false</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d131856e273 ">
              <p style="margin-bottom:0;">
                <code>falseRules</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d131856e279 ">
              <p>An array of one or more <code>ruleDetails</code>.</p>
              <p style="margin-bottom:0;">Includes all rules run by the service that evaluate to false.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d131856e273 ">
              <p style="margin-bottom:0;">
                <code>trueRules</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d131856e279 ">
              <p>An array of one or more <code>actionResults</code> and <code>ruleDetails</code>.</p>
              <p>Includes all rules run by the service that evaluate to true.</p>
              <p style="margin-bottom:0;">Appears only if <code>allFalse</code> = <code>false</code>. That is, one or more of the rules run by the service evaluated to true.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d131856e273 ">
              <p style="margin-bottom:0;">
                <code>error</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d131856e279 ">
              <p>Any errors encountered by the service.</p>
              <p style="margin-bottom:0;">If the value is ok, no error messages appear on the UI.</p>
            </td>

          </tr>
        </tbody>
      </table>

The `falseRules` and `trueRules` arrays both include `ruleDetails` key/value pairs.

```
"ruleDetails": {
	"requirement name": "Operator Points >4",
	"conditions": "wcOperator.opPoints > 4",
	"message": "The applicant's prior citations require underwriting review prior to issuance.",
	"action method": "ReferToUnderwriting",
	"action class": "DROpenImplementationClass",
	"productId": "01tf4000001lKNQAA2",
	"transitionName": "Submit>Underwrite",
	"objectId": "0Q0f4000000ADatCAG"
}
```

The `trueRules` array includes one or more `actionResults`, additional key/value pairs, and `rulesDetails`.

The `actionResults` are the output of the Vlocity action class and action method invoked by the service.

```
"trueRules": [
	{
		"actionResults": {
			"Task_1": [
				{
					"UpsertSuccess": true,
					"Id": "00Tf400000LNkx9EAD",
					"ActivityDate": "2018-05-21",
					"WhatId": "0Q0f4000000ADatCAG",
					"Description": "The value of this vessel requires underwriting review.",
					"Subject": "Total Value"
				}
			],
			"error": "OK",
			"responseType": "SObject"
		},
		"ruleDetails": {
			"requirement name": "Total Value",
			"conditions": "WC.wcValue > 250000",
			"message": "The value of this vessel requires underwriting review.",
			"action method": "ReferToUnderwriting",
			"action class": "DROpenImplementationClass",
			"productId": "01tf4000001lKNQAA2",
			"transitionName": "Submit>Underwrite",
			"objectId": "0Q0f4000000ADatCAG"
		}
	},
}
],
```

## Examples

The service is typically used when you need to use rules to decide whether a policy can be automatically acted on, or it needs to go to an underwriter for further consideration. To see a working example of this service, download one of these items into your org:

- [Watercraft Quote](https://c.na78.visual.force.com/apex/processlibraryscreen3?library=abqo0000000pasqgaw&processid=abs1n000000gmajwas&cardid=abpo00000008oznga2)
- [BOP Quote](https://c.na78.visual.force.com/apex/processlibraryscreen3?library=abqo0000000pasqgaw&processid=abs1n000000cacuwas&cardid=abpo00000008ozlga2)