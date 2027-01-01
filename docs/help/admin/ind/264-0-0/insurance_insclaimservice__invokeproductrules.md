---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2147a58791c2dc3bbbf780d46e8999238ed8335f0653239d2148c2bc80bfdb5d
title: InsClaimService:invokeProductRules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insclaimservice__invokeproductrules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimservice__invokeproductrules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86cb954905e4e125b18f665f674b2bda7b63f16bba2ded490a56fa1fcaf8d956
description: Use this service in claim flows to invoke underwriting rules you've added to a product.
products:
  - Insurance
release: "264"
---
# InsClaimService:invokeProductRules

Use this service in claim flows to invoke underwriting rules you've added to a product.

For example, if you'd added rules that send claims above a certain dollar amount to an underwriter for approval, this service invokes those rules.

Class: `InsClaimService`

Method: `invokeProductRules`

## How It Works

1. The service finds the claim object based on the `objectID` and extracts the products for that object based on that `objectID`.
2. Looks for the specified `transitionName`.
3. Runs the rules associated with the product and applicable to the `transitionName`.
    
    Evaluates each Involved Party instance and/or Involved Property instance separately for each claim product rule.
4. If any of the rules evaluate to true, the service executes the Vlocity action specified in those rules.
    
    For example, if the action specifies that a task be created, the service creates a task.
5. Looks for the value of the `includeStateTransition` option. If the value = `true`, the service looks for the state model for this object, finds the `fieldAPIName` value, and changes that value based on the transition.
6. Outputs the results of the evaluation for each rule on each Involved Party and/or Involved Property instance.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62650e116">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62650e122">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d62650e116 ">
              <p style="margin-bottom:0;">
                <code>includeStateTransition</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62650e122 ">
              <p>If true, the service changes the state field specified in the state model's <code>fieldAPIName</code> to the state specified in the transition.</p>
              <p style="margin-bottom:0;">If false, the service does not do any state transition.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d62650e116 ">
              <p style="margin-bottom:0;">
                <code>objectId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62650e122 ">
              <p style="margin-bottom:0;">The Claim Id or Claim Coverage Id to be queried.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d62650e116 ">
              <p style="margin-bottom:0;">
                <code>transitionName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62650e122 ">
              <p>The state transition name associated with the rules you want to run.</p>
              <p>The service will run only rules associated with the <code>transitionName</code> you specify.</p>
              <p style="margin-bottom:0;">To find a Transition Name, go to the state model for this object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d62650e116 ">
              <p style="margin-bottom:0;">
                <code>mode</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62650e122 ">
              <p>If <code>objectId</code> is a Claim Id, there are two possible <code>mode</code> values: <code>ItemMode</code> or <code>CoverageMode</code>. The <code>mode</code> parameter specifies what objects are evaluated for that Claim Id.</p>
              <ul>
                <li>
                  <p>Use <code>ItemMode</code> (the default) to evaluate product rules with Applicable Type defined as Claim. The service applies these rules to every ClaimItem record associated with the Claim Id. With ItemMode , the objects that are available to the rules engine are ClaimItem and Claim objects.</p>
                  <p>ItemMode is helpful for opening claim coverages at the end of a first notice of loss (for example, for the transition from Draft to Open). Imagine an auto accident involving two vehicles and three people. Any rules that evaluate as true can be used to call actions that call integration procedures to do things such as open the correct Claim Coverage for each Claim Item. Claim Coverages can include Collision for the first-party vehicle, Property Damage for the third-party vehicle, Bodily Injury for one of the drivers, and so on.</p>

                </li>

                <li>
                  <p>Use <code>CoverageMode</code> to evaluate product rules with Applicable Type defined as Claim Coverage. The service applies these rules to every Claim Coverage record associated with the ClaimId. With CoverageMode, the objects that are available to the rules engine are ClaimCoverage, InsurancePolicyCoverage, and Claim objects.</p>
                  <p>CoverageMode is helpful when running rules against all Claim Coverages on a claim. For example, use CoverageMode when determining if any waiting period rules apply. Such rules can trigger the transition from Open to Denied.</p>
                </li>

              </ul>
              <p style="margin-bottom:0;">If <code>objectId</code> is a Claim Coverage Id, the rules engine evaluates product rules with Applicable Type defined as ClaimCoverage. The service applies these rules to a single ClaimCoverageId. In this case, <code>mode</code> isn’t used because the service evaluates only one object, not multiple lower-level objects.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d62650e116 ">
              <p style="margin-bottom:0;">
                <code>falseTransitionState</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62650e122 ">
              <p>Optional.</p>
              <p>The state the service transitions the object to when all rules run by the service evaluate to false.</p>
              <p style="margin-bottom:0;">The service transitions the object to this state only if <code>includeStateTransition</code> = <code>true</code>.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service doesn't use anything in the input JSON.

