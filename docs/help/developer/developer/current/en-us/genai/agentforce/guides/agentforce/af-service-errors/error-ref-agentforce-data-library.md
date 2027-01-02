---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48136c978a53c88aa154130f4ba30d0e9e9909addf4a07dd03c3f216e3f39603
title: Agentforce Data Library Service Errors
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/af-service-errors/error-ref-agentforce-data-library.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/error-ref-agentforce-data-library.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 622693e419b513c4626ddd7813ee82d002f00bd202ce8188aa0d2b68515b1756
products:
  - Agentforce
---
# Agentforce Data Library Service Errors

The Agentforce Data Library service manages data libraries, sources, retrievers, and file uploads for use in Agentforce agents. Errors from this service typically indicate that a requested resource wasn't found, that a permission or prerequisite is missing, that a request field failed validation, or that a provisioning operation encountered a temporary failure.

## ADL_BLOCKED_BY_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_BLOCKED_BY_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## ADL_CHUNKING_TIMEOUT

Agentforce couldn't finish processing the document before the time limit. This is usually caused by a large document or high indexing load.

This error occurs when:

- The document is large and took longer to process than the time limit allows.
- The indexing pipeline was under heavy load.

### How to Troubleshoot

To resolve this error:

1. Delete the file.
2. Wait about a minute, then upload the same file again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_CHUNKING_TIMEOUT`
- The name or ID of the file that timed out

## ADL_DATA_CATEGORY_DISABLED_WITH_SELECTIONS

You can't disable a data category while selections still reference it. Remove all references to the data category first, then retry the disable operation.

This error occurs when:

- One or more sources still have data category selections that reference the category you're trying to disable.

### How to Troubleshoot

To resolve this error:

1. List the sources that currently reference this data category.
2. Remove the data category selections from those sources.
3. Retry the disable operation.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_DATA_CATEGORY_DISABLED_WITH_SELECTIONS`

## ADL_DATA_CATEGORY_ID_NOT_FOUND

The data category ID in your request doesn't exist in this org. Verify the ID and try again.

This error occurs when:

- The `dataCategoryId` doesn't match any data category in this org.
- The data category was deleted after the identifier was captured.
- The data category exists in a different org or dataspace than the one being targeted.

### How to Troubleshoot

To resolve this error:

1. Look up the data category in Setup and copy the current ID.
2. Verify the request is targeting the correct org and dataspace.
3. Try again with the correct `dataCategoryId`.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_DATA_CATEGORY_ID_NOT_FOUND`

## ADL_DATA_CATEGORY_MUTUALLY_EXCLUSIVE

The data category selections in your request conflict with each other. Choose a non-conflicting combination and try again.

This error occurs when:

- Two data category selections in the request can't be combined per the category rules.
- A parent-child data category relationship makes both selections invalid together.

### How to Troubleshoot

To resolve this error:

1. Review the data category rules and identify which selections are mutually exclusive.
2. Choose one non-conflicting combination.
3. Try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_DATA_CATEGORY_MUTUALLY_EXCLUSIVE`

## ADL_DATA_CATEGORY_NAME_NOT_FOUND

The data category name in your request doesn't exist in this org. Data category names are case-sensitive. Verify the name and try again.

This error occurs when:

- The `dataCategoryName` doesn't match any data category in this org.
- There's a typo or casing mismatch in the name.
- The data category was renamed after the name was captured.

### How to Troubleshoot

To resolve this error:

1. Look up the data category in Setup and copy the current name exactly.
2. Confirm the name's casing matches the value in Setup.
3. Try again with the correct `dataCategoryName`.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_DATA_CATEGORY_NAME_NOT_FOUND`

## ADL_DATA_CATEGORY_NOT_SUPPORTED

The data category configuration you requested isn't supported for this source type. Check which source types accept data category configuration and adjust your request.

This error occurs when:

- The source type doesn't accept data category configuration.
- The requested data category is scoped to a different source type than the one in the request.

### How to Troubleshoot

To resolve this error:

1. Check the documentation for which data category configurations each source type supports.
2. Either use a source type that supports the requested configuration, or remove the data category configuration from this source.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_DATA_CATEGORY_NOT_SUPPORTED`

## ADL_DATA_CATEGORY_RULE_NOT_ENABLED

The required data category rule isn't enabled for your org. Ask your Salesforce admin to enable it in Setup, then try again.

This error occurs when:

- The data category rule is defined but not enabled for the org.
- The rule was disabled by an admin after being previously enabled.

### How to Troubleshoot

To resolve this error:

1. Ask your Salesforce admin to enable the required data category rule in Setup.
2. Once the rule is enabled, try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_DATA_CATEGORY_RULE_NOT_ENABLED`

## ADL_DATA_CATEGORY_SELECTION_REQUIRED

This operation requires a data category selection, but none was provided. Add a selection and try again.

This error occurs when:

- The operation depends on a data category selection and none was provided.
- The selection was cleared by an earlier update and never restored.

### How to Troubleshoot

To resolve this error:

1. Add a data category selection to the request.
2. Try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_DATA_CATEGORY_SELECTION_REQUIRED`

## ADL_DC1_NOT_SUPPORTED

Agentforce Data Library doesn't support companion orgs directly. To connect to a companion org, use a custom retriever instead.

This error occurs when:

- Your org is a Data 360-enabled companion org, which doesn't support Agentforce Data Library operations.

