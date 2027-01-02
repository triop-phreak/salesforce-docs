---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 160527f4b3ad58a2b48b8fc9db08327009e644d916dbc636a19d807b1b20ded0
title: Transaction Finalizers Error Messages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/invokingapex/apex-transaction-finalizers-error-messages.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-transaction-finalizers-error-messages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 693adf4e89816b238467990d1802ae61755da5def41ce15c7528ca80f8b4f732
products:
  - Salesforce Platform
---

# Transaction Finalizers Error Messages

Troubleshoot both semantic and run-time issues by analyzing these error messages.

This table provides information about error messages in your Apex debug log.

| Error Message                                                     | Failed Context          | Reason for Failure                                                                                                 |
| ----------------------------------------------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------ |
| More than one Finalizer cannot be attached to same Async Apex Job | Queueable Execution     | `System.attachFinalizer()` is invoked more than once in the same Queueable instance.                               |
| Class {0} must implement the Finalizer interface                  | Queueable Execution     | The instantiated class parameter to `System.attachFinalizer()` doesn’t implement the `System.Finalizer` interface. |
| System.attachFinalizer(Finalizer) is not allowed in this context  | Non-Queueable Execution | `System.attachFinalizer()` is invoked in an Apex context that's not executing a Queueable instance.                |
| Invalid number of parameters                                      | Queueable Execution     | Invalid number of parameters to `System.attachFinalizer()`                                                         |
| Argument cannot be null                                           | Queueable Execution     | `System.attachFinalizer()` is invoked with a null parameter.                                                       |

If you have a [Splunk Add-On](https://splunkbase.splunk.com/) for Salesforce, you can analyze error messages in your Splunk log. This table provides information about error messages in the Splunk log.

| Error Message                                                                                            | Reason for Failure                                                                                                                                                                            |
| -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Error processing finalizer for queueable job id: {0}                                                     | Runtime error while executing Finalizer. This error can be an unhandled catchable exception or uncatchable exception (such as a LimitException), or, less commonly, an internal system error. |
| Error processing the finalizer (class name: {0}) for the queueable job id: {1} (queueable class id: {2}) | Runtime error while executing Finalizer. This error can be an unhandled catchable exception or uncatchable exception (such as a LimitException), or, less commonly, an internal system error. |
