---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c9c30b8ecb52b402c9135c2bfe35e7c279d6e310bb4330817f20e161306fbe7
title: InsQuoteService:invokeProductRules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insquoteservice__invokeproductrules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__invokeproductrules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 160a39b4e15be13ffb6246556593385da7562f42911e832661ee72db3c690435
description: Use this service in quote flows to invoke underwriting rules you've added to a product.
products:
  - Insurance
release: "264"
---
# InsQuoteService:invokeProductRules

Use this service in quote flows to invoke underwriting rules you've added to a product.

For example, if you'd added rules that send certain quotes to an underwriter for approval, this service invokes those rules.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

Before this service runs, the system runs a guest user check.

This service can be used by guest users. A guest user who's running an OmniScript, Integration Procedure, or UI task will be able to continue; this service will run. However, the `quoteId` and `opportunityId` are encrypted in these cases, so guest users cannot see these Ids.

Class: `InsQuoteService`

Method: `invokeProductRules`

## How It Works

1. The service finds the quote object based on the `objectID` and extracts the products for that object based on that `objectID`. The service queries the quote object's line items.
2. Looks for the specified `transitionName`.
3. Runs the rules associated with the product and applicable to the `transitionName`.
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d273238e142">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d273238e148">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d273238e142 ">
              <p style="margin-bottom:0;">
                <code>includeStateTransition</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d273238e148 ">
              <p>If true, the service changes the state field specified in the state model's <code>fieldAPIName</code> to the state specified in the transition.</p>
              <p style="margin-bottom:0;">If false, the service does not do any state transition.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d273238e142 ">
              <p style="margin-bottom:0;">
                <code>objectId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d273238e148 ">
              <p style="margin-bottom:0;">The quote object Id.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d273238e142 ">
              <p style="margin-bottom:0;">
                <code>transitionName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d273238e148 ">
              <p>The state transition name associated with the rules you want to run.</p>
              <p>The service will run only rules associated with the transitionName you specify.</p>
              <p style="margin-bottom:0;">To find a Transition Name, go to the state model for this object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d273238e142 ">
              <p style="margin-bottom:0;">
                <code>falseTransitionState</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d273238e148 ">
              <p>Optional.</p>
              <p>The state the service transitions the quote object to when all rules run by the service evaluate to false.</p>
              <p style="margin-bottom:0;">The service transitions the object to this state only if <code>includeStateTransition</code> = true.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d273238e142 ">logResults (Optional)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d273238e148 ">
              <ul>
                <li>true: Use this to have results logged (this is the default).</li>

                <li>false: Use this if you do not want to log results.</li>

              </ul>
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

This JSON includes these key/value pairs:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d273238e306">
              <p style="margin-bottom:0;">Key</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d273238e312">
              <p style="margin-bottom:0;">Value</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d273238e306 ">
              <p style="margin-bottom:0;">
                <code>allFalse</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d273238e312 ">
              <p>If all of the rules run by the service evaluate to false, allFalse = true.</p>
              <p style="margin-bottom:0;">If any of the rules run by the service evaluates to true, allFalse = false.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d273238e306 ">
              <p style="margin-bottom:0;">
                <code>canTransitState</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d273238e312 ">
              <p>true or false</p>
              <p style="margin-bottom:0;">Tells whether or not the service transitions the object to a new state.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d273238e306 ">
              <p style="margin-bottom:0;">
                <code>error</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d273238e312 ">
              <p>Any errors encountered by the service.</p>
              <p style="margin-bottom:0;">If the value is ok, no error messages appear on the UI.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d273238e306 ">
              <p style="margin-bottom:0;">
                <code>falseRules</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d273238e312 ">
              <p>An array of one or more ruleDetails.</p>
              <p style="margin-bottom:0;">Includes all rules run by the service that evaluate to false.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d273238e306 ">
              <p style="margin-bottom:0;">
                <code>stateTransit</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d273238e312 ">
              <p style="margin-bottom:0;">Describes what the service changed in the Status field on the quote, policy (asset), contract, or claim object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d273238e306 ">
              <p style="margin-bottom:0;">
                <code>trueRules</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d273238e312 ">
              <p>An array of one or more actionResults and ruleDetails.</p>
              <p>Includes all rules run by the service that evaluate to true.</p>
              <p style="margin-bottom:0;">Appears only if allFalse = false. That is, one or more of the rules run by the service evaluated to true.</p>
            </td>

          </tr>
        </tbody>
      </table>

The `falseRules` and `trueRules` arrays both include ruleDetails key/value pairs.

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

The service is typically used when you need to use rules to decide whether a quote can be automatically approved or needs to go to an underwriter for further consideration. To see a working example of this service, download one of these items into your org:

- [Watercraft Quote](https://c.na78.visual.force.com/apex/processlibraryscreen3?library=abqo0000000pasqgaw&processid=abs1n000000gmajwas&cardid=abpo00000008oznga2)
- [BOP Quote](https://c.na78.visual.force.com/apex/processlibraryscreen3?library=abqo0000000pasqgaw&processid=abs1n000000cacuwas&cardid=abpo00000008ozlga2)