### How to Troubleshoot

To resolve this error:

1. Use a custom retriever to link to the companion org.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_DC1_NOT_SUPPORTED`
- The org ID

## ADL_DC_ASSET_FAILED

Data 360 asset provisioning failed. This is usually a temporary issue. Wait a moment and try again.

This error occurs when:

- A temporary issue occurred during Data 360 asset provisioning.
- The provisioning service was temporarily unavailable.

### How to Troubleshoot

To resolve this error:

1. Wait a moment and try again.
2. If the error persists, contact Salesforce Customer Support.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_DC_ASSET_FAILED`
- The approximate time the error occurred (UTC) and the library name or ID the provisioning was targeting

## ADL_DC_CONNECTION_MISSING

The Data 360 connection isn't active yet. Wait for Data 360 provisioning to complete, then try again.

This error occurs when:

- Data 360 was just enabled and its connection is still being set up.
- The Data 360 connection was interrupted and hasn't reconnected.

### How to Troubleshoot

To resolve this error:

1. Wait a few minutes for Data 360 provisioning to complete.
2. Try again once the Data 360 connection is active.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_DC_CONNECTION_MISSING`

## ADL_DC_DUPLICATE

A Data 360 object with this name already exists, so Agentforce couldn't create the source or data library. Choose a different name and try again.

This error occurs when:

- Another source or data library already uses this name in Data 360.

### How to Troubleshoot

To resolve this error:

1. Choose a different name for the source or data library.
2. Try again with the new name.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_DC_DUPLICATE`

## ADL_DC_ENTITY_DELETED

The Data 360 object that backs this source was deleted, so you can't use the source. Recreate the source to continue.

This error occurs when:

- The Data 360 object for this source was deleted in Data 360.

### How to Troubleshoot

To resolve this error:

1. Delete the affected source from the data library.
2. Recreate the source so that Agentforce provisions a new Data 360 object.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_DC_ENTITY_DELETED`

## ADL_DC_INSUFFICIENT_ACCESS

You or the running user don't have access to the Data 360 object that backs this source, or the object is read-only. Review your permissions, or ask your Salesforce admin to grant the required Data 360 permissions.

This error occurs when:

- You or the running user don't have the Data 360 permissions required to manage this source.
- The Data 360 object for this source is read-only.

### How to Troubleshoot

To resolve this error:

1. Confirm that you and the running user have the required Data 360 permission sets.
2. If you recently updated permissions, sign out and sign back in so that they take effect.
3. If the object is read-only, check whether it can be made editable in Data 360.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_DC_INSUFFICIENT_ACCESS`

## ADL_DC_INVALID_INPUT

Data 360 rejected this source because one or more inputs are invalid. Correct the source details and try again.

This error occurs when:

- A name exceeds the length that Data 360 allows.

### How to Troubleshoot

To resolve this error:

1. Review the source details, such as names and labels.
2. Shorten or correct the invalid values, then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_DC_INVALID_INPUT`

## ADL_DC_LIMIT_EXCEEDED

Agentforce couldn't provision this source because your org exceeded a Data 360 limit. Free up capacity or request a higher limit, then try again.

This error occurs when:

- The org reached a Data 360 limit, such as the maximum number of data transforms.

### How to Troubleshoot

To resolve this error:

1. Delete Data 360 assets that you no longer need to free up capacity.
2. If you need a higher limit, contact Salesforce Customer Support.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_DC_LIMIT_EXCEEDED`

## ADL_DC_NOT_FOUND

Agentforce couldn't find the Data 360 object that backs this source. The object may have been deleted, or it may not have been created yet.

This error occurs when:

- The Data 360 object for this source was deleted.
- Provisioning for this source hasn't created the Data 360 object yet.

### How to Troubleshoot

To resolve this error:

1. If you created the source recently, wait for provisioning to finish, then check the source status.
2. If the Data 360 object no longer exists, delete the source and recreate it.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_DC_NOT_FOUND`

## ADL_DC_RATE_LIMITED

Data 360 is temporarily limiting requests for this source. This is usually a temporary issue. Wait a moment and try again.

This error occurs when:

- Too many requests reached Data 360 in a short period.

### How to Troubleshoot

To resolve this error:

1. Wait at least 5 seconds, then try again.
2. If you send requests in bulk, send them less often.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_DC_RATE_LIMITED`

## ADL_DC_SERVER_ERROR

Data 360 returned a server error while provisioning this source. This is usually a temporary issue. Wait a few minutes and try again.

This error occurs when:

- Data 360 had a temporary problem while processing the request.

### How to Troubleshoot

To resolve this error:

1. Wait a few minutes, then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_DC_SERVER_ERROR`

## ADL_DC_TENANT_NOT_READY

The Data 360 tenant backing this library is still provisioning and isn't active yet. Wait for provisioning to complete, then try again.

This error occurs when:

- Data 360 was recently enabled and the tenant is still initializing.

### How to Troubleshoot

To resolve this error:

1. Wait a few minutes for Data 360 provisioning to complete.
2. Try the operation again once the tenant is active.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_DC_TENANT_NOT_READY`

## ADL_DC_TENANT_UNAVAILABLE

The Data 360 tenant backing this library has expired or been deprovisioned, so the operation can't complete.

This error occurs when:

- The org's Data 360 license has expired.
- The Data 360 tenant was deprovisioned or deleted.

