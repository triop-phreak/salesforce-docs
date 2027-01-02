---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5cd302731122cbb850b62afe0c6998bd6efab655e38fc401d81a8cbcc2b323a7
title: Retrieve Compliance Async Evaluation Job Detail Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/invocable-actions/actions-obj-retrieve-compliance-async-eval-job-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/actions-obj-retrieve-compliance-async-eval-job-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c61fa630093636e76afecb00e4c208c3a4f75374083e86330605ff4b2dddbc1c
products:
  - Industry Solutions
---

# Retrieve Compliance Async Evaluation Job Detail Action

Get job details for an asynchronous compliance evaluation.

This action is available in API version 65.0 and later.

## Special Access Rules

To use this action, you must have the Compliance User permission set.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/retrieveCmplAsyncEvalJobDtl`

Where `XX.X` is the latest API version.

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

| Input                              | Type    | Description                                                 |
| ---------------------------------- | ------- | ----------------------------------------------------------- |
| `compliance​AsyncEvaluation​JobId` | string  | Required. ID of the asynchronous compliance evaluation job. |
| `offsetSize`                       | integer | Number of records after which you want to search records.   |
| `pageSize`                         | integer | Number of records to display on a single page.              |

## Outputs

| Output                                  | Type         | Description                                                                                                                                      |
| --------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `retrieveCmpl​JobDetail​ActionResponse` | Apex-defined | An Apex ConnectApi.ComplianceJobStatusRepresentation record that contains the details and results of the compliance asynchronous evaluation job. |

## Example

- POST

  - : This example shows a sample request for the Retrieve Compliance Async Evaluation Job Detail action.

    

    ```nolang
    {
      "inputs": [
        {
          "complianceAsyncEvaluationJobId": "1VUSG000000N4J3",
          "pageSize":10,
          "offsetSize":0
        }
      ]
    }

    ```

    This is a sample request to call this invocable action from Apex code.

    

    ```nolang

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

    This example shows a sample response for the Retrieve Compliance Async Evaluation Job Detail action.

    

    ```nolang
    {
      "actionName": "retrieveCmplAsyncEvalJobDtl",
      "errors": null,
      "invocationId": null,
      "isSuccess": true,
      "outcome": null,
      "outputValues": {
        "retrieveCmplJobDetailActionResponse": {
          "complianceProcedureId": "1Naxx0000004C92CAE",
          "complianceProcedureVersionId": "1Nbxx0000004C92CAE",
          "failedEvaluationsCount": 0,
          "jobId": "1VUxx0000004C92",
          "results": [
            {
              "controls": [
                {
                  "complianceControlId": "18Qxx0000004C92EAE",
                  "complianceControlVersionId": "18txx0000004C92AAE",
                  "complianceMessage": "Compliant!",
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
              "transactionId": "c6357adf-9798-4549-9d7f-80c12adfad89",
              "transactionKey": "myKey1"
            },
            {
              "controls": [
                {
                  "complianceControlId": "18Qxx0000004C92EAE",
                  "complianceControlVersionId": "18txx0000004C92AAE",
                  "complianceMessage": "Not Compliant!",
                  "errorId": null,
                  "errorMessage": null,
                  "isCompliant": false,
                  "status": "Success"
                }
              ],
              "errorId": null,
              "errorMessage": null,
              "isCompliant": false,
              "status": "Success",
              "transactionId": "c6357adf-9798-4549-9d7f-80c12adfad89",
              "transactionKey": "myKey2"
            }
          ],
          "successfulEvaluationsCount": 2,
          "totalEvaluationsCount": 2
        }
      },
      "sortOrder": -1,
      "version": 1
    }
    ```
