---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2283ca1dcd8cc2e092b142619d1cdbb5af27be0e2ad9587c0c4138837c87ae7
title: evaluateComplianceProcedure(evaluationInputs, procedureName)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/apex-reference/ns-connectapi/industriescompliance/apex-connectapi-industriescompliance-evaluatecomplianceprocedure.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-industriescompliance-evaluatecomplianceprocedure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7de985bf1586f90baa7e87120729bfeafd52972e7c380f5e46dd77845ca19c95
products:
  - Industry Solutions
---

# `evaluateComplianceProcedure(evaluationInputs, procedureName)`

Evaluate a compliance procedure with a business context.

## API Version

65.0

## Signature

`public static ConnectApi.ComplianceProcedureEvaluationResponse evaluateComplianceProcedure(ConnectApi.ComplianceProcedureEvaluationRequest evaluationInputs, String procedureName)`

## Parameters

- _evaluationInputs_

  - : Type: [ConnectApi.ComplianceProcedureEvaluationRequest](https://developer.salesforce.com/docs/industries/industries-common-dev/input-classes/apex-connectapi-input-compliance-procedure-evaluation-request.md)

    Details for the evaluation process.

- _procedureName_

  - : Type: String

    Name of the compliance procedure that must be evaluated.

## Return Value

Type: [ConnectApi.ComplianceProcedureEvaluationResponse](https://developer.salesforce.com/docs/industries/industries-common-dev/output-classes/apex-connectapi-output-compliance-procedure-evaluation-response.md)

Evaluation result for a compliance procedure.

## Example



```apex
public class evaluate {

    public void evaluate() {

        List<ConnectApi.ComplianceProcedureBusinessContext> bizContextList = new List<ConnectApi.ComplianceProcedureBusinessContext>();
        ConnectApi.ComplianceProcedureBusinessContext bizContext = new ConnectApi.ComplianceProcedureBusinessContext();
                bizContext.paramName = 'Acc';
        bizContext.paramValue = '001xx000003GYiCAAW';
        ConnectApi.ComplianceProcedureBusinessContext bizContext2 = new ConnectApi.ComplianceProcedureBusinessContext();
                bizContext2.paramName = 'Con';
        bizContext2.paramValue = '003xx000004WhFqAAK';
        bizContextList.add(bizContext);
        bizContextList.add(bizContext2);

        String procedureAPIName = 'VP';
        ConnectApi.ComplianceProcedureEvaluationInfo procInputReq = new ConnectApi.ComplianceProcedureEvaluationInfo();
        procInputReq.transactionKey = 'someKey';
            procInputReq.inContextOf = 'a00xx000000boXlAAI';
        procInputReq.businessContext = bizContextList;

            List<ConnectApi.ComplianceProcedureEvaluationInfo> inputList = new List<ConnectApi.ComplianceProcedureEvaluationInfo>{procInputReq};
            ConnectApi.ComplianceProcedureEvaluationRequest input = new ConnectApi.ComplianceProcedureEvaluationRequest();
            input.evaluations = inputList;

            // Call API
            ConnectApi.ComplianceProcedureEvaluationResponse response = ConnectApi.IndustriesCompliance.evaluateComplianceProcedure(procedureAPIName, input);
        System.debug('Response**********' + response);
    }
}
```