### How to Troubleshoot

To resolve this error:

1. Confirm that Data 360 is licensed and provisioned for this org.
2. If the tenant was deprovisioned, contact Salesforce Customer Support to restore or re-provision Data 360.
3. Try the operation again once the tenant is available.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_DC_TENANT_UNAVAILABLE`

## ADL_DC_UNPROCESSABLE

Data 360 couldn't process this source because it rejected part of the source's configuration. Correct the configuration and try again.

This error occurs when:

- The source configuration includes a value that Data 360 doesn't accept.

### How to Troubleshoot

To resolve this error:

1. Review the source configuration, such as field selections and names.
2. Correct the configuration, then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_DC_UNPROCESSABLE`

## ADL_DELETE_FAILED

The delete operation couldn't complete because of a temporary system error. Wait a moment and try again.

This error occurs when:

- A temporary error prevented the delete from completing.
- An upstream dependency was unavailable when the request was processed.

### How to Troubleshoot

To resolve this error:

1. Wait about 30 seconds, then try the delete operation again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_DELETE_FAILED`

## ADL_DELETE_IN_USE

The resource can't be deleted because another resource is currently using it. Remove or update the references first, then try again.

This error occurs when:

- The resource is referenced by another resource that must be removed or updated first.
- A dependent resource still points to this one.

### How to Troubleshoot

To resolve this error:

1. Identify the resources that reference this one and remove or update those references first.
2. Try again once no other resource points to it.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_DELETE_IN_USE`

## ADL_DRIVE_ACCESS_DENIED

The user making this request doesn't have Data 360 drive access, so the operation couldn't complete.

This error occurs when:

- The user hasn't been granted Data 360 drive access.
- The user's Data 360 drive permissions were changed or revoked.

### How to Troubleshoot

To resolve this error:

1. Confirm which user the request ran as.
2. Ask your Salesforce admin to grant Data 360 drive access to that user.
3. Try the operation again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_DRIVE_ACCESS_DENIED`
- The username or user ID that encountered the error

## ADL_DRIVE_CREDENTIALS_UNAVAILABLE

Agentforce couldn't generate the credentials needed for Data 360 drive access. A dependent service was temporarily unavailable. This usually clears on its own.

This error occurs when:

- The credential service Agentforce depends on was temporarily unavailable.

### How to Troubleshoot

To resolve this error:

1. Wait about 15 seconds, then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_DRIVE_CREDENTIALS_UNAVAILABLE`

## ADL_DRIVE_TEMPORARILY_UNAVAILABLE

File storage for this data library is temporarily unavailable. This is usually a temporary issue. Wait a few minutes and try again.

This error occurs when:

- The org is in a scheduled maintenance window.
- The org reached its API request limit.

### How to Troubleshoot

To resolve this error:

1. Wait a few minutes, then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_DRIVE_TEMPORARILY_UNAVAILABLE`

## ADL_DUPLICATE_CONTENT_FIELDS

A content field appears more than once in your request. Each content field must be unique.

This error occurs when:

- The same content field is listed twice in the request.
- Two content field entries resolve to the same underlying field.

### How to Troubleshoot

To resolve this error:

1. Remove duplicate content field entries from the request.
2. Confirm each content field is listed exactly once.
3. Try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_DUPLICATE_CONTENT_FIELDS`

## ADL_DUPLICATE_FILE_NAME

Another file with the same name already exists on this source. Use a unique file name and try again.

This error occurs when:

- A file with the same `fileName` was already uploaded to this source.
- A prior upload of the same file didn't complete cleanly and left a partial record.
- Two parallel uploads used the same file name.

### How to Troubleshoot

To resolve this error:

1. Rename the file locally and retry the upload, or delete the existing file with the same name first.
2. If the duplicate is leftover from a failed upload, remove it before continuing.
3. Try again with a unique `fileName`.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_DUPLICATE_FILE_NAME`

## ADL_DUPLICATE_PRIMARY_FIELDS

More than one field in your request is marked as primary, but only one primary field is allowed.

This error occurs when:

- Two or more fields in the request are flagged as primary.
- A prior primary field wasn't cleared before marking a new one.

### How to Troubleshoot

To resolve this error:

1. Review the request and confirm exactly one field is marked as primary.
2. Clear the primary flag on all other fields.
3. Try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_DUPLICATE_PRIMARY_FIELDS`

## ADL_EMPTY_FILE_SIZE

The file you uploaded is empty and can't be indexed. Upload a file that contains content.

This error occurs when:

- The uploaded file has zero bytes.

### How to Troubleshoot

To resolve this error:

1. Confirm the file you're uploading contains content.
2. Upload a non-empty file and reference it in a new request.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_EMPTY_FILE_SIZE`
- The name of the file you attempted to upload

## ADL_EXCEEDED_FILE_SIZE_LIMIT

The file you uploaded exceeds the maximum allowed size for a data library file. Use a smaller file or split the content across multiple files.

This error occurs when:

- The file is larger than the per-file size limit for the data library.

### How to Troubleshoot

To resolve this error:

1. Check the file size against the documented per-file limit.
2. Upload a smaller file, or split the content across multiple smaller files.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_EXCEEDED_FILE_SIZE_LIMIT`
- The size of the file you attempted to upload

## ADL_FEATURE_NOT_ENABLED

Agentforce Data Library isn't enabled for your org. Ask your Salesforce admin to enable it, then try again.

