---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83d3ad0fc1759b0b72c694ca22c8db574ec5835aa772cd84f55cdf4b96504f71
title: Evaluate Compliance Validation Procedure Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/invocable-actions/actions-obj-evaluate-compliance-validation-procedure.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/actions-obj-evaluate-compliance-validation-procedure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df64d2275221041d625fd735670a1eca5a970663574eac5cc1f3e5e9c209aa29
products:
  - Industry Solutions
---

# Evaluate Compliance Validation Procedure Action

Evaluate a compliance validation procedure, and create a procedure evaluation API response.

This action is available in API version 63.0 and later.

## Special Access Rules

To use this action, you must have the Compliance User permission set.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/evalCmplValidationProcedure`

Where `XX.X` is the latest API version.

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

| Input                                | Type         | Description                                                                                                                                  |
| ------------------------------------ | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `businessOperations​ProcessApiName`  | string       | API name of the business operations process.                                                                                                 |
| `cmplValidation​ProcedureApiName`    | string       | Required.<br>API name of the compliance validation procedure.                                                                                |
| `cmplVldProcedure​EvaluationRequest` | Apex-defined | Required.<br>An Apex ConnectApi.ComplianceProcedureEvaluationInfo record that contains the details for the procedure evaluation API request. |

## Outputs

| Output                            | Type         | Description                                                                                                                                                   |
| --------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cmplVldProcedure​EvaluationResp` | Apex-defined | An Apex ConnectApi.ComplianceProcedureEvaluation record that contains the procedure evaluation API response created from the compliance procedure evaluation. |

## Example

- POST

  - : This example shows a sample request for the Evaluate Compliance Validation Procedure action.

    

    ```nolang
    {
      "inputs": [
        {
          "cmplValidationProcedureApiName": "VP",
          "cmplVldProcedureEvaluationRequest": {
            "inContextOf": "inContextOf",
            "transactionKey": "transactionKey",
            "businessContext": [
              {
                "paramName": "accountId",
                "paramValue": "12345"
              }
            ]
          },
          "businessOperationsProcess": "BOP1"

       }
      ]
    }

    ```

    This is a sample request to call this invocable action from Apex code.

    

    ```nolang
    public class TestSyncApi {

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

    This example shows a sample response for the Evaluate Compliance Validation Procedure action.

    

    ```nolang

       {
          "actionName": "evalCmplValidationProcedure",
          "errors": null,
          "invocationId": null,
          "isSuccess": true,
          "outcome": null,
          "outputValues": {
             "cmplVldProcedureEvaluationResp": {
                "controls": [
                   {
                      "complianceControlId": "18Qxx0000004C92EAE",
                      "complianceControlVersionId": "18txx0000004C92AAE",
                      "complianceMessage": "This message indicates result is compliant",
                      "errorId": null,
                      "errorMessage": null,
                      "isCompliant": true,
                      "status": "Success"
                   }
                ],
                "errorId": null,
                "errorMessage": null,
                "isCompliant": true,
                "status": "Success",
                "transactionId": "48aaccbe-5349-4d32-af34-9d4121f7f30c",
                "transactionKey": "anyKey"
             }
          },
          "sortOrder": -1,
          "version": 1
       }

    ```
