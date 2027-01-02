---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb5aa8ef4bdbbf5fa50e6ab1468eb21dcf516fc8830e4460de14e0f9b34de787
title: checkRetrieveStatus()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/file-based-calls/meta-checkretrievestatus.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-checkretrievestatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3364fd172f74601a2f2c1f37859d7faf2862ec9f929975819134aa69d9b72d06
products:
  - Salesforce Platform
---

# `checkRetrieveStatus()`

Checks the status of the declarative metadata call `checkRetrieveStatus()` and returns the zip file contents.

## Syntax

In API version 34.0 and later:



```nolang
RetrieveResult = metadatabinding.checkRetrieveStatus(ID id, boolean includeZip);
```

In API version 33.0 and earlier:



```nolang
RetrieveResult = metadatabinding.checkRetrieveStatus(ID id);
```

## Usage

Use `checkRetrieveStatus()` to check the progress of the metadata `retrieve()` operation. The RetrieveResult object that this method returns indicates when the asynchronous `retrieve()` call is completed. If the retrieval is completed, RetrieveResult contains the zip file contents by default. Use the following process to retrieve metadata components with the `retrieve()` call.

1.  Issue a `retrieve()` call to start the asynchronous retrieval. An [AsyncResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-asyncresult.md) object is returned. Note the value in the id field, and use it for the next step.
2.  Issue a [checkRetrieveStatus()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-checkretrievestatus.md) call, and pass in the id value from the [AsyncResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-asyncresult.md) object from the first step. Check the value of the done field of the returned [RetrieveResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-retrieveresult.md#retrieveresult). If it’s `true`, the call is completed, and you proceed to the next step. Otherwise, repeat this step to call [checkRetrieveStatus()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-checkretrievestatus.md) again until the done field is `true`.
3.  Retrieve the zip file field and other desired fields from [RetrieveResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-retrieveresult.md#retrieveresult), which the final call to [checkRetrieveStatus()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-checkretrievestatus.md) returned in the previous step.

In API version 31.0 and later, the process of making a `retrieve()` call has been simplified. You no longer have to call [checkStatus()](https://developer.salesforce.com/docs/platform/api-metadata/references/utility-calls/meta-checkstatus.md) after a `retrieve()` call to obtain the status of the retrieve operation. Instead, make calls to [checkRetrieveStatus()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-checkretrievestatus.md) only. If the retrieve operation is in progress, call checkRetrieveStatus() again until the retrieve operation is completed. The [checkStatus()](https://developer.salesforce.com/docs/platform/api-metadata/references/utility-calls/meta-checkstatus.md) call is still supported in versions API version 30.0 or earlier, but isn’t available in API version 31.0 and later.

## Retrieving the Zip File in a Second Process

By default, `checkRetrieveStatus()` returns the zip file on the last call to this operation when the retrieval is completed (`RetrieveResult.isDone() == true)` and then deletes the zip file from the server. Subsequent calls to `checkRetrieveStatus()` for the same retrieve operation can’t retrieve the zip file after it has been deleted. Starting with API version 34.0, pass a boolean value for the `includeZip` argument of `checkRetrieveStatus()` to indicate whether to retrieve the zip file. The `includeZip` argument gives you the option to retrieve the file in a separate process after the retrieval operation is completed. For example, a service polls the retrieval status by calling `checkRetrieveStatus(id, false)` in a loop. This call returns the status of the retrieval operation, but doesn’t retrieve the zip file. After the retrieval operation is completed, another process, such as a background file transfer service, calls `checkRetrieveStatus(id, true)` to retrieve the zip file. This last call causes the zip file to be deleted from the server.



```nolang
// First process: Poll the retrieval but don’t retrieve the zip file.
AsyncResult asyncResult = metadataConnection.retrieve(retrieveRequest);
String asyncResultId = asyncResult.getId();
// Wait for the retrieve to complete
int poll = 0;
long waitTimeMilliSecs = ONE_SECOND;
RetrieveResult result = null;
do {
    Thread.sleep(waitTimeMilliSecs);
    // Check the status but don’t retrieve zip file.
    result = metadataConnection.checkRetrieveStatus(asyncResultId, false);
} while (!result.isDone());

// Second process: Retrieve the zip file.
// For example, this process can be a background file transfer service.
// Retrieve the zip file.
result = metadataConnection.checkRetrieveStatus(asyncResultId, true);
// Get the zip file from the RetrieveResult (result) variable
if (result.getStatus() == RetrieveStatus.Succeeded) {
    ByteArrayInputStream bais = new ByteArrayInputStream(result.getZipFile());
    // ...
}
```

## Sample Code—Java

See the [`retrieve()`sample code](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-retrieve.md#sample-codejava) for sample usage of this call.

## Arguments

### id

- **Type**: ID
- **Description**: ID obtained from an [AsyncResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-asyncresult.md) object returned by a [retrieve()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-retrieve.md) call or a subsequent [RetrieveResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-retrieveresult.md) object returned by a [checkRetrieveStatus()](#checkretrievestatus) call.

### includeZip

- **Type**: boolean
- **Description**: Set to `true` to retrieve the zip file. You can retrieve the zip file only after the retrieval operation is completed. After the zip file is retrieved, it’s deleted from the server. Set to `false` to check the status of the retrieval without attempting to retrieve the zip file. If set to `null`, this argument defaults to `true`, which means that the zip file is retrieved on the last call to `checkRetrieveStatus()` when the retrieval has finished. This argument is available in API version 34.0 and later.

## Response

[RetrieveResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-retrieveresult.md)