This error occurs when:

- The Agentforce Data Library feature isn't enabled in your org's setup.

### How to Troubleshoot

To resolve this error:

1. Ask your Salesforce admin to enable Agentforce Data Library for your org.
2. Once it's enabled, try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_FEATURE_NOT_ENABLED`
- The org ID and the operation you were attempting

## ADL_FILES_NOT_UPLOADED

One or more files referenced in your request aren't present in storage. The upload either didn't start or didn't complete for those files. Waiting and retrying the same request won't create the missing files. You need to upload them again first.

This error occurs when:

- A file upload URL was obtained but the file was never uploaded to it.
- The upload to the file upload URL failed and the failure wasn't surfaced.
- The file was uploaded to a different URL than the one referenced in this request.
- The `filePath` in the request was copied from a different session and doesn't correspond to a completed upload.

### How to Troubleshoot

To resolve this error:

1. Don't retry the same request. Waiting won't create the missing file.
2. Request a fresh file upload URL and upload the file to it. Confirm the upload completed successfully.
3. Reference the newly uploaded file in a new request.
4. If uploads keep failing, verify network connectivity and that the file meets the size and content-type requirements for the upload URL.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_FILES_NOT_UPLOADED`
- The `filePath` values that failed, and the upload URL used to try to upload each one (if known)

## ADL_FILES_REQUIRED

This operation requires at least one file, but none were provided.

This error occurs when:

- The request omitted the file list entirely.
- The file list was present but empty.
- An upstream step was expected to attach files and didn't.

### How to Troubleshoot

To resolve this error:

1. Attach at least one file to the request.
2. If files come from an upstream step, verify that step produces a non-empty result before this operation runs.
3. Try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_FILES_REQUIRED`

## ADL_FILE_DOWNLOAD_OR_PARSE_FAILED

Agentforce couldn't download or parse the file during indexing. This may be a temporary issue with file storage.

This error occurs when:

- The file storage service was temporarily unreachable.
- The file content couldn't be parsed.

### How to Troubleshoot

To resolve this error:

1. Wait about 30 seconds, then try again.
2. If the error persists, confirm the file is a supported, non-corrupt file type.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_FILE_DOWNLOAD_OR_PARSE_FAILED`
- The name or ID of the file that failed to download or parse

## ADL_FILE_LIMIT_EXCEEDED

The number of files in this request exceeds the per-request limit. Split the files across multiple requests and try again.

This error occurs when:

- The request included more files than the per-request maximum.

### How to Troubleshoot

To resolve this error:

1. Split the files across multiple requests, keeping each under the maximum file count.
2. Submit the requests separately.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_FILE_LIMIT_EXCEEDED`

## ADL_FILE_MIGRATION_FAILED

File migration to the upstream store failed. This is usually a temporary issue. Wait a moment and try again.

This error occurs when:

- A temporary issue occurred during file migration.
- The upstream storage service was temporarily unavailable.

### How to Troubleshoot

To resolve this error:

1. Wait a moment and try again.
2. If the error persists, contact Salesforce Customer Support.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_FILE_MIGRATION_FAILED`
- The approximate time the error occurred (UTC) and the library name or ID and the affected files (if known)

## ADL_FILE_NOT_FOUND

The file you requested doesn't exist on the specified source. Verify the file identifier and try again.

This error occurs when:

- The `fileId` in the request doesn't match any file on the target source.
- The file was deleted or replaced after the identifier was captured.
- The `fileId` is correct but belongs to a different source than the one in the request path.

### How to Troubleshoot

To resolve this error:

1. Look up the current files on the target source and copy the correct `fileId`.
2. Confirm the file belongs to the source referenced in the request.
3. Try again with the correct `fileId`.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_FILE_NOT_FOUND`

## ADL_FILE_NOT_FOUND_IN_LIBRARY

The file name in your request doesn't match any file in the data library. Verify the file name and confirm you're targeting the right library.

This error occurs when:

- The `fileName` in your request doesn't match any file in the specified library.
- The file was deleted after you obtained its name.
- The request targets the wrong library.

### How to Troubleshoot

To resolve this error:

1. List the files in the target library and confirm the file name is correct.
2. Confirm the request targets the correct library.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_FILE_NOT_FOUND_IN_LIBRARY`
- The `fileName` value from your request and the target library name

## ADL_FILE_PATH_OWNERSHIP

The file path you provided isn't valid for your user context. The path must reference a location within your own Data 360 file storage root.

This error occurs when:

- The file path points to a location outside your accessible file storage.
- The file path belongs to another user's storage area.
- A stale or absolute path was used from a different user context.

### How to Troubleshoot

To resolve this error:

1. Check that the file path resolves within your own accessible storage area.
2. If you need to share files across users, ask the owning user to reference them from their own context.
3. Try again with a corrected file path.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_FILE_PATH_OWNERSHIP`

## ADL_FILE_STATUS_NOT_FOUND

No indexing status record was found for the file ID in your request. Confirm the file ID is correct and that the file was submitted for indexing.

This error occurs when:

- The `fileId` doesn't match any tracked file.
- Indexing hasn't started for the file, so no status record exists yet.

### How to Troubleshoot

To resolve this error:

