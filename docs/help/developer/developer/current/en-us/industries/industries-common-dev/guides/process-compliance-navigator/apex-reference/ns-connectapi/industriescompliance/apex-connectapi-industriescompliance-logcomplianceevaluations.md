---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd3d2a1189366a7f3f31e26b476640009bbac4bb3f43c4526632425d1b380a0a
title: logComplianceEvaluations(loggingInputs)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/apex-reference/ns-connectapi/industriescompliance/apex-connectapi-industriescompliance-logcomplianceevaluations.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-industriescompliance-logcomplianceevaluations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6f7b7f6ecd0441c18131aa4d3286a2ef96d04205d6b4b6e685e0df4cf527468
products:
  - Industry Solutions
---

# `logComplianceEvaluations(loggingInputs)`

Log compliance check events for control. This API supports a maximum number of 25 logs per request. You can make up to 200,000 audit log API calls per year.

## API Version

64.0

## Signature

`public static ConnectApi.ComplianceLoggingResponse logComplianceEvaluations(ConnectApi.ComplianceLoggingInfo loggingInputs)`

## Parameters

- _loggingInputs_

  - : Type: [ConnectApi.ComplianceLoggingInfo](https://developer.salesforce.com/docs/industries/industries-common-dev/input-classes/apex-connectapi-input-compliance-logging-info.md)

    Details of the logging request for a compliance evaluation.

## Return Value

Type: [ConnectApi.ComplianceLoggingResponse](https://developer.salesforce.com/docs/industries/industries-common-dev/output-classes/apex-connectapi-output-compliance-logging-response.md)

Compliance bulk logging result.

## Example



```apex
public with sharing class ComplianceLoggingService {

    /**
     * Logs a single compliance event.
     *
     * This is a convenience wrapper that builds a single
     * ComplianceControllogValue and delegates to the bulk
     * logging method.
     *
     * @param controlVersionApiName API name of the control version (required)
     * @param isCompliant Whether the compliance check passed (required)
     * @param inContextOf Salesforce record ID providing business context (required)
     * @param status SUCCESS or ERROR (required)
     * @param complianceMessage Message describing the compliance result (optional)
     * @param transactionKey External correlation ID for tracing across systems (optional)
     * @return ConnectApi.ComplianceLoggingResponse
     */
    public static ConnectApi.ComplianceLoggingResponse logComplianceEvent(
        String controlVersionApiName,
        Boolean isCompliant,
        String inContextOf,
        String status,
        String complianceMessage,
        String transactionKey
    ) {
        // Create a single compliance log entry
        ConnectApi.ComplianceControllogValue controllog =
            new ConnectApi.ComplianceControllogValue();

        controllog.controlVersionApiName = controlVersionApiName;
        controllog.isCompliant = isCompliant;
        controllog.inContextOf = inContextOf;
        controllog.status = status;
        controllog.complianceMessage = complianceMessage;
        controllog.transactionKey = transactionKey;

        // Add to a list and invoke the bulk logging API
        List<ConnectApi.ComplianceControllogValue> controllogs =
            new List<ConnectApi.ComplianceControllogValue>();
        controllogs.add(controllog);

        return logComplianceEvents(controllogs);
    }

    /**
     * Logs multiple compliance events in a single API call.
     *
     * Use this method when logging multiple control evaluations
     * to reduce API calls and improve performance.
     *
     * @param controllogs List of compliance log entries
     * @return ConnectApi.ComplianceLoggingResponse
     */
    public static ConnectApi.ComplianceLoggingResponse logComplianceEvents(
        List<ConnectApi.ComplianceControllogValue> controllogs
    ) {
        try {
            // Create the request payload for the Compliance Logging API
            ConnectApi.ComplianceLoggingInfo input =
                new ConnectApi.ComplianceLoggingInfo();
            input.controllogs = controllogs;

            // Invoke the Industries Compliance Logging API
            ConnectApi.ComplianceLoggingResponse response =
                ConnectApi.IndustriesCompliance.logComplianceEvaluations(input);

            System.debug('Compliance logging successful. Response: ' + response);
            return response;

        } catch (Exception e) {
            // Log and rethrow as a domain-specific exception
            System.debug(
                LoggingLevel.ERROR,
                'Error logging compliance events: ' + e.getMessage()
            );
            throw new ComplianceLoggingException(
                'Failed to log compliance events: ' + e.getMessage(),
                e
            );
        }
    }

    /**
     * Simple method using the same pattern as your working example.
     *
     * This method demonstrates a minimal compliance log
     * with a default SUCCESS status and message.
     *
     * @param controlVersionApiName API name of the control version
     * @param inContextOf Salesforce record ID providing context
     * @param isCompliant Whether the compliance check passed
     * @param transactionKey External correlation ID
     * @return ConnectApi.ComplianceLoggingResponse
     */
    public static ConnectApi.ComplianceLoggingResponse logSimpleCompliance(
        String controlVersionApiName,
        String inContextOf,
        Boolean isCompliant,
        String transactionKey
    ) {
        List<ConnectApi.ComplianceControllogValue> controllogs =
            new List<ConnectApi.ComplianceControllogValue>();

        ConnectApi.ComplianceControllogValue controllog =
            new ConnectApi.ComplianceControllogValue();

        controllog.transactionKey = transactionKey;
        controllog.inContextOf = inContextOf;
        controllog.controlVersionApiName = controlVersionApiName;
        controllog.status = 'SUCCESS';
        controllog.complianceMessage = 'Is Compliant';
        controllog.isCompliant = isCompliant;

        controllogs.add(controllog);

        ConnectApi.ComplianceLoggingInfo input =
            new ConnectApi.ComplianceLoggingInfo();
        input.controllogs = controllogs;

        // Call the Compliance Logging API
        ConnectApi.ComplianceLoggingResponse response =
            ConnectApi.IndustriesCompliance.logComplianceEvaluations(input);
        return response;
    }

    /**
     * Custom exception for compliance logging errors.
     *
     * Used to wrap lower-level exceptions thrown during
     * Compliance Logging API invocation.
     */
    public class ComplianceLoggingException extends Exception {}
}
```
