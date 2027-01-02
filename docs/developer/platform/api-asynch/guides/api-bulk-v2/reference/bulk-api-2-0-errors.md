---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba565563083ac81cd0786af413fc5ccae41c1f5389d92f7e791c84a88e266f08
title: Errors
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-bulk-v2/reference/bulk-api-2-0-errors.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/bulk-api-2-0-errors.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 791e6c04faa741d4cbce3fc55fe349187936543ce5108f004acf05bfbcda4a42
products:
  - Salesforce Platform
---

# Errors

Operations that you perform with Bulk API 2.0 can trigger error codes. This list shows the most common error codes and the Bulk API 2.0 action that possibly triggered them.

**tip:** For HTTP response codes, see [Status Codes and Error Responses](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/errorcodes.htm).

**ClientInputError**

The operation failed with an unknown client-side error.

For binary attachments, the request content is provided both as an input stream and an attachment.

**ExceededQuota:** The job or batch you tried to create exceeds the allowed number for the past 24-hour period.

**FeatureNotEnabled:** Bulk API 2.0 isn’t enabled for this organization.

**InvalidBatch**

The batch ID specified in a batch update or query is invalid.

This error code is returned for binary attachments when the zip content is malformed or these conditions occur:

-   The request.txt file can't be found, can't be read, is a directory, or contains invalid content.
-   The decompressed size of a binary attachment is too large.
-   The size of the zip file is too large.
-   The total decompressed size of all the binary attachments is too large.

**note:** A StatusCode of `INVALID_FIELD` is returned for the following conditions:

-   A binary file referenced in the batch data is missing or is a directory.
-   A binary file referenced in the batch data doesn't start with `#`.

For more information about binary attachment limits, see the “General Limits” section in [Bulk API and Bulk API 2.0 Limits and Allocations](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_bulkapi.htm).

**InvalidJob**

The job ID specified in a query or update for a job, or a create, update, or query for batches is invalid.

The user attempted to create a job using a zip content type in API version 19.0 or earlier.

**InvalidJobState:** The job state specified in a job update operation is invalid.

**InvalidOperation:** The operation specified in a URI for a job is invalid. Check the spelling of “job” in the URI.

**InvalidSessionId:** The session ID specified is invalid.

**InvalidUrl:** The URI specified is invalid.

**InvalidUser:** Either the user sending a Bulk API 2.0 request doesn't have the correct permission, or the job or batch specified was created by another user.

**InvalidXML:** XML contained in the request body is invalid.

**MethodNotAllowed:** HTTP Method '\<displays incorrect method>' not allowed. Allowed are \<displays correct method(s)>.

**NotFound:** The requested resource does not exist. Check the job id, api version, and URI.

**Timeout**

The connection timed out. This error is thrown if Salesforce takes too long to process a batch. To resolve timeouts, see

-   [Troubleshooting Ingest Timeouts](https://developer.salesforce.com/docs/platform/api-asynch/datafiles/bulk-api-2-0-troubleshooting-timeouts.md)
-   [Troubleshooting Query Timeouts](https://developer.salesforce.com/docs/platform/api-asynch/bulk-query/bulk-api-2-0-troubleshoot-query-timeouts.md)

**TooManyLockFailure:** Too many lock failures while processing the current batch. This error may be returned during processing of a batch. To resolve, see [General Guidelines for Data Loads](https://developer.salesforce.com/docs/platform/api-asynch/planning/asynch-api-planning-guidelines.md).

**Unknown:** Exception with unknown cause occurred.

In addition, Bulk API 2.0 uses the same status codes and exception codes as SOAP API. For more information on these codes, see “ExceptionCode” in the [SOAP API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_concepts_core_data_objects.htm#exception_code_topic).