1. Confirm the `fileId` in your request is correct.
2. Confirm the file was submitted for indexing before checking its status.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_FILE_STATUS_NOT_FOUND`
- The `fileId` value from your request

## ADL_INDEXING_FAILED

Document indexing failed for one or more files. This is usually a temporary issue. Wait a moment and try again.

This error occurs when:

- A temporary issue occurred during document indexing.
- The indexing service was temporarily unavailable.

### How to Troubleshoot

To resolve this error:

1. Wait a moment and try again.
2. If the error persists, contact Salesforce Customer Support.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_INDEXING_FAILED`
- The approximate time the error occurred (UTC) and the library name or ID and the affected files (if known)

## ADL_INDEXING_GENERIC_FAILURE

An unexpected error occurred while indexing this document. This is usually a temporary issue.

This error occurs when:

- A temporary error occurred in the indexing pipeline.

### How to Troubleshoot

To resolve this error:

1. Wait about 30 seconds, then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_INDEXING_GENERIC_FAILURE`
- The name or ID of the document that failed to index

## ADL_INTERNAL_ERROR

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_INTERNAL_ERROR`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## ADL_INVALID_DESCRIPTION

The description you provided exceeds the maximum allowed length. Shorten it and try again.

This error occurs when:

- The description text is longer than the maximum allowed character count.

### How to Troubleshoot

To resolve this error:

1. Shorten the description to fit within the maximum length.
2. Try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_INVALID_DESCRIPTION`

## ADL_INVALID_DEVELOPER_NAME

The developer name you provided doesn't meet Salesforce naming rules. Correct the name and try again.

This error occurs when:

- The `developerName` contains characters other than letters, digits, and underscores.
- The name starts with a digit or underscore, or ends with an underscore.
- The name exceeds the maximum allowed length.

### How to Troubleshoot

To resolve this error:

1. Use only letters, digits, and underscores in the developer name.
2. Start the name with a letter and keep it within the length limit.
3. Try again with a conforming `developerName`.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_INVALID_DEVELOPER_NAME`

## ADL_INVALID_FIELD_NAME

The field name you provided isn't valid. Correct it and try again.

This error occurs when:

- The `fieldName` contains characters that aren't allowed.
- The field name doesn't match a known field on the target resource.
- There's a typo or casing mismatch in the field name.

### How to Troubleshoot

To resolve this error:

1. Check the field naming rules and the target resource's field list.
2. Correct the `fieldName` value.
3. Try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_INVALID_FIELD_NAME`

## ADL_INVALID_FIELD_TYPE

The field type you provided for this field isn't supported. Correct it and try again.

This error occurs when:

- The field type supplied for `fieldName` isn't one of the supported types.
- There's a typo or casing mismatch in `fieldType`.
- The field type was valid at some point but has since been retired.

### How to Troubleshoot

To resolve this error:

1. Check the Agentforce Data Library documentation for the supported field types.
2. Correct the `fieldType` value for the field named `fieldName`.
3. Try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_INVALID_FIELD_TYPE`

## ADL_INVALID_FILE_NAME

The file name you provided contains disallowed characters or exceeds the maximum length.

This error occurs when:

- The `fileName` contains disallowed characters (for example, path separators or control characters).
- The name exceeds the maximum allowed length.
- The name is empty or consists only of whitespace.

### How to Troubleshoot

To resolve this error:

1. Remove disallowed characters from the file name.
2. Shorten the name to fit within the maximum length.
3. Try again with a valid `fileName`.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_INVALID_FILE_NAME`

## ADL_INVALID_INDEX_MODE

The index mode you provided isn't supported. Check the supported values and try again.

This error occurs when:

- The index mode value isn't one of the supported options.
- There's a typo or casing mismatch in the index mode value.

### How to Troubleshoot

To resolve this error:

1. Check the documentation for the supported index modes.
2. Correct the index mode value.
3. Try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_INVALID_INDEX_MODE`

## ADL_INVALID_MASTER_LABEL

The master label you provided is empty or exceeds the maximum allowed length.

This error occurs when:

- The `masterLabel` field was left blank.
- The label exceeds the maximum allowed character length.

### How to Troubleshoot

To resolve this error:

1. Provide a non-empty master label.
2. Shorten the label to fit within the maximum length.
3. Try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_INVALID_MASTER_LABEL`

## ADL_INVALID_OFFSET

The offset you provided is negative or exceeds the result set size. Provide a valid offset and try again.

This error occurs when:

- The `offset` is negative.
- The `offset` is greater than or equal to the total number of results.
- The request is paging past the end of the result set.

### How to Troubleshoot

To resolve this error:

1. Set `offset` to a non-negative value less than the total result count.
2. If you're at the end of the result set, stop paging.
3. Try again with a valid `offset`.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_INVALID_OFFSET`

## ADL_INVALID_PAGE_SIZE

The page size you provided is outside the valid range. Provide a value between 1 and the maximum page size, then try again.

This error occurs when:

- The `pageSize` is less than 1 or greater than `maxPageSize`.
- The request is paging with a size the server no longer supports.

### How to Troubleshoot

To resolve this error:

1. Set `pageSize` to a value between 1 and `maxPageSize` (inclusive).
2. If you need more results, page through them instead of requesting a larger single page.
3. Try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_INVALID_PAGE_SIZE`

## ADL_INVALID_SOURCE_TYPE

The source type you provided isn't valid. Check the supported values and try again.

This error occurs when:

- The `sourceType` value isn't one of the supported types.
- There's a typo or casing mismatch in the source type value.
- The source type was valid at some point but has since been retired.

### How to Troubleshoot

To resolve this error:

1. Check the Agentforce Data Library documentation for the current list of supported source types.
2. Correct the `sourceType` value to one of the supported values.
3. Try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_INVALID_SOURCE_TYPE`

