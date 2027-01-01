---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d20722ea088a5b0e0a471fb03cdbcd23e3b7d25f2fd03e735f6e71df386b662d
title: InsClaimCoverageService:invokeProductRules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insclaimcoverageservice__invokeproductrules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimcoverageservice__invokeproductrules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b31cbf23c5d4a2d24a426a5494a498a93e643e290c5c3184651ee81e038ae2ca
description: Use this service when creating claim coverages to invoke product rules for state transitions.
products:
  - Insurance
release: "264"
---
# InsClaimCoverageService:invokeProductRules

Use this service when creating claim coverages to invoke product rules for state transitions.

Class: `InsClaimCoverageService`

Method: `invokeProductRules`

## How It Works

1. Finds the claim object based on the `objectID` and extracts the products for that object based on that `objectID`.
2. Looks for the specified `transitionName`.
3. Runs the rules associated with the product and applicable to the `transitionName`.
    
    Evaluates each Involved Party instance and/or Involved Property instance separately for each claim coverage product rule.
4. If any of the rules evaluate to true, the service executes the Vlocity action specified in those rules.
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d285790e127">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d285790e133">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d285790e127 ">
              <p style="margin-bottom:0;">
                <code>includeStateTransition</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d285790e133 ">
              <p>If true, the service changes the state field specified in the state
                model's <code>fieldAPIName</code> to the state specified in the
                transition.</p>
              <p style="margin-bottom:0;">If false, the service does not do any state
                transition.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d285790e127 ">
              <p style="margin-bottom:0;">
                <code>mode</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d285790e133 ">
              <p style="margin-bottom:0;">If set to <code>CoverageMode</code>, runs
                <code>InsuranceClaimCoverages__c</code> rules only.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d285790e127 ">
              <p style="margin-bottom:0;">
                <code>objectId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d285790e133 ">
              <p style="margin-bottom:0;">The Claim Id to be queried.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d285790e127 ">
              <p style="margin-bottom:0;">
                <code>transitionName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d285790e133 ">
              <p>The state transition name associated with the rules you want to
                run.</p>
              <p>The service will run only rules associated with the
                <code>transitionName</code> you specify.
              </p>
              <p style="margin-bottom:0;">To find a
                Transition Name, go to the state model for this object.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service doesn't take an input JSON.

## Output JSON

The service returns the rule evaluation for each instance of an Involved Property and/or Involved Party.

Here's the structure of the output JSON:

```
{
  "falseRules" : {
    "<String identifier>" : [
      {
        "ruleDetails": {
          "requirement name": <ProductRequirement__c.Name>,
          "conditions": <ProductRequirement__c.Conditions__c>,
          "message": <ProductRequirement__c.Message__c>,
          "action method": <ProductRequirement__c.VlocityActionId__r.InvokeMethodName__c>,
          "action class": <ProductRequirement__c.VlocityActionId__r.InvokeClassName__c>,
          "productId": <ProductRequirement__c.Product2Id__c>,
          "transitionName": <input transitionName>,
          "objectId": <input objectid>,
          "ruleId": <<ProductRequirement__c.Id>
        }
      }
    ]
  }
},  
  "trueRules": {
    "<String identifier>" : [
      {
        "ruleDetails": {
          "requirement name": <ProductRequirement__c.Name>,
          "conditions": <ProductRequirement__c.Conditions__c>,
          "message": <ProductRequirement__c.Message__c>,
          "action method": <ProductRequirement__c.VlocityActionId__r.InvokeMethodName__c>,
          "action class": <ProductRequirement__c.VlocityActionId__r.InvokeClassName__c>,
          "productId": <ProductRequirement__c.Product2Id__c>,
          "transitionName": <input transitionName>,
          "objectId": <input objectid>,
          "ruleId": <<ProductRequirement__c.Id>
        }
      }
    ]
  },
  "transitionSuccess": <Boolean, transition result>,
  "stateTransit": <message with the object's state field, the old state, and the new state.>,
  "canTransitState": <Boolean. determine if the object has fulfilled its transit criterria>,
  "allFalse": <Boolean, if no rule executed true.>
}
```

Here's an example of an output JSON with rules that have evaluated to false and rules that have evaluated to true:

```
{
  "falseRules": {
    "PetBodilyInjury_BMW 735i_a4m5w000000p6DE": [
      {
        "ruleDetails": {
          "requirement name": "Maximum Aggregation Rule",
          "conditions": "TardisCoverage.EACHPERSON == 30800",
          "message": "TestMessage",
          "action method": "Product_Rule",
          "action class": "IntegrationProcedureService",
          "productId": "01t5w00000E0L8xAAF",
          "transitionName": "OpenToClosed",
          "objectId": "a4J5w000001Z3ElEAK",
          "ruleId": "a5L5w000003Tl7EEAS"
        }
      }
    ]
  },
  "trueRules": {
    "PetBodilyInjury_BMW 735i Owner_a4m5w000000p6DE": [
      {
        "actionResults": {
          "IPResult": {
            "output": "TestOutput"
          }
        },
        "ruleDetails": {
          "requirement name": "Maximum Aggregation Rule",
          "conditions": "TardisCoverage.EACHPERSON == 30800",
          "message": "TestMessage",
          "action method": "Product_Rule",
          "action class": "IntegrationProcedureService",
          "productId": "01t5w00000E0L8xAAF",
          "transitionName": "OpenToClosed",
          "objectId": "a4J5w000001Z3EmEAK",
          "ruleId": "a5L5w000003Tl7EEAS"
        }
      }
    ]
  },
  "transitionSuccess": true,
  "stateTransit": " updated ClaimStatus__c from Open to Closed",
  "canTransitState": true,
  "allFalse": false
}
```