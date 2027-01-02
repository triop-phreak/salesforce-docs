---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a1d832c8084f87c0a1c897ae188633ae9069942d181cdbde901d2bcab4504d3
title: ComplianceEvaluationResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/apex-reference/ns-compliancemgmt/complianceevaluationresponse/apex-class-compliancemgmt-complianceevaluationresponse.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-class-compliancemgmt-complianceevaluationresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3db823cf50773fb6f9455cbaf2332f7b27d8e41783fe37aece11221f75cbe81
products:
  - Industry Solutions
---

# ComplianceEvaluationResponse Class

Represents the compliance evaluation response from a control evaluation. It's the output of the ComplianceEvaluation interface's evaluate method and includes two properties—evaluationResult and complianceControlLog.

## Namespace

[ComplianceMgmt](https://developer.salesforce.com/docs/industries/industries-common-dev/apex-namespace-compliancemgmt.md)

## Example



```apex
@VisibleApiVersion(minApiVersion='256')
global class ComplianceEvaluationResponse {
   EvaluationResult evaluationResult; // The compliance evaluation result.
   ComplianceControlLog complianceControlLog; // The business context and evidence attributes that need to be logged for compliance check.

   global ComplianceEvaluationResponse(EvaluationResult evaluationResult, ComplianceControlLog complianceControlLog) {
       this.evaluationResult = evaluationResult;
       this.complianceControlLog = complianceControlLog;
   }

   global EvaluationResult getEvaluationResult() {
       return this.evaluationResult;
   }

   global ComplianceControlLog getComplianceControlLog() {
       return this.complianceControlLog;
   }
}

```

- **[ComplianceEvaluationResponse Constructors](#complianceevaluationresponse-constructors)**

  Learn more about the constructors available with the `ComplianceEvaluationResponse` class.

- **[ComplianceEvaluationResponse Methods](#complianceevaluationresponse-methods)**

  Learn more about the methods available with the `ComplianceEvaluationResponse` class.

## ComplianceEvaluationResponse Constructors

Learn more about the constructors available with the `ComplianceEvaluationResponse` class.

The `ComplianceEvaluationResponse` class includes this constructor.

- **[ComplianceEvaluationResponse(evaluationResult, complianceControlLog)](#complianceevaluationresponseevaluationresult-compliancecontrollog)**

  Creates ComplianceEvaluationResponse object.

### `ComplianceEvaluationResponse(evaluationResult, complianceControlLog)`

Creates ComplianceEvaluationResponse object.

#### Signature

`public ComplianceEvaluationResponse(ComplianceMgmt.EvaluationResult evaluationResult, ComplianceMgmt.ComplianceControlLog complianceControlLog)`


#### Parameters

- _evaluationResult_

  - : Type: [ComplianceMgmt.EvaluationResult](https://developer.salesforce.com/docs/industries/industries-common-dev/evaluationresult/apex-class-compliancemgmt-evaluationresult.md#evaluationresult-class)

    The object that represents the compliance evaluation result from the control.

- _complianceControlLog_

  - : Type: [ComplianceMgmt.ComplianceControlLog](https://developer.salesforce.com/docs/industries/industries-common-dev/compliancecontrollog/apex-class-compliancemgmt-compliancecontrollog.md#compliancecontrollog-class)

    The object that contains the key-value pair to specify the controls to be included in logs.

## ComplianceEvaluationResponse Methods

Learn more about the methods available with the `ComplianceEvaluationResponse` class.

The `ComplianceEvaluationResponse` class includes these methods.

- **[getComplianceControlLog()](#getcompliancecontrollog)**

  Gets the `ComplianceControlLog` object that contains the details of the compliance control logs.

- **[getEvaluationResult()](#getevaluationresult)**

  Gets the `EvaluationResult` object that contains the details of the compliance evaluation result.

### `getComplianceControlLog()`

Gets the `ComplianceControlLog` object that contains the details of the compliance control logs.

#### Signature

`public ComplianceMgmt.ComplianceControlLog getComplianceControlLog()`


#### Return Value

Type: [ComplianceMgmt.ComplianceControlLog](https://developer.salesforce.com/docs/industries/industries-common-dev/compliancecontrollog/apex-class-compliancemgmt-compliancecontrollog.md#compliancecontrollog-class)

### `getEvaluationResult()`

Gets the `EvaluationResult` object that contains the details of the compliance evaluation result.

#### Signature

`public ComplianceMgmt.EvaluationResult getEvaluationResult()`


#### Return Value

Type: [ComplianceMgmt.EvaluationResult](https://developer.salesforce.com/docs/industries/industries-common-dev/evaluationresult/apex-class-compliancemgmt-evaluationresult.md#evaluationresult-class)