## Output JSON

The service returns the rule evaluation for each instance of an Involved Property and/or Involved Party.

For this example, the inputs are:

- objectId = claimId
- transitionName = rule transition name

```
{
    "stateTransit": " updated ClaimStatus__c from Open to Closed",
    "canTransitState": true,
    "allFalse": false,
    "falseRules": {
        "Involved Property_a3lf4000000pcFUAAY": [
            {
                "ruleDetails": {
                    "instanceKey": "Involved Property_a3lf4000000pcFUAAY",
                    "involvedItemId": "a3lf4000000pcFUAAY",
                    "requirement name": "Maximum Aggregation Rule",
                    "conditions": "Pet.petType == 'dog' AND Pet.petBreed == 'Alaskan Husky' AND ptandev2__InsuranceClaim__c.ptandev2__ClaimStatus__c == 'Open'",
                    "message": "TestMessage",
                    "action method": "Product_Rule",
                    "action class": "IntegrationProcedureService",
                    "productId": "01tf4000004mGyhAAE",
                    "transitionName": "OpenToClosed",
                    "objectId": "a3qf4000000KtfKAAS"
                }
            }
        ],
        "Involved Injury Cat Husky_a3kf4000000pLEuAAM": [
            {
                "ruleDetails": {
                    "instanceKey": "Involved Injury Cat Husky_a3kf4000000pLEuAAM",
                    "involvedItemId": "a3kf4000000pLEuAAM",
                    "requirement name": "Maximum Aggregation Rule",
                    "conditions": "Pet.petType == 'dog' AND Pet.petBreed == 'Alaskan Husky' AND ptandev2__InsuranceClaim__c.ptandev2__ClaimStatus__c == 'Open'",
                    "message": "TestMessage",
                    "action method": "Product_Rule",
                    "action class": "IntegrationProcedureService",
                    "productId": "01tf4000004mGyhAAE",
                    "transitionName": "OpenToClosed",
                    "objectId": "a3qf4000000KtfKAAS"
                }
            }
        ]
    },
    "trueRules": {
        "Involved Injury Dog Husky_a3kf4000000pLEtAAM": [
            {
                "actionResults": {
                    "IPResult": {
                        "output": "TestOutput"
                    }
                },
                "ruleDetails": {
                    "instanceKey": "Involved Injury Dog Husky_a3kf4000000pLEtAAM",
                    "involvedItemId": "a3kf4000000pLEtAAM",
                    "requirement name": "Maximum Aggregation Rule",
                    "conditions": "Pet.petType == 'dog' AND Pet.petBreed == 'Alaskan Husky' AND ptandev2__InsuranceClaim__c.ptandev2__ClaimStatus__c == 'Open'",
                    "message": "TestMessage",
                    "action method": "Product_Rule",
                    "action class": "IntegrationProcedureService",
                    "productId": "01tf4000004mGyhAAE",
                    "transitionName": "OpenToClosed",
                    "objectId": "a3qf4000000KtfKAAS"
                }
            }
        ]
    }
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62650e357">
              <p style="margin-bottom:0;">Key</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62650e363">
              <p style="margin-bottom:0;">Value</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d62650e357 ">
              <p style="margin-bottom:0;">
                <code>stateTransit</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d62650e363 ">
              <p style="margin-bottom:0;">Describes what the service changed in the Status field on claim object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d62650e357 ">
              <p style="margin-bottom:0;">
                <code>canTransitState</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d62650e363 ">
              <p><code>true</code> or <code>false</code> </p>
              <p style="margin-bottom:0;">Tells whether or not the service transitions the object to a new state.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d62650e357 ">
              <p style="margin-bottom:0;">
                <code>allFalse</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d62650e363 ">
              <p>If all of the rules run by the service evaluate to false, <code>allFalse</code> = <code>true</code>.</p>
              <p style="margin-bottom:0;">If any of the rules run by the service evaluates to true, <code>allFalse</code> = <code>false</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d62650e357 ">
              <p style="margin-bottom:0;">
                <code>falseRules</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d62650e363 ">
              <p>An array of one or more <code>ruleDetails</code>.</p>
              <p style="margin-bottom:0;">Includes all rules run by the service that evaluate to false.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d62650e357 ">
              <p style="margin-bottom:0;">
                <code>trueRules</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d62650e363 ">
              <p>An array of one or more <code>actionResults</code> and <code>ruleDetails</code>.</p>
              <p>Includes all rules run by the service that evaluate to true.</p>
              <p style="margin-bottom:0;">Appears only if <code>allFalse</code> = <code>false</code>. That is, one or more of the rules run by the service evaluated to true.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d62650e357 ">
              <p style="margin-bottom:0;">
                <code>error</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d62650e363 ">
              <p>Any errors encountered by the service.</p>
              <p style="margin-bottom:0;">If the value is ok, no error messages appear on the UI.</p>
            </td>

          </tr>
        </tbody>
      </table>

The `falseRules` and `trueRules` arrays both include `ruleDetails` key/value pairs.

```
"ruleDetails": {
                    "instanceKey": "Involved Property_a3lf4000000pcFUAAY",
                    "involvedItemId": "a3lf4000000pcFUAAY",
                    "requirement name": "Maximum Aggregation Rule",
                    "conditions": "Pet.petType == 'dog' AND Pet.petBreed == 'Alaskan Husky' AND ptandev2__InsuranceClaim__c.ptandev2__ClaimStatus__c == 'Open'",
                    "message": "TestMessage",
                    "action method": "Product_Rule",
                    "action class": "IntegrationProcedureService",
                    "productId": "01tf4000004mGyhAAE",
                    "transitionName": "OpenToClosed",
                    "objectId": "a3qf4000000KtfKAAS"
                }"ruleDetails": {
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
 "trueRules": {
        "Involved Injury Dog Husky_a3kf4000000pLEtAAM": [
            {
                "actionResults": {
                    "IPResult": {
                        "output": "TestOutput"
                    }
                },
                "ruleDetails": {
                    "instanceKey": "Involved Injury Dog Husky_a3kf4000000pLEtAAM",
                    "involvedItemId": "a3kf4000000pLEtAAM",
                    "requirement name": "Maximum Aggregation Rule",
                    "conditions": "Pet.petType == 'dog' AND Pet.petBreed == 'Alaskan Husky' AND ptandev2__InsuranceClaim__c.ptandev2__ClaimStatus__c == 'Open'",
                    "message": "TestMessage",
                    "action method": "Product_Rule",
                    "action class": "IntegrationProcedureService",
                    "productId": "01tf4000004mGyhAAE",
                    "transitionName": "OpenToClosed",
                    "objectId": "a3qf4000000KtfKAAS"
                }
            }
        ]
    }
```

## Examples

The service is typically used when you want rules to determine whether a claim can be automatically approved, or go to an underwriter for further consideration.