---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf5ca891429246338f4bc24e9d310bfb1f434d1ae1b18e6ed1ff6de61db6dddd
title: ComplianceEvaluation Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/apex-reference/ns-compliancemgmt/complianceevaluation/apex-interface-compliancemgmt-complianceevaluation.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-interface-compliancemgmt-complianceevaluation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d44b975b637c700a11fc8a7b98cabc9587683c83f13786c0da6a790e8e650a7b
products:
  - Industry Solutions
---

# ComplianceEvaluation Interface

Contains a method to evaluate compliance control. Add logic to compute compliance in the evaluate(var1) method by using the data from ControlEvaluationInput class.

## Namespace

[ComplianceMgmt](https://developer.salesforce.com/docs/industries/industries-common-dev/apex-namespace-compliancemgmt.md)

## Usage

Evaluates compliance by passing the parameter name and value.

- **[ComplianceEvaluation Methods](#complianceevaluation-methods)**

  Learn more about the methods available with the `ComplianceEvaluation` interface.

- **[ComplianceEvaluation Example Implementation](#complianceevaluation-example-implementation)**

  Refer to the example implementation of the ComplianceEvaluation interface to evaluate the compliance.

## ComplianceEvaluation Methods

Learn more about the methods available with the `ComplianceEvaluation` interface.

The `ComplianceEvaluation` interface includes these methods.

- **[evaluate(var1)](#evaluatevar1)**

  Evaluates compliance by using ControlEvaluationInput class.

### `evaluate(var1)`

Evaluates compliance by using ControlEvaluationInput class.

#### Signature

`public ComplianceMgmt.ComplianceEvaluationResponse evaluate(ComplianceMgmt.ControlEvaluationInput var1)`


#### Parameters

- _var1_

  - : Type: [ComplianceMgmt.ControlEvaluationInput](https://developer.salesforce.com/docs/industries/industries-common-dev/controlevaluationinput/apex-class-compliancemgmt-controlevaluationinput.md#controlevaluationinput-class)

    The input class to perform an evaluation.

#### Return Value

Type: [ComplianceMgmt.ComplianceEvaluationResponse](https://developer.salesforce.com/docs/industries/industries-common-dev/complianceevaluationresponse/apex-class-compliancemgmt-complianceevaluationresponse.md#complianceevaluationresponse-class)

The output class that represents compliance evaluation response from a control evaluation.

## ComplianceEvaluation Example Implementation

Refer to the example implementation of the ComplianceEvaluation interface to evaluate the compliance.

This is an example implementation of the `ComplianceMgmt.ComplianceEvaluation` interface.



```apex
@VisibleApiVersion(minApiVersion='256')
global interface ComplianceEvaluation {
// Evaluates compliance by passing the parameter name/value.
ComplianceEvaluationResponse evaluate(ControlEvaluationInput input);
}

```

This example tests the implementation:



```class
global class TestImpl implements ComplianceMgmt.ComplianceEvaluation {
        global ComplianceMgmt.ComplianceEvaluationResponse evaluate(ComplianceMgmt.ControlEvaluationInput input) {
            ComplianceMgmt.ControlInput controlInput = new ComplianceMgmt.ControlInput('Param1', ComplianceMgmt.ControlInputType.RecordId);
            Account account = [SELECT Name,ShippingCountry FROM Account WHERE Id=:input.getControlInputValue(controlInput)];
            boolean iscompliant = false;
            String complianceMessage = String.format(System.Label.testLabelWithMergeFields , new List<String>{ account.Name });
            String complianceLogMessage = null;
            if (account.ShippingCountry != 'USA') {
                iscompliant = true;
                complianceLogMessage = 'Is compliant';
            } else {
                complianceLogMessage = 'Not compliant';
            }
            ComplianceMgmt.EvaluationResult result = new ComplianceMgmt.EvaluationResult(iscompliant, complianceMessage, complianceLogMessage);
            ComplianceMgmt.ComplianceControlLog logConfig = new ComplianceMgmt.ComplianceControlLog();
            logConfig.addLog('key1', 'value1');
            ComplianceMgmt.ComplianceEvaluationResponse response = new ComplianceMgmt.ComplianceEvaluationResponse(result, logConfig);
            return response;
        }
    }
```
