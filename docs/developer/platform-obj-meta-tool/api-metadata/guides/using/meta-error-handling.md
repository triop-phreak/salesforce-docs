---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d1b1e89afd729c83d540b4fd8d7bf7a4020f64339a2fad5cb00e3ceffda53df
title: Error Handling
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/using/meta-error-handling.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-error-handling.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 172ca39d97e0a5f5cece1be78e7f6643d63551e012782489d2a8f38d17546290
products:
  - Salesforce Platform
---

# Error Handling

Metadata API calls return error information that your client application can use to identify and resolve runtime errors.

Metadata API provides these types of error handling.

- Since the Metadata API uses the enterprise or partner WSDLs to authenticate, it uses SOAP fault messages defined in those WSDLs for errors resulting from badly formed messages, failed authentication, or similar problems. Each SOAP fault has an associated ExceptionCode. For more details, see [Error Handling](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_concepts_errorhandling.htm) in the _SOAP API Developer Guide_.
- For errors with the asynchronous create(), update(), and delete() calls, see the error status code in the `statusCode` field in the [AsyncResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-asyncresult.html) object for the associated component.
- For errors with the synchronous CRUD calls, see the error status code in the `statusCode` field of the [Error](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-error.html) object corresponding to each error in the array returned by the `errors` field of the appropriate result object. For example, the result object of [createMetadata()](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-createmetadata.html) is [SaveResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-saveresult.html).
- For errors with [deploy()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-deploy.html), see the `problem` and `success` fields in the [DeployMessage](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-deployresult.html#deploymessage) object for the associated component.
- For errors with [retrieve()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-retrieve.html), see the `problem` field in the [RetrieveMessage](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-retrieveresult.html#retrievemessage) object for the associated component.

For sample code, see [Step 3: Walk Through the Java Sample Code](https://developer.salesforce.com/docs/platform/api-metadata/introduction/meta-quickstart-java-sample.md#step-3-walk-through-the-java-sample-code).