## ADL_INVALID_SOURCE_TYPE_FILTER

The source type filter you provided isn't valid. Check the supported filter values and try again.

This error occurs when:

- The source type filter value isn't one of the supported filter options.
- There's a typo or casing mismatch in the filter value.

### How to Troubleshoot

To resolve this error:

1. Check the documentation for the supported source type filter values.
2. Correct the filter to a supported value.
3. Try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_INVALID_SOURCE_TYPE_FILTER`

## ADL_INVALID_WAIT_MAX_TIME

The wait-max-time value you provided is outside the valid range. Check the supported range and try again.

This error occurs when:

- The `waitMaxTime` value is negative, zero, or exceeds the maximum allowed.
- A unit conversion mistake put the value in the wrong range (for example, milliseconds instead of seconds).

### How to Troubleshoot

To resolve this error:

1. Check the documentation for the supported `waitMaxTime` range.
2. Set `waitMaxTime` to a value within the supported range.
3. Try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_INVALID_WAIT_MAX_TIME`

## ADL_JIT_TIMEOUT

Agentforce couldn't finish indexing this document before the time limit. This is usually caused by high indexing load or a large document.

This error occurs when:

- The indexing pipeline was under heavy load.
- The document is large and indexing exceeded the allowed time.

### How to Troubleshoot

To resolve this error:

1. Wait a few minutes, then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_JIT_TIMEOUT`
- The name or ID of the document being indexed

## ADL_KNOWLEDGE_DMO_MAPPING_MISSING

The Knowledge field exists, but its Data 360 field mapping isn't available, so Agentforce can't use the field.

This error occurs when:

- The Data 360 mapping for this Knowledge field hasn't finished setting up.
- The Knowledge field isn't mapped in Data 360.

### How to Troubleshoot

To resolve this error:

1. Note the field name from the error message.
2. Contact Salesforce Customer Support with the field name for help resolving the mapping.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_KNOWLEDGE_DMO_MAPPING_MISSING`
- The Knowledge field name from the error message

## ADL_KNOWLEDGE_FIELD_NOT_FOUND

The field name in your request doesn't exist on the Knowledge article object. Provide a valid field name.

This error occurs when:

- The `fieldName` doesn't match any field on `Knowledge__kav`.
- The field was removed or renamed after the request was built.

### How to Troubleshoot

To resolve this error:

1. Look up the available fields on the `Knowledge__kav` object in your org.
2. Update the `fieldName` in your request to a field that exists on the object.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_KNOWLEDGE_FIELD_NOT_FOUND`
- The `fieldName` value from your request

## ADL_LIBRARY_ALREADY_EXISTS

A library with the name or identifier you provided already exists. Choose a different name or identifier and try again.

This error occurs when:

- The `libraryName` matches an existing library in this org.
- A prior create attempt succeeded partially and left an existing record.

### How to Troubleshoot

To resolve this error:

1. Choose a unique `libraryName` and try again.
2. If a prior create was expected to fail, check whether the library was actually created and reuse it instead of creating a new one.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_LIBRARY_ALREADY_EXISTS`

## ADL_LIBRARY_NOT_FOUND

The data library you requested doesn't exist in this org. Verify the library identifier and try again.

This error occurs when:

- The `libraryId` in the request doesn't match any library in this org.
- The library was deleted or renamed after the identifier was captured.
- The request is being sent to a different org than the one where the library exists.

### How to Troubleshoot

To resolve this error:

1. Look up the library in Agentforce and copy the current identifier.
2. Verify the request is targeting the same org the library belongs to.
3. Try again with the correct `libraryId`.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_LIBRARY_NOT_FOUND`

## ADL_MISMATCH_SOURCE_TYPE

The source type in your request doesn't match the source type the existing source was created with. You can't change a source's type after creation.

This error occurs when:

- The request is trying to update an existing source with a different source type than it was created with.
- The `sourceType` field was accidentally changed on an update call.

### How to Troubleshoot

To resolve this error:

1. Look up the existing source's type and match it in the request.
2. If you need a different source type, delete the existing source and create a new one with the desired type.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_MISMATCH_SOURCE_TYPE`

## ADL_MISSING_ORG_PREREQUISITE

Your org doesn't satisfy a required prerequisite for this operation. Ask your Salesforce admin to review and configure the prerequisites, then try again.

This error occurs when:

- Your org is missing a required permission, license, or dependent feature needed for this operation.

### How to Troubleshoot

To resolve this error:

1. Ask your Salesforce admin to review the org's Agentforce Data Library prerequisites and enable any missing ones (for example, required org permissions, license provisioning, or dependent features).
2. Once the prerequisite is in place, try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_MISSING_ORG_PREREQUISITE`
- The org ID and the operation you were attempting

## ADL_MISSING_REQUIRED_FIELD

A required field is missing from your request. Add the field and try again.

This error occurs when:

- The `fieldName` shown in the error was omitted from the request.
- The field was present but set to an empty string or null.
- A typo in the field key caused the field to be skipped.

### How to Troubleshoot

To resolve this error:

1. Add the required field (`fieldName`) to the request body.
2. Provide a non-empty value for the field.
3. Try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_MISSING_REQUIRED_FIELD`

