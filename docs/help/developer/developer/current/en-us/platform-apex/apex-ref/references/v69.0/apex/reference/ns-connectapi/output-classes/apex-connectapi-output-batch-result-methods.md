---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 205fe6b29307b9d9c32d89411699c6d76ffb2ba4946bf2d6d37b2332084d73cf
title: BatchResult Methods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-batch-result-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-batch-result-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 639a6902d3ead2b81ed4363bafd9bb3b9ee31f59a5638cadac7ff729d52d5fb0
products:
  - Salesforce Platform
---

# BatchResult Methods

These are instance methods for `BatchResult`.

-   **[getError()](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-batch-result-get-error.md)**  


    If an error occurred, returns a `ConnectApi.ConnectApiException` object providing the error code and description.

-   **[getErrorMessage()](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-batch-result-get-error-message.md)**  


    Returns a String that contains an error message.

-   **[getErrorTypeName()](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-batch-result-get-error-type-name.md)**  


    Returns a String that contains the name of the error type.

-   **[getResult()](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-batch-result-get-result.md)**  


    Returns an object that contains the results of the batch operation. The object is typed according to the batch method. For example, if you call `getMembershipBatch()`, a successful call to BatchResult `getResult()` returns a `ConnectApi.GroupMembership` object.

-   **[isSuccess()](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-batch-result-is-success.md)**  


    Returns a Boolean that is set to `true` if the batch operation was successful for this object, `false` otherwise.


