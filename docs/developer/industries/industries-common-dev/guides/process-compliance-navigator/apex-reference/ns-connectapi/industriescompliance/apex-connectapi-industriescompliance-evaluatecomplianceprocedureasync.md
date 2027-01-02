---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7233247f0535462dea1aa920e9e4abe701a8989c6012320f55c0ce9bfcd5fac0
title: evaluateComplianceProcedureAsync(procedureName, evaluationInputs)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/apex-reference/ns-connectapi/industriescompliance/apex-connectapi-industriescompliance-evaluatecomplianceprocedureasync.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-industriescompliance-evaluatecomplianceprocedureasync.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66ba7fce3b97a8f49914669e2402ab4b699d49ae344e2b55a2b34daf9e18f29a
products:
  - Industry Solutions
---

# `evaluateComplianceProcedureAsync(procedureName, evaluationInputs)`

Asynchronously evaluate a compliance procedure with the business context.

## API Version

65.0

## Requires Chatter

No

## Signature

`public static ConnectApi.ComplianceProcedureAsyncEvaluationRepresentation evaluateComplianceProcedureAsync(String procedureName, ConnectApi.ComplianceProcedureEvaluationRequest evaluationInputs)`


## Parameters

- _procedureName_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    Name of the compliance procedure for which the evaluation is done asynchronously.

- _evaluationInputs_

  - : Type: [ConnectApi.ComplianceProcedureEvaluationRequest](https://developer.salesforce.com/docs/industries/industries-common-dev/input-classes/apex-connectapi-input-compliance-procedure-evaluation-request.md)

    Details for the evaluation process.

## Return Value

Type: [ConnectApi.ComplianceProcedureAsyncEvaluationRepresentation](https://developer.salesforce.com/docs/industries/industries-common-dev/output-classes/apex-connectapi-output-compliance-procedure-async-evaluation.md)

## Usage

You must have these Permission Set Licenses in your org to use the compliance procedure APIs.

- Compliance User
- Rule Engine Runtime
- Context Service Runtime
- Decision Explainer Service Access

## Example



```apex

public class EvaluationAsync {
  public void evaluationAsync() {
    List<ConnectApi.ComplianceProcedureBusinessContext> bizContextList =
      new List<ConnectApi.ComplianceProcedureBusinessContext>();

    ConnectApi.ComplianceProcedureBusinessContext bizContext =
      new ConnectApi.ComplianceProcedureBusinessContext();
    bizContext.paramName = 'Acc';
    bizContext.paramValue = '001xx000003GYiCAAW';

    ConnectApi.ComplianceProcedureBusinessContext bizContext2 =
      new ConnectApi.ComplianceProcedureBusinessContext();
    bizContext2.paramName = 'Con';
    bizContext2.paramValue = '003xx000004WhFqAAK';
    bizContextList.add(bizContext);
    bizContextList.add(bizContext2);

    String procedureAPIName = 'VP';
    ConnectApi.ComplianceProcedureEvaluationInfo procInputReq =
      new ConnectApi.ComplianceProcedureEvaluationInfo();
    procInputReq.transactionKey = 'someKey';
    procInputReq.inContextOf = 'a00xx000000boXlAAI';
    procInputReq.businessContext = bizContextList;

    List<ConnectApi.ComplianceProcedureEvaluationInfo> inputList =
      new List<ConnectApi.ComplianceProcedureEvaluationInfo>{procInputReq};
    ConnectApi.ComplianceProcedureEvaluationRequest input =
      new ConnectApi.ComplianceProcedureEvaluationRequest();
    input.evaluations = inputList;

    // Call API
    ConnectApi.ComplianceProcedureAsyncEvaluationRepresentation response =
     ConnectApi
       .IndustriesCompliance
       .evaluateComplianceProcedureAsync(procedureAPIName, input);
     System.debug('Response**********' + response);
  }
}

// Execute the method
EvaluationAsync evaluationAsync = new EvaluationAsync();
evaluationAsync.evaluationAsync();

```