## ADL_NON_DEFAULT_DATASPACE

Agentforce Data Library operations are only supported in the default dataspace. There's no configuration change that enables it in non-default dataspaces.

This error occurs when:

- The request is targeting a non-default dataspace, which isn't supported by Agentforce Data Library.

### How to Troubleshoot

To resolve this error:

1. Switch the request context to the default dataspace and try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_NON_DEFAULT_DATASPACE`
- The dataspace and org ID

## ADL_OVERLAPPING_CONTENT_FIELD

A content field in your request overlaps with another already configured on this source. Choose a non-overlapping field or remove the existing configuration first.

This error occurs when:

- The new content field resolves to the same underlying data as an already-configured content field.
- Two content fields cover the same field path with different labels.

### How to Troubleshoot

To resolve this error:

1. Review the existing content fields on the source and identify the overlap.
2. Choose a non-overlapping content field, or remove the existing configuration before adding the new one.
3. Try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_OVERLAPPING_CONTENT_FIELD`

## ADL_PERMISSION_DENIED

You don't have permission to perform this operation on the specified Agentforce Data Library resource. Contact your Salesforce admin to grant access.

This error occurs when:

- The acting user doesn't have the permission required for this Agentforce Data Library operation.

### How to Troubleshoot

To resolve this error:

1. Ask your Salesforce admin to grant the permission required for Agentforce Data Library operations on the affected resource.
2. Confirm you're authenticated as the correct user before trying again. The permission is checked against the acting user, not the org.
3. If access was recently granted, sign out and sign back in so the session picks up the updated permissions.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_PERMISSION_DENIED`
- The Salesforce user and the resource you were trying to access

## ADL_PRIMARY_FIELDS_IMMUTABLE

Primary fields can't be modified after a source is created. If you need a different primary field, delete and recreate the source.

This error occurs when:

- The update request tries to change which field is marked primary on an existing source.
- The primary field configuration was regenerated on the client and no longer matches the source.

### How to Troubleshoot

To resolve this error:

1. Keep the existing primary field configuration on the source.
2. If you need a different primary field, delete and recreate the source with the desired configuration.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_PRIMARY_FIELDS_IMMUTABLE`

## ADL_PROVISIONING_IN_PROGRESS

Library provisioning is still in progress. Wait a few minutes and try again.

This error occurs when:

- The library was recently created and its backing infrastructure is still being provisioned.
- Provisioning is running longer than usual for this org.

### How to Troubleshoot

To resolve this error:

1. Wait a few minutes and try again.
2. Poll the library's status until it reaches the ready state before proceeding.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_PROVISIONING_IN_PROGRESS`

## ADL_RETRIEVER_ACTION_DELETE_FAILED

Agentforce couldn't delete the data library because it couldn't check or remove the library's retriever action. The data library still exists. Wait 30 seconds and try deleting it again.

This error occurs when:

- A temporary issue prevented Agentforce from checking or removing the retriever action.

### How to Troubleshoot

To resolve this error:

1. Wait 30 seconds, then try deleting the data library again.
2. If the delete succeeds, no further action is needed.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_RETRIEVER_ACTION_DELETE_FAILED`
- The name or ID of the data library you were deleting
- The approximate time the error occurred (UTC)

## ADL_RETRIEVER_ACTION_NAME_TAKEN

Another action in your org already uses the API name that this data library's retriever action needs. Delete that action, or give this data library a different API name.

This error occurs when:

- Another action in the org has the API name that Agentforce derives from the data library's API name.
- An action left over from an earlier data library with the same API name still exists.

### How to Troubleshoot

To resolve this error:

1. Find the existing action with the API name in the error message.
2. If you no longer need that action, delete it, then save the data library again.
3. If you still need it, give this data library a different API name so its retriever action gets a different API name.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_RETRIEVER_ACTION_NAME_TAKEN`
- The data library API name and the action API name from the error message

## ADL_RETRIEVER_FAILED

Retriever provisioning failed. This is usually a temporary issue. Wait a moment and try again.

This error occurs when:

- A temporary issue occurred during retriever provisioning.
- The provisioning service was temporarily unavailable.

### How to Troubleshoot

To resolve this error:

1. Wait a moment and try again.
2. If the error persists, contact Salesforce Customer Support.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_RETRIEVER_FAILED`
- The approximate time the error occurred (UTC) and the library name or ID the retriever provisioning was targeting

## ADL_RETRIEVER_IS_ADL_OWNED

The retriever you referenced belongs to another data library and can't be shared across libraries. Use a custom retriever instead.

This error occurs when:

- The `retrieverId` points to a retriever owned by a different data library.

### How to Troubleshoot

To resolve this error:

1. Choose a custom retriever with owner type Customer, UI, or API.
2. Reference that retriever's `retrieverId` in your request.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_RETRIEVER_IS_ADL_OWNED`
- The `retrieverId` value from your request

## ADL_RETRIEVER_NOT_ACTIVE

The retriever you requested is currently inactive. Activate it before issuing this request.

This error occurs when:

- The retriever exists but is in an inactive state.
- The retriever was deactivated by an admin after being previously active.

### How to Troubleshoot

To resolve this error:

