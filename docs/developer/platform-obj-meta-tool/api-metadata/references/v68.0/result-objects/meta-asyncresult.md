---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b935e4a72bb4bf525be540385ab867d045472f6a61e96fb9b9a36198d76a5618
title: AsyncResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/result-objects/meta-asyncresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-asyncresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fdd7c09d055ca3862d75a240d7b209c6881a3ebfb7a0d4d2125c903b13bd1868
products:
  - Salesforce Platform
---

# AsyncResult

Contains the ID of a deployment or retrieval. In API version 28.0 and earlier, contains status information of any asynchronous metadata call.

## API Version 31.0 and Later

In API version 31.0, the process of retrieving metadata has been simplified and retrieval properties have been moved to [RetrieveResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-retrieveresult.md). Also, the asynchronous [create()](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-create.md#create), [update()](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-update.md#update), and [delete()](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-delete.md#delete) calls have been removed. Therefore, only the `id` field in AsyncResult is used. The `id` field is the ID of a deployment or retrieval.

These asynchronous calls can return AsyncResult.

- [deploy()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-deploy.md)
- [retrieve()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-retrieve.md)

AsyncResult has this field that’s in use.

### id

- **Type**: ID
- **Description**: Required. The ID of the component that's being deployed or retrieved.

All fields in AsyncResult other than `id` are deprecated as of API version 31.0. These fields exist but are no longer in use.

- `done`
- `message`
- `state`
- `statusCode`

## API Versions 29.0 and 30.0

In API version 29.0, Salesforce moved several properties from the AsyncResult object to the [DeployResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-deployresult.md) object and added several new ones, to improve the process for getting information about deployments. For more information about these changes, see [deploy()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-deploy.md).

In API versions 29.0 and 30.0, AsyncResult is returned by the same asynchronous calls as in API version 28.0 and earlier, but it has different fields.

### done

- **Type**: boolean
- **Description**: Required. Indicates whether the call has been completed (`true`) or not (`false`).

### id

- **Type**: ID
- **Description**: Required. The ID of the component that's being created, updated, deleted, deployed, or retrieved.

### message

- **Type**: string
- **Description**: The message that corresponds to the returned [statusCode](#asyncresult) field, if any.

### state

- **Type**: AsyncRequestState ([enumeration](https://developer.salesforce.com/docs/platform/guides/introduction/meta-objects-intro.md#enumeration-fields) of type string)
- **Description**: Required. The `AsyncRequestState` object has one of four possible values.

  - `Queued`: This call hasn’t started. It’s waiting in a queue.
  - `InProgress`: This call has started but hasn’t been completed.
  - `Completed`: This call has been completed.
  - `Error`: An error occurred. See the [statusCode](#asyncresult) for more information.

### statusCode

- **Type**: StatusCode ([enumeration](https://developer.salesforce.com/docs/platform/guides/introduction/meta-objects-intro.md#enumeration-fields) of type string)
- **Description**: If an error occurred during the [`create()`](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-create.md), [`update()`](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-update.md), or [`delete()`](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-delete.md) call, a status code is returned, and the message that corresponds to the status code is returned in the [ message](#asyncresult) field. For a description of each StatusCode value, see [StatusCode](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_concepts_core_data_objects.htm#statuscode_topic) in the [SOAP API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/).

## API Version 28.0 and Earlier

In API version 28.0 and earlier, these asynchronous calls can return AsyncResult.

- [create()](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-create.md)
- [delete()](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-delete.md)
- [deploy()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-deploy.md)
- [retrieve()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-retrieve.md)
- [update()](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-update.md)

Use the [checkStatus()](https://developer.salesforce.com/docs/platform/api-metadata/references/utility-calls/meta-checkstatus.md) call against each object to discover when the call is completed for that object. Salesforce updates each AsyncResult object as the call is completed or when errors occur.

Similarly, the [deploy()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-deploy.md) and [retrieve()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-retrieve.md) calls use AsyncResult, though you must subsequently use [checkDeployStatus()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-checkdeploystatus.md) or [checkRetrieveStatus()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-checkretrievestatus.md) respectively to get more status information for the deployment or retrieval.

AsyncResult has the following fields.

### checkOnly

- **Type**: boolean
- **Description**: This field is available in API version 16.0 and later and is relevant only for the Indicates whether this deployment is used to check the validity of the deployed files without changing the organization (`true`) or not (`false`). A check-only deployment doesn’t deploy any components or change the organization in any way. [deploy()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-deploy.md) call.

### done

- **Type**: boolean
- **Description**: Required. Indicates whether the call has been completed (`true`) or not (`false`).

### id

- **Type**: ID
- **Description**: Required. The ID of the component that's being created, updated, deleted, deployed, or retrieved.

### message

- **Type**: string
- **Description**: The message that corresponds to the returned [statusCode](#asyncresult) field, if any.

### numberComponentErrors

- **Type**: int
- **Description**: This field is available in API version 16.0 and later and is relevant only for the The number of components that generated errors during this deployment. [deploy()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-deploy.md) call.

### numberComponentsDeployed

- **Type**: int
- **Description**: This field is available in API version 16.0 and later and is relevant only for the The number of components that have been deployed for this deployment. This field in conjunction with the [numberComponentsTotal](#asyncresult) field gives you an indication of the progress of the deployment. [deploy()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-deploy.md) call.

### numberComponentsTotal

- **Type**: int
- **Description**: This field is available in API version 16.0 and later and is relevant only for the The total number of components in the deployment. This field in conjunction with the [numberComponentsDeployed](#asyncresult) field gives you an indication of the progress of the deployment. [deploy()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-deploy.md) call.

### numberTestErrors

- **Type**: int
- **Description**: This field is available in API version 16.0 and later and is relevant only for the The number of Apex tests that generated errors during this deployment. [deploy()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-deploy.md) call.

### numberTestsCompleted

- **Type**: int
- **Description**: This field is available in API version 16.0 and later and is relevant only for the The number of Apex tests that have been completed for this deployment. This field in conjunction with the [numberTestsTotal](#asyncresult) field gives you an indication of the progress of tests for the deployment. [deploy()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-deploy.md) call.

### numberTestsTotal

- **Type**: int
- **Description**: This field is available in API version 16.0 and later and is relevant only for the The total number of Apex tests in the deployment. This field in conjunction with the [numberTestsCompleted](#asyncresult) field gives you an indication of the progress of tests for the deployment. The value in this field isn’t accurate until the deployment has started running tests for the components that are being deployed. [deploy()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-deploy.md) call.

### secondsToWait

- **Type**: int
- **Description**: This field is no longer supported for API version 13.0 and later and is provided only for backward compatibility. The field was removed in API version 17.0. Indicates the number of seconds before the call is likely to be completed. This number is an estimate only. A reasonable approach is to wait one second before calling to see if the operation is complete. Double your wait time for each successive iteration of calls until the operation is complete.

### state

- **Type**: AsyncRequestState ([enumeration](https://developer.salesforce.com/docs/platform/guides/introduction/meta-objects-intro.md#enumeration-fields) of type string)
- **Description**: Required. The `AsyncRequestState` object has one of four possible values.

  - `Queued`: This call hasn’t started. It’s waiting in a queue.
  - `InProgress`: This call has started but hasn’t been completed.
  - `Completed`: This call has been completed.
  - `Error`: An error occurred. See the [statusCode](#asyncresult) for more information.

### stateDetail

- **Type**: string
- **Description**: Indicates which component is being deployed or which Apex test class is running. This field is available in API version 16.0 and later and is relevant only for the [deploy()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-deploy.md) call.

### stateDetailLastModifiedDate

- **Type**: dateTime
- **Description**: The date and time when the This field is available in API version 16.0 and later and is relevant only for the [stateDetail](#asyncresult) field was last modified. [deploy()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-deploy.md) call.

### statusCode

- **Type**: StatusCode ([enumeration](https://developer.salesforce.com/docs/platform/guides/introduction/meta-objects-intro.md#enumeration-fields) of type string)
- **Description**: If an error occurred during the [`create()`](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-create.md), [`update()`](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-update.md), [`delete()`](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-delete.md), or [`deploy()`](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-deploy.md) call, a status code is returned, and the message that corresponds to the status code is returned in the [message](#asyncresult) field. For a description of each StatusCode value, see [StatusCode](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_concepts_core_data_objects.htm#statuscode_topic) in the [SOAP API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/).
