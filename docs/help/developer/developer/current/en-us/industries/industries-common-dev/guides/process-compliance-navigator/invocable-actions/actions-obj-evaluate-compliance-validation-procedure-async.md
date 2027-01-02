---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99bbbb40d0c9d2007b06649da0053bbd0070c06618ac0b948502362460010ce7
title: Evaluate Compliance Validation Procedure Asynchronous Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/invocable-actions/actions-obj-evaluate-compliance-validation-procedure-async.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/actions-obj-evaluate-compliance-validation-procedure-async.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b646aec7a3b504b483425b8e2be53fc975a65dc8ee38ddb92e79cf8bad69f9eb
products:
  - Industry Solutions
---

# Evaluate Compliance Validation Procedure Asynchronous Action

Asynchronously evaluate a compliance validation procedure and create a procedure evaluation job ID.

This action is available in API version 65.0 and later.

## Special Access Rules

To use this action, you must have the Compliance User permission set.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/evalCmplVldProcedureAsync`

Where `XX.X` is the latest API version.

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

| Input                                      | Type         | Description                                                                                                                  |
| ------------------------------------------ | ------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| `cmplValidation​ProcedureApiName`          | string       | Required. API name of the compliance validation procedure.                                                                   |
| `cmplVldProcedure​AsyncEvaluation​Request` | Apex-defined | Required. An Apex ConnectApi.ComplianceProcedureEvaluationRequest record that contains the procedure evaluation API request. |

## Outputs

| Output                            | Type   | Description                                                      |
| --------------------------------- | ------ | ---------------------------------------------------------------- |
| `complianceAsync​EvaluationJobId` | string | ID of the asynchronous compliance evaluation job that's created. |

## Example

- POST

  - : This example shows a sample request for the Evaluate Compliance Validation Procedure Asynchronous action.

    

    ```nolang
    {
        "inputs": [
            {
                "cmplValidationProcedureApiName": "SenthilApexValidation",
                "cmplVldProcedureAsyncEvaluationRequest": {
                    "evaluations": [
                        {
                            "inContextOf": "inContextOf1",
                            "transactionKey": "transactionKey1",
                            "businessContext": [
                                {
                                    "paramName": "Param",
                                    "paramValue": "001SG00000kGZNWYA4"
                                }
                            ]
                        }
                    ],
                    "businessOperationsProcess": "SenthilBusinessProcess"
                }
            }
        ]
    }

    ```

    This is a sample request to call this invocable action from Apex code.

    

    ```nolang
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

    public class JobStatus {
      public void getJobStatus() {
        String jobId = '<JOB ID>';
        Integer pageSize = 10;
        Integer offset = 0;

        // Call API
        ConnectApi.ComplianceJobStatusRepresentation response =
          ConnectApi.IndustriesCompliance.getComplianceJobResults(jobId, pageSize,
          offset);
        System.debug('Response**********' + response);
      }
    }

    // Execute the method
    JobStatus jobStatus = new JobStatus();
    jobStatus.getJobStatus();

    ```

    This example shows a sample response for the Evaluate Compliance Validation Procedure Asynchronous action.

    

    ```nolang
    {
      "actionName": "retrieveCmplAsyncEvalJobDtl",
      "errors": null,
      "invocationId": null,
      "isSuccess": true,
      "outcome": null,
      "outputValues": {
        "complianceAsyncEvaluationJobId": "1VUSG000000N4J3"
      },
      "sortOrder": -1,
      "version": 1
    }
    ```
