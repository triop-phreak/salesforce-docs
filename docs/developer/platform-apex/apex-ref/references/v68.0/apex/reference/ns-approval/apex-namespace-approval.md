---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ab511e72fbf1e0a5132f6764771cd8d649f49b1d43e20065f727f84615f8ec9
title: Approval Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-approval/apex-namespace-approval.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-namespace-approval.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c56cc8d5d6e6fb42c0b006779cdbc4428c9b0c78c5fcfd837e707d8c28b8cd20
products:
  - Salesforce Platform
---

# Approval Namespace

The `Approval` namespace provides classes and methods for approval processes.

The following are the classes in the `Approval` namespace.

-   **[LockResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-approval/lockresult/apex-class-approval-lockresult.md#lockresult-class)**  


    The result of a record lock returned by a `System.Approval.lock()` method.

-   **[ProcessRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-approval/processrequest/apex-processrequest.md#processrequest-class)**  


    The `ProcessRequest` class is the parent class for the `ProcessSubmitRequest` and `ProcessWorkitemRequest` classes. Use the `ProcessRequest` class to write generic Apex that can process objects from either class.

-   **[ProcessResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-approval/processresult/apex-processresult.md#processresult-class)**  


    After you submit a record for approval, use the `ProcessResult` class to process the results of an approval process.

-   **[ProcessSubmitRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-approval/processsubmitrequest/apex-processsubmitrequest.md#processsubmitrequest-class)**  


    Use the `ProcessSubmitRequest` class to submit a record for approval.

-   **[ProcessWorkitemRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-approval/processworkitemrequest/apex-processworkitemrequest.md#processworkitemrequest-class)**  


    Use the `ProcessWorkitemRequest` class for processing an approval request after it is submitted.

-   **[UnlockResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-approval/unlockresult/apex-class-approval-unlockresult.md#unlockresult-class)**  


    The result of a record unlock, returned by a `System.Approval.unlock()` method.