1. Activate the retriever in Agentforce.
2. Try again once the retriever is active.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_RETRIEVER_NOT_ACTIVE`

## ADL_RETRIEVER_NOT_FOUND

The retriever you requested doesn't exist. Verify the retriever identifier and try again.

This error occurs when:

- The `retrieverId` in the request doesn't match any retriever in this org.
- The retriever was deleted after the identifier was captured.
- The request is being sent to a different org than the one where the retriever exists.

### How to Troubleshoot

To resolve this error:

1. Look up the retriever in Agentforce and copy the current `retrieverId`.
2. Verify the request is targeting the correct org.
3. Try again with the correct `retrieverId`.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_RETRIEVER_NOT_FOUND`

## ADL_SEARCH_INDEX_FAILED

Search index provisioning failed. This is usually a temporary issue. Wait a moment and try again.

This error occurs when:

- A temporary issue occurred during search index provisioning.
- The provisioning service was temporarily unavailable.

### How to Troubleshoot

To resolve this error:

1. Wait a moment and try again.
2. If the error persists, contact Salesforce Customer Support.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_SEARCH_INDEX_FAILED`
- The approximate time the error occurred (UTC) and the library name or ID the search index provisioning was targeting

## ADL_SEARCH_INDEX_QUOTA_EXCEEDED

Your org has reached the maximum number of search indexes allowed. Delete unused indexes to free up space, then try again.

This error occurs when:

- The org already has the maximum permitted number of search indexes.
- An older, no-longer-needed index is still occupying a slot.

### How to Troubleshoot

To resolve this error:

1. Identify any search indexes that are no longer needed and delete them.
2. Try again once a slot is available.
3. If your workflow requires more indexes than the current quota allows, contact Salesforce Customer Support to discuss options.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_SEARCH_INDEX_QUOTA_EXCEEDED`

## ADL_SOURCE_NOT_FOUND

The data source you requested doesn't exist on the specified library. Verify the source identifier and try again.

This error occurs when:

- The `sourceId` in the request doesn't match any source on the target library.
- The source was deleted, or a stale identifier is still in use.
- The `sourceId` is correct but belongs to a different library than the one in the request path.

### How to Troubleshoot

To resolve this error:

1. Look up the current sources on the target library and copy the correct `sourceId`.
2. Confirm the source belongs to the library referenced in the request.
3. Try again with the correct `sourceId`.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_SOURCE_NOT_FOUND`

## ADL_TEMPORARILY_UNAVAILABLE

The service is temporarily unavailable, possibly because of scheduled maintenance. This is usually a temporary issue. Wait a few minutes and try again.

This error occurs when:

- The org is in a scheduled maintenance window.
- The service had a temporary database issue.

### How to Troubleshoot

To resolve this error:

1. Wait a few minutes, then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_TEMPORARILY_UNAVAILABLE`

## ADL_UNSUPPORTED_FILE_TYPE

The file type you provided isn't supported by Agentforce Data Library. Convert the file to a supported format and try again.

This error occurs when:

- The file's extension isn't on the supported file type list.
- The file was renamed with an extension that misrepresents its actual content.

### How to Troubleshoot

To resolve this error:

1. Check the documentation for the supported file types.
2. Convert the file to a supported format, or exclude it from this operation.
3. Try again with only supported file types.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_UNSUPPORTED_FILE_TYPE`

## ADL_UNSUPPORTED_SOURCE_TYPE

The source type you provided isn't currently supported by Agentforce Data Library.

This error occurs when:

- The source type is recognized as a valid identifier but isn't yet enabled for Agentforce Data Library.
- The source type has been deprecated for Agentforce Data Library use.

### How to Troubleshoot

To resolve this error:

1. Check the Agentforce Data Library documentation for the currently supported source types.
2. Choose a supported source type for this operation.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_UNSUPPORTED_SOURCE_TYPE`

## ADL_UPDATE_IN_PROGRESS

An update is already in progress on this resource. Wait for it to finish and try again.

This error occurs when:

- A previous update on the same resource hasn't finished yet.
- Two clients issued updates against the same resource at the same time.

### How to Troubleshoot

To resolve this error:

1. Wait for the in-progress update to finish before trying again.
2. If the update appears stuck, check the resource's status to confirm it eventually reaches a terminal state.
3. Try again once the resource is idle.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_UPDATE_IN_PROGRESS`

## ADL_UPLOAD_NOT_READY

The upload isn't ready for the requested operation yet. Wait for the upload to complete and try again.

This error occurs when:

- The upload was still in progress when the follow-up operation ran.
- The request ran too soon after the upload started.

### How to Troubleshoot

To resolve this error:

1. Wait for the upload to reach the ready state before running the follow-up operation.
2. Check the upload status periodically. Wait a moment between checks.
3. Try again once the upload is ready.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_UPLOAD_NOT_READY`

## ADL_UPLOAD_NOT_READY_TIMEOUT

The upload didn't become ready before the wait-max-time expired. Wait a while and try again. The upload may still complete on its own.

This error occurs when:

- The upload took longer than the configured `waitMaxTime`.
- The upload is still in progress and just needs more time.

### How to Troubleshoot

To resolve this error:

1. If the upload is expected to take longer, increase `waitMaxTime` for this operation.
2. Wait and try again. The upload may complete on its own.
3. If the upload never completes, contact Salesforce Customer Support.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ADL_UPLOAD_NOT_READY_TIMEOUT`
