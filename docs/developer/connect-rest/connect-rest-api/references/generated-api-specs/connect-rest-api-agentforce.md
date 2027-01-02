---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56495dd40afc58531ac42fb508ae0977ffec9d66e94bdc95044494e4f0b4642f
title: Agentforce Connect REST API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/references/generated-api-specs/connect-rest-api-agentforce.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-agentforce
source_site: developer.salesforce.com
content_type: documentation
content_hash: c53e9c04e95071e8e95b0e1de082dc47b52b8110cbee19c648df29ae743354af
products:
  - Salesforce Platform
---
Agentforce Connect REST API

# Agentforce Connect REST API

> **Note**: The API Reference has a new three-panel layout. Browse grouped endpoints on the left, review endpoint details in the center, and access examples on the right.

**Important**: Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

**Version:** v68.0

## Servers

*   `https://{MyDomainName}.my.salesforce.com/services/data/v68.0` API server for your Salesforce org.
    *   ``MyDomainName (default None) Your org's My Domain name, which is used as a subdomain for the URLs that Salesforce uses to serve your org. For example, if your Lightning URL is `https://yourcompanyname.lightning.force.com`, then your My Domain name is `yourcompanyname`. Find your My Domain name and login URL on the My Domain page in Setup, or use the `getMyDomainName()` method in the Apex Domain class.``

## Tags

### Agentforce Data Libraries Resources

Agentforce Data Libraries enhance the accuracy of AI features like Agentforce Agents by connecting them to your trusted data sources. Data libraries use unstructured or semi-structured data so that they can take large sets of information that exist on the web, in documents, or as large text inputs in fields, and turn that into more useful, searchable information.

### Agentforce Data Library Express Resources

> _These APIs are a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/customer-agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this pilot or beta service is at the Customer's sole discretion._

Data Library Express indexes your uploaded files in seconds and doesn't consume Data 360 or Agentforce credits. Choose an Express library for text, PDF, HTML, and MD files, totaling under 100 MB, whose key information is in text rather than in images. You can add multiple express libraries to your Agentforce agents.

#### Limits

*   A library holds at most 1000 files and 100 MB (104,857,600 bytes) in total, counted from the caller-declared `fileSize` of every file.
*   `file-upload-urls`, `files` (POST), `files/delete` and `indexing` accept at most 1000 entries per request.
*   Supported file extensions (case-insensitive): `.txt`, `.md`, `.html`, `.htm`, `.pdf`. `file-upload-urls`, `files` (POST) and `indexing` reject any other extension with `400` `AEC_FILE_TYPE_UNSUPPORTED` (or `AEC_FILE_TYPE_MISSING_EXTENSION`) before anything is created.
*   Field lengths (characters): `masterLabel` 80, `developerName` 64, `description` 255, `retrieverLabel` 80, `retrieverDescription` 1333, `actionLabel` 240, `actionDescription` 131072, file name 255 (`fileName`, or the last segment of `filePath`). A value over its limit is rejected with `400` `AEC_FIELD_TOO_LONG` (or `AEC_FILE_NAME_TOO_LONG`) before anything is created.

#### Errors

This library reports errors in two places: failed requests and outcomes inside a response body.

1.  **Failed requests (4xx/5xx)** use the standard Connect error body, `[{"errorCode": "<ConnectErrorCode>", "message": "<localized text>"}]`. `errorCode` is a generic platform value; branch on the HTTP status:
    *   `400` — fix the request: a missing body (`AEC_REQUEST_BODY_REQUIRED`), a missing or malformed field, a limit exceeded, or a call the library isn't ready for (add files before the first `/indexing`)
    *   `403` — `FUNCTIONALITY_NOT_ENABLED`: the user lacks the GenAI Unified Setup permission, or Data Library Express isn't enabled for the org
    *   `404` — no express library (or file) matches the id or API name
    *   `409` — a duplicate name, adding/deleting files while a build is in progress, the indexing service reporting a build already running for the library, or deleting a library that agents or other features still use (`DEPENDENCY_EXISTS`)
    *   `503` — the indexing service is temporarily unavailable or at capacity; wait, then retry
    *   `500` — unexpected; the request can be retried

The `AEC_*` names listed under each response below identify which localized `message` is returned. They aren't a separate field in the response.

2.  **Outcomes inside a response body** (a successful `2xx` response) carry an `error` object (`AecErrorOutput`): `{"code": "<error code>", "message": "<localized text>"}`. Branch on `code`, which is stable. `message` is localized to the user's language and states the next step, so you can show it as is, even for a code you don't recognize. An `error` object appears:
    *   on the library in `GET .../status` (and the by-retriever status), only when `status` is `FAILED`;
    *   on each `INDEX_FAILED` file in `GET .../status` and `GET .../files`;
    *   on each `errors[]` entry of `POST .../files/delete`.

The `errors[]` on the add-files and indexing responses is always empty. Use `GET .../status` or `GET .../files` for per-file outcomes.

A `READY` library can have failed files: then the library `error` is absent and each failed file carries its own.

| Error Code | Location | Meaning | Next Step |
| --- | --- | --- | --- |
| `AEC_FILE_NOT_FOUND_IN_SOURCE` | file | The build couldn't find the file in storage | Upload again, re-index |
| `AEC_FILE_NO_EXTRACTABLE_TEXT` | file | No readable text (e.g. scanned/image-only PDF) | Replace the file |
| `AEC_FILE_UNSUPPORTED` | file | Type or format not supported | Replace the file |
| `AEC_FILE_INDEX_FAILED` | file | Failed for an unclassified reason | Re-index |
| `AEC_BUILD_FAILED` | file, library | Build ended without a result for the file | Re-index |
| `AEC_BUILD_CANCELLED` | file, library | Build was cancelled | Re-index |
| `AEC_BUILD_ABANDONED` | file, library | Build outcome expired before it was seen (including while the indexing service was unreachable) | Re-index |
| `AEC_BUILD_SERVICE_UNAVAILABLE` | file, library | Indexing service temporarily unavailable | Wait, then re-index |
| `AEC_BUILD_SERVICE_AT_CAPACITY` | file, library | Indexing service is at capacity | Wait, then re-index |
| `AEC_BUILD_ALREADY_IN_PROGRESS` | file, library | A build is already running for the library | Wait, check status, then re-index |
| `AEC_BUILD_SUBMIT_FAILED` | file, library | Build couldn't be started | Re-index |
| `AEC_LIBRARY_NO_FILES_INDEXED` | library | No files could be indexed | Fix the files, re-index |
| `AEC_DELETE_FILE_ID_INVALID` | errors\[\] | Malformed file id | Refresh, retry |
| `AEC_DELETE_FILE_NOT_FOUND` | errors\[\] | File isn't in the library | Refresh the list |
| `AEC_DELETE_FILE_LOOKUP_FAILED` | errors\[\] | Looking the file up failed | Retry |
| `AEC_DELETE_FILE_STORAGE_FAILED` | errors\[\] | Storage delete failed; file kept | Retry |
| `AEC_DELETE_FILE_RECORD_FAILED` | errors\[\] | Storage deleted, record kept | Retry |

#### Typical Workflows

1.  POST create library (all-or-nothing) → get `libraryId`, plus the `retriever` and `retrieverAction` provisioned synchronously at creation
2.  POST file-upload-urls with file names → get, per file, a presigned `uploadUrl`, the `headers` to send with it, and the `filePath` to pass to `/indexing`
3.  PUT each file to its `uploadUrl` with the returned `headers` (client-side, out-of-band)
4.  POST indexing with every file's `filePath` and `fileSize` (the complete file set; it replaces the previous one) → submits an async build and returns `IN_PROGRESS`, re-echoing the same `retriever` and `retrieverAction`
5.  Poll GET status → reconciles the terminal `READY`/`FAILED` outcome on read. The library list and single GET reconcile in-flight builds the same way, so their `status` is also current at the moment of the call. `GET .../files` and PATCH return the stored state without reconciling. On the next status read, a build older than 15 minutes whose build task is gone (the indexing service reports it not found) or whose status can't be fetched at all is marked `FAILED` with `AEC_BUILD_ABANDONED`. A build older than 15 minutes that was registered but never submitted is marked `FAILED` with `AEC_BUILD_SUBMIT_FAILED`, or, if it has no files, discarded so the library reports its previous build.

#### libraryIdOrApiName value

The `{libraryIdOrApiName}` path parameter accepts either:

*   A 15- or 18-char Salesforce ID (key prefix `1JD`, e.g. `1JDxx0000004XXXGAM`)
*   The library's `developerName` / API name (e.g., `Product_Docs`)

Only express libraries are visible here: a Data Library (ADL) library is reported as not found on every endpoint.

No upload-readiness polling required (Express libraries don't provision Data 360 resources).

### Agentforce Testing Center Resources

> _These APIs are a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/customer-agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this pilot or beta service is at the Customer's sole discretion._

Generate and run Agentforce tests, manage test suites and test cases, and retrieve run status, results, and history.

These resources support two kinds of tests:

*   **Conversation-level tests** don't use a metadata definition. Run them with test cases that you send in the request or with test suites that you save through Connect REST.
*   **Turn-level tests** use an AiTestingDefinition metadata type. Their operations have "Turn-Level" in the name and are listed last. Start a Turn-Level Test Run runs an AiTestingDefinition that's deployed to your org, identified by its developer name. Run a Turn-Level Test Definition accepts the same fields in the request body, so it runs a definition inline without deploying it first. For a started run, poll Get a Test Run for the status, and then call Get Turn-Level Test Run Evaluation Results.

### Prompt Templates Resources

Get prompt template data and generate LLM responses using prompt templates.

## Operations

### GET List Libraries

`GET /einstein/data-libraries`

Operation ID: `listLibraries`. Tags: Agentforce Data Libraries Resources.

AI Grounding Library collection endpoint (GET list, POST create)

Returns a list of all AI Grounding Libraries accessible to the current user. Each item includes a `groundingSource` with type-specific details (file refs for SFDRIVE, knowledge config for KNOWLEDGE, retriever for RETRIEVER, site filters for SITEMAP).

Supports optional filtering:

*   `sourceType` — filter by grounding source type (SFDRIVE, KNOWLEDGE, RETRIEVER, SITEMAP)
*   `excludeEmptyLibraries` — when true, excludes libraries that have no grounding source attached (null `groundingSource`). Defaults to false.

Omitting the filters returns all libraries.

#### Parameters

*   `excludeEmptyLibraries` (query, boolean)
    
    When true, excludes libraries with no grounding source attached. Defaults to false.
    
    _Available in: v68.0_
    
      
    Default: `false`.
*   `sourceType` (query, string)
    
    Filter the list by grounding source type. If omitted, all libraries are returned.
    
    _Available in: v66.0_
    

#### Responses

*   **200** _Library List Output Representation_ List of libraries
    
    Media type: `application/json`. Schema: `LibraryListOutput`.
    
*   **403** Insufficient permissions

### POST Create a Library

`POST /einstein/data-libraries`

Operation ID: `createLibrary`. Tags: Agentforce Data Libraries Resources.

AI Grounding Library collection endpoint (GET list, POST create)

Creates an AI Grounding Library. The source type is inferred from `groundingSource` (discriminator `sourceType`, or from populated fields). Supported source types:

*   `SFDRIVE` — File-based library. After creation, use the file upload workflow.
*   `KNOWLEDGE` — Knowledge article library. Specify `knowledgeConfig` with required fields.
*   `RETRIEVER` — Connect to an existing custom retriever by providing `retrieverId`. The retriever must be active; inactive retrievers are rejected with `ADL_RETRIEVER_NOT_ACTIVE`, and retrievers that can't be located are rejected with `ADL_RETRIEVER_NOT_FOUND`.

For SFDRIVE, after creation:

*   Poll `/einstein/data-libraries/{libraryId}/upload-readiness` until `ready=true` (the Unified Data Lake Object must be ACTIVE before upload)
*   POST to `/einstein/data-libraries/{libraryId}/file-upload-urls` with file names to get presigned S3 upload URLs
*   PUT files to the presigned URLs
*   POST to `/einstein/data-libraries/{libraryId}/indexing` with uploaded file paths and sizes.

For KNOWLEDGE, provisioning starts automatically after creation. Poll `/status` to track progress. For RETRIEVER, the library is immediately usable after creation (no upload workflow required).

#### Request body (required)

Media type: `application/json`. Schema: `CreateLibraryInput`.

#### Responses

*   **201** Library created successfully
    
    Media type: `application/json`. Schema: `LibraryOutput`.
    
*   **400**
    
    Invalid input. Error codes include but are not limited to:
    
    *   `ADL_MISSING_REQUIRED_FIELD` — a required field (e.g. `retrieverId`) is missing or blank
    *   `ADL_UNSUPPORTED_SOURCE_TYPE` — the supplied `sourceType` is not supported
    *   `ADL_INVALID_SOURCE_TYPE` — `groundingSource` is missing or its discriminator is invalid
    *   `ADL_RETRIEVER_NOT_ACTIVE` — for `RETRIEVER` source type, the referenced retriever has no active configuration
    *   `ADL_RETRIEVER_NOT_FOUND` — for `RETRIEVER` source type, the referenced retriever could not be located
    *   `ADL_INVALID_DEVELOPER_NAME` / `ADL_INVALID_MASTER_LABEL` — name or label fails validation
*   **403** Insufficient permissions

### GET Get a Library

`GET /einstein/data-libraries/{libraryId}`

Operation ID: `getLibrary`. Tags: Agentforce Data Libraries Resources.

Single AI Grounding Library endpoint (GET detail, PATCH update, DELETE remove)

Returns the type-specific details for one library.

#### Parameters

*   `libraryId` (path, string, required) AI Grounding Library ID (18-char Salesforce ID, key prefix 1JD)  
    Pattern: ^\[a-zA-Z0-9\]{18}$.

#### Responses

*   **200** _Library Output Representation_
    
    A representation of an Agentforce data library.
    
    Here are the properties.
    
    Media type: `application/json`. Schema: `LibraryOutput`.
    
*   **404** Library not found

### DELETE Delete a Library

`DELETE /einstein/data-libraries/{libraryId}`

Operation ID: `deleteLibrary`. Tags: Agentforce Data Libraries Resources.

Single AI Grounding Library endpoint (GET detail, PATCH update, DELETE remove)

Deletes the library and associated entities (cascade): FileRefs, KnowledgeConfig, LibSrcRel, SourceStages, GroundingSource, Retriever, SearchIndex. You can’t delete if the library is in use by an agent (400).

#### Parameters

*   `libraryId` (path, string, required) AI Grounding Library ID (18-char Salesforce ID, key prefix 1JD)  
    Pattern: ^\[a-zA-Z0-9\]{18}$.

#### Responses

*   **204** Library deleted successfully
*   **400** Cannot delete — library is in use by agents
*   **404** Library not found

### PATCH Update a Library

`PATCH /einstein/data-libraries/{libraryId}`

Operation ID: `updateLibrary`. Tags: Agentforce Data Libraries Resources.

Single AI Grounding Library endpoint (GET detail, PATCH update, DELETE remove)

Updates an existing AI Grounding Library with PATCH semantics. All fields are optional; only set fields are updated. Supported operations by source type:

*   `SFDRIVE`: update `masterLabel`, `description` (metadata only, no re-provisioning).
*   `RETRIEVER`: update `masterLabel`, `description`, or `retrieverId` (switch to a different retriever).
*   `KNOWLEDGE`: update `masterLabel`, `description`, or knowledge configuration fields (`contentFields`, `isRestrictToPublicArticle`, `isDataCategoryRuleEnabled`, `dataCategorySelectionIds`, `dataCategorySelectionNames`). `primaryIndexField1` and `primaryIndexField2` are immutable after creation.
*   `SITEMAP`: update `masterLabel`, `description` (metadata only, grounding source changes rejected).

Validation rules:

*   Attempting to change `sourceType` returns 400 with `ADL_MISMATCH_SOURCE_TYPE`.
*   Attempting to update primary index fields on KNOWLEDGE returns 400 with `ADL_PRIMARY_FIELDS_IMMUTABLE`.
*   Concurrent updates are blocked for KNOWLEDGE libraries during provisioning (returns 400 with `ADL_UPDATE_IN_PROGRESS`).

Returns updated library details with the same response shape as GET.

#### Parameters

*   `libraryId` (path, string, required) AI Grounding Library ID (18-char Salesforce ID, key prefix 1JD)  
    Pattern: ^\[a-zA-Z0-9\]{18}$.

#### Request body (required)

Media type: `application/json`. Schema: `UpdateLibraryInput`.

#### Responses

*   **200** _Library Output Representation_
    
    A representation of an Agentforce data library.
    
    Here are the properties.
    
    Media type: `application/json`. Schema: `LibraryOutput`.
    
*   **400** Invalid request
*   **404** Library not found

### POST Generate URLs for Uploading Files

`POST /einstein/data-libraries/{libraryId}/file-upload-urls`

Operation ID: `generateFileUploadUrls`. Tags: Agentforce Data Libraries Resources.

Generate presigned URLs for file uploads to an existing SFDRIVE library

Generates presigned S3 URLs for uploading files to an existing SFDRIVE library.

#### Parameters

*   `libraryId` (path, string, required) AI Grounding Library ID (18-char Salesforce ID, key prefix 1JD)  
    Pattern: ^\[a-zA-Z0-9\]{18}$.

#### Request body (required)

Media type: `application/json`. Schema: `FileUploadUrlsInput`.

#### Responses

*   **200** _File Upload Urls Collection Output Representation_ Presigned URLs generated
    
    Media type: `application/json`. Schema: `FileUploadUrlsCollectionOutput`.
    
*   **400** Invalid request (e.g., not a SFDRIVE library, or UDLO not yet active)
*   **404** Library not found

### GET List Files in a Library

`GET /einstein/data-libraries/{libraryId}/files`

Operation ID: `listFiles`. Tags: Agentforce Data Libraries Resources.

Add files to existing SFDRIVE library

Returns a paginated list of file references for an SFDRIVE library. Includes per-file status for indexing visibility.

#### Parameters

*   `libraryId` (path, string, required) AI Grounding Library ID (18-char Salesforce ID, key prefix 1JD)  
    Pattern: ^\[a-zA-Z0-9\]{18}$.
*   `pageSize` (query, string)
    
    Number of files listed per page. Default `50` .
    
    _Available in: v67.0_
    
*   `offset` (query, integer)
    
    Offset into the result set. Default `0` .
    
    _Available in: v67.0_
    
*   `sortBy` (query, string)
    
    Sort field. Default `status` (errors first).
    
    _Available in: v67.0_
    
*   `sortOrder` (query, string)
    
    Sort direction.
    
    _Available in: v67.0_
    
*   `name` (query, string)
    
    Filter by file name (case-insensitive contains match).
    
    _Available in: v67.0_
    
*   `status` (query, FileStatusFilterEnum)
    
    Filter by file processing status.
    
    _Available in: v67.0_
    

#### Responses

*   **200** _File List Output Representation_ Paginated file list
    
    Media type: `application/json`. Schema: `FileListOutput`.
    
*   **400** Invalid parameters (pageSize, offset, sortBy, sortOrder)
*   **404** Library not found

### POST Add Files to a Library

`POST /einstein/data-libraries/{libraryId}/files`

Operation ID: `addFiles`. Tags: Agentforce Data Libraries Resources.

Add files to existing SFDRIVE library

Adds files to an existing SFDRIVE library and triggers SearchIndex re-hydration (day-2 incremental adds). At least one uploaded file is required. No duplicate file names in the batch are allowed. The total file count must not exceed 1000. SFDRIVE libraries only. Poll `/status` for progress.

#### Parameters

*   `libraryId` (path, string, required) AI Grounding Library ID (18-char Salesforce ID, key prefix 1JD)  
    Pattern: ^\[a-zA-Z0-9\]{18}$.

#### Request body (required)

Media type: `application/json`. Schema: `AddFilesInput`.

#### Responses

*   **200** _Add Files Output Representation_ Files accepted for addition
    
    Media type: `application/json`. Schema: `AddFilesOutput`.
    
*   **400** Invalid request (e.g., no files provided, not a SFDRIVE library)
*   **404** Library not found

### DELETE Delete a File from a Library

`DELETE /einstein/data-libraries/{libraryId}/files/{fileId}`

Operation ID: `deleteFile`. Tags: Agentforce Data Libraries Resources.

Delete a single file from an SFDRIVE library

Deletes a single file from an SFDRIVE library. Performs synchronous deletion of the file from S3 and removes the AiGroundingFileRef record.

**Note**: SFDRIVE libraries only. Attempting to call this endpoint on a non-SFDRIVE library returns 400 with `ADL_UNSUPPORTED_SOURCE_TYPE`.

#### Parameters

*   `libraryId` (path, string, required) AI Grounding Library ID (18-char Salesforce ID, key prefix 1JD)  
    Pattern: ^\[a-zA-Z0-9\]{18}$.
*   `fileId` (path, string, required) is the 18 character AiGroundingFileRef record ID.  
    Pattern: ^\[a-zA-Z0-9\]{18}$.

#### Responses

*   **204** File deleted successfully
*   **404** Library or file not found

### POST Index Library

`POST /einstein/data-libraries/{libraryId}/indexing`

Operation ID: `provisionPipeline`. Tags: Agentforce Data Libraries Resources.

Start async indexing of Data Cloud resources

Starts asynchronous indexing of Data Cloud resources (DLO, DMO, SearchIndex, Retriever). This endpoint auto-routes by grounding source type and supports SFDRIVE and KNOWLEDGE libraries.

**Not supported for RETRIEVER libraries:** Attempting to call this endpoint on a RETRIEVER library returns 400 with `ADL_UNSUPPORTED_SOURCE_TYPE` (retrievers are already provisioned independently and do not require indexing).

For SFDRIVE: `uploadedFiles` must be provided to confirm file uploads. The library must be upload-ready before calling this endpoint — poll `/upload-readiness` first. Calling `/indexing` before readiness returns 400 with "Library is not upload-ready yet."

For KNOWLEDGE: `uploadedFiles` is optional/empty; indexing provisions the Knowledge-backed resources directly.

Poll `/status` to track progress.

#### Parameters

*   `libraryId` (path, string, required) AI Grounding Library ID (18-char Salesforce ID, key prefix 1JD)  
    Pattern: ^\[a-zA-Z0-9\]{18}$.

#### Request body (required)

Media type: `application/json`. Schema: `ProvisionInput`.

#### Responses

*   **200** _Provision Output Representation_ Provisioning started (async operation)
    
    Media type: `application/json`. Schema: `ProvisionOutput`.
    
*   **400** Invalid request (e.g., files not uploaded for SFDRIVE)
*   **404** Library not found

### GET Check Library Status

`GET /einstein/data-libraries/{libraryId}/status`

Operation ID: `getStatus`. Tags: Agentforce Data Libraries Resources.

Get library status

Returns current library status derived from the SearchIndex runtime with per-stage detail. Use for polling after provisioning or re-provisioning. Suggested polling interval: 5–30 seconds.

#### Parameters

*   `libraryId` (path, string, required) AI Grounding Library ID (18-char Salesforce ID, key prefix 1JD)  
    Pattern: ^\[a-zA-Z0-9\]{18}$.
*   `includeArtifacts` (query, boolean) When true, resolves Data 360 asset artifacts (DLO, DMO, SearchIndex, Retriever) with entity IDs and developer names on each stage. Requires additional queries. Default: false (stages returned without artifacts for fast polling).  
    Default: `false`.

#### Responses

*   **200** _Library Status Output Representation_ Library status
    
    Media type: `application/json`. Schema: `LibraryStatusOutput`.
    
*   **404** Library not found

### GET Check Upload Readiness

`GET /einstein/data-libraries/{libraryId}/upload-readiness`

Operation ID: `getUploadReadiness`. Tags: Agentforce Data Libraries Resources.

Check if UDLO is ACTIVE and ready for file uploads

Checks whether the UDLO (Unified Data Lake Object) is ACTIVE and ready for file uploads.

SFDRIVE libraries only. Attempting to call this endpoint on a non-SFDRIVE library returns 400 with `ADL_UNSUPPORTED_SOURCE_TYPE`.

With `waitMaxTime=0` (default), performs one check and returns immediately. With `waitMaxTime > 0`, the server polls internally until `ready=true` or the timeout, avoiding tight client polling loops.

#### Parameters

*   `libraryId` (path, string, required) AI Grounding Library ID (18-char Salesforce ID, key prefix 1JD)  
    Pattern: ^\[a-zA-Z0-9\]{18}$.
*   `waitMaxTime` (query, string)
    
    Max milliseconds to wait for UDLO readiness (server-side polling). Default `0` : single immediate check. Range `1` – `120000` for wait behavior. Values `< 0` or `> 120000` produce 400.
    
    _Available in: v66.0_
    

#### Responses

*   **200** _Upload Readiness Output Representation_ Upload readiness status
    
    Media type: `application/json`. Schema: `UploadReadinessOutput`.
    
*   **400** Invalid waitMaxTime value
*   **404** Library not found

### GET List Express Libraries

`GET /einstein/aec-libraries`

Operation ID: `listAecLibraries`. Tags: Agentforce Data Library Express Resources.

Express library collection endpoint

Returns all express libraries in the org. The summaries don't include `retriever` or `retrieverAction`; use `GET /einstein/aec-libraries/{libraryIdOrApiName}` for those.

Each library's `status` is reconciled on read for in-flight builds (same as `GET .../status`), so a build that has finished shows `READY`/`FAILED` without a separate status call.

_Available in: v68.0 (Beta)_

#### Responses

*   **200** List of Express Libraries
    
    Media type: `application/json`. Schema: `object`.
    
    Collection of Express Libraries
    
    *   `totalSize` (_integer_) Total number of libraries
    *   `libraries` (_array of object_)
        
        Each item: Express library summary
        
        *   `libraryId` (_string_) 18-char Salesforce ID (key prefix 1JD)
        *   `masterLabel` (_string_)
        *   `developerName` (_string_)
        *   `description` (_string_) Library description (omitted when not set)
        *   `type` (_string_) Owning product of the library. Always EXPRESS for Express Libraries.  
            Allowed values: `ENTERPRISE`, `EXPRESS`.
        *   `status` (_string_) Library status: NOT\_INDEXED, IN\_PROGRESS, READY, or FAILED  
            Allowed values: `NOT_INDEXED`, `IN_PROGRESS`, `READY`, `FAILED`.
        *   `createdDate` (_string (date-time)_) When the library was created
    
    _Example_
    
    ```
    {
      "totalSize": 2,
      "libraries": [
        {
          "libraryId": "1JDxx0000004XXXGAM",
          "masterLabel": "Product Docs",
          "developerName": "Product_Docs",
          "description": "Product documentation for agent grounding",
          "type": "EXPRESS",
          "status": "READY",
          "createdDate": "2026-07-15T09:50:00Z"
        },
        {
          "libraryId": "1JDxx0000004AAAGAM",
          "masterLabel": "FAQ Knowledge",
          "developerName": "FAQ_Knowledge",
          "type": "EXPRESS",
          "status": "NOT_INDEXED",
          "createdDate": "2026-07-16T14:20:00Z"
        }
      ]
    }
    ```
    
*   **403** `FUNCTIONALITY_NOT_ENABLED` — the user lacks the GenAI Unified Setup permission, or express library isn't enabled for the org
*   **500** `AEC_LIBRARY_LIST_FAILED` — the libraries couldn't be read, or `AEC_UNEXPECTED_ERROR` — their status couldn't be derived. Retry.

### POST Create an Express Library

`POST /einstein/aec-libraries`

Operation ID: `createAecLibrary`. Tags: Agentforce Data Library Express Resources.

Express library collection endpoint

Creates a new express library backed by an AiGroundingLibrary record. Returns the library ID and metadata.

As part of creation the Retriever (dataSourceType=EXPRESS\_CONTEXT) and its associated GenAiFunctionDefinition (Retriever Action) are provisioned synchronously, so `retriever` and `retrieverAction` are populated on the response — before any files are uploaded or indexed. Creation is all-or-nothing: any failure creating the library, its seed version, the retriever or the retriever action returns 500 `AEC_LIBRARY_CREATE_FAILED`, leaves no library behind, and can be retried. A successful 201 always carries both `retriever` and `retrieverAction`.

After creation, use `/file-upload-urls` to obtain presigned upload URLs. No upload-readiness check is needed — Express libraries are immediately ready for file uploads (no Data 360 provisioning required).

_Available in: v68.0 (Beta)_

#### Request body (required)

Media type: `application/json`. Schema: `CreateAecLibraryInput`.

_Example_

```
{
  "masterLabel": "Product Docs",
  "developerName": "Product_Docs",
  "description": "Product documentation for agent grounding",
  "actionLabel": "Get Product Documentation",
  "actionDescription": "Searches product documentation for relevant information"
}
```

#### Responses

*   **201** Library created successfully
    
    Media type: `application/json`. Schema: `AecLibraryOutput`.
    
    _Example_
    
    ```
    {
      "libraryId": "1JDxx0000004XXXGAM",
      "masterLabel": "Product Docs",
      "developerName": "Product_Docs",
      "description": "Product documentation for agent grounding",
      "type": "EXPRESS",
      "retriever": {
        "apiName": "Product_Docs_Retriever_1Cx_3mCf79b3e7c",
        "label": "Product Docs Retriever",
        "id": "1Cxxx0000004YYYEAM"
      },
      "retrieverAction": {
        "apiName": "Product_Docs_RetrieverAction",
        "label": "Get Product Documentation",
        "id": "172xx0000004EQyAAM",
        "description": "Searches product documentation for relevant information"
      },
      "status": "NOT_INDEXED",
      "createdDate": "2026-07-15T09:50:00Z"
    }
    ```
    
*   **400**
    
    Invalid input (checked in this order):
    
    *   `AEC_REQUEST_BODY_REQUIRED` (`ARGUMENT_OBJECT_PARSE_ERROR`) — the request has no body
    *   `AEC_MASTER_LABEL_REQUIRED` (`ARGUMENT_OBJECT_PARSE_ERROR`) — masterLabel is missing or blank
    *   `AEC_DEVELOPER_NAME_REQUIRED` (`ARGUMENT_OBJECT_PARSE_ERROR`) — developerName is missing or blank
    *   `AEC_DEVELOPER_NAME_INVALID` (`ARGUMENT_OBJECT_PARSE_ERROR`) — developerName must start with a letter and contain only letters, digits and underscores
    *   `AEC_FIELD_TOO_LONG` (`LIMIT_EXCEEDED`) — a field exceeds its maxLength; the message names the field, its length and the limit
*   **403** `FUNCTIONALITY_NOT_ENABLED` — the user lacks the GenAI Unified Setup permission, or Express Library isn't enabled for the org
*   **409** `AEC_LIBRARY_ALREADY_EXISTS` (`DUPLICATE_VALUE`) — a library (Express or Data Library) already uses this developerName
*   **500** `AEC_LIBRARY_CREATE_FAILED` — the library, its seed version, retriever or retriever action couldn't be created; nothing is left behind. Retry. If the clean-up after a late failure itself fails, the library can remain and a retry returns 409 `AEC_LIBRARY_ALREADY_EXISTS`; delete it, then retry.

### GET Get an Express Library

`GET /einstein/aec-libraries/{libraryIdOrApiName}`

Operation ID: `getAecLibrary`. Tags: Agentforce Data Library Express Resources.

Express library single-entity endpoint

Returns a single Express library with its metadata, retriever, and retrieverAction details. `status` is reconciled on read for an in-flight build (same as `GET .../status`). `retriever` and `retrieverAction` are omitted if they can't be resolved at read time.

_Available in: v68.0 (Beta)_

#### Parameters

*   `libraryIdOrApiName` (path, string, required) Identifies the Express library. Accepts either a 15- or 18-char Salesforce ID (key prefix 1JD, e.g. `1JDxx0000004XXXGAM`) or the library's `developerName` / API name (e.g. `Product_Docs`).

#### Responses

*   **200** Library found
    
    Media type: `application/json`. Schema: `AecLibraryOutput`.
    
    _Example_
    
    ```
    {
      "libraryId": "1JDxx0000004XXXGAM",
      "masterLabel": "Product Docs",
      "developerName": "Product_Docs",
      "description": "Product documentation for agent grounding",
      "type": "EXPRESS",
      "retriever": {
        "apiName": "Product_Docs_Retriever_1Cx_3mCf79b3e7c",
        "label": "Product Docs Retriever",
        "id": "1Cxxx0000004YYYEAM"
      },
      "retrieverAction": {
        "apiName": "Product_Docs_RetrieverAction",
        "label": "Get Product Documentation",
        "id": "172xx0000004EQyAAM",
        "description": "Searches product documentation for relevant information"
      },
      "status": "READY",
      "createdDate": "2026-07-15T09:50:00Z"
    }
    ```
    
*   **403** `FUNCTIONALITY_NOT_ENABLED` — the user lacks the GenAI Unified Setup permission, or express library isn't enabled for the org
*   **404** `AEC_LIBRARY_NOT_FOUND` (`NOT_FOUND`) — no Express library matches the id or developerName (a Data Library is also reported as not found)
*   **500** `AEC_UNEXPECTED_ERROR` — the library or its status couldn't be read. Retry.

### DELETE Delete an Express Library

`DELETE /einstein/aec-libraries/{libraryIdOrApiName}`

Operation ID: `deleteAecLibrary`. Tags: Agentforce Data Library Express Resources.

Express library single-entity endpoint

Permanently deletes an express library, its retriever and retriever actions, and its stored files and index. Refused while agents or other features use it. Performs a full cleanup of the library's artifacts:

1.  Checks usage first and deletes nothing if the library is in use: 409 when agents use its retriever action or other features reference its retriever; 500 if usage can't be verified.
2.  Deletes every retriever action wrapping the library's retriever.
3.  Deletes the library's file, version and library records.
4.  Deletes the library's retriever (best-effort).
5.  Purges the library's stored files and index (best-effort).

Allowed in any status, including `IN_PROGRESS`, so it can be used to recover a stuck build. This operation is irreversible. The library's `developerName` becomes available for reuse after deletion.

_Available in: v68.0 (Beta)_

#### Parameters

*   `libraryIdOrApiName` (path, string, required) Identifies the Express library. Accepts either a 15- or 18-char Salesforce ID (key prefix 1JD, e.g. `1JDxx0000004XXXGAM`) or the library's `developerName` / API name (e.g. `Product_Docs`).

#### Responses

*   **204** Library deleted successfully
*   **403** `FUNCTIONALITY_NOT_ENABLED` — the user lacks the GenAI Unified Setup permission, or Data Library Express isn't enabled for the org
*   **404** `AEC_LIBRARY_NOT_FOUND` (`NOT_FOUND`) — no Express library matches the id or developerName (a Data Library is also reported as not found)
*   **409**
    
    `DEPENDENCY_EXISTS` — the library is still in use. Nothing is deleted.
    
    *   `AEC_LIBRARY_IN_USE_BY_AGENTS` — agents use its retriever action (the message names them); remove the library from those agents, then retry
    *   `AEC_LIBRARY_RETRIEVER_IN_USE` — other features reference its retriever; remove those references, then retry
*   **500**
    *   `AEC_LIBRARY_USAGE_CHECK_FAILED` — usage couldn't be verified, so nothing is deleted. Retry
    *   `AEC_LIBRARY_READ_FAILED` — the library's versions or files couldn't be read
    *   `AEC_DELETE_LIBRARY_FAILED` — the delete failed. The retriever actions, then the file and version records, are committed before the library record is deleted, so they may already be gone; retry to finish the delete
    *   `AEC_UNEXPECTED_ERROR` — the library lookup failed

### PATCH Update an Express Library

`PATCH /einstein/aec-libraries/{libraryIdOrApiName}`

Operation ID: `updateAecLibrary`. Tags: Agentforce Data Library Express Resources.

Express library single-entity endpoint

Updates the editable "main" fields of an express library: `masterLabel` (display name) and `description`. Only fields present in the request body are changed; omitted fields are left unchanged, and an empty-string `description` clears it. A `null` `description` is treated as omitted, and an empty body `{}` is valid and changes nothing. The body is validated before the library is looked up, so an invalid body returns `400` even for an unknown library.

`developerName` (the API name / SFDrive path key) and `type` are immutable and cannot be changed. Returns the updated library with the same shape as GET, except that `status` is not reconciled for an in-progress build.

_Available in: v68.0 (Beta)_

#### Parameters

*   `libraryIdOrApiName` (path, string, required) Identifies the Express library. Accepts either a 15- or 18-char Salesforce ID (key prefix 1JD, e.g. `1JDxx0000004XXXGAM`) or the library's `developerName` / API name (e.g. `Product_Docs`).

#### Request body (required)

Media type: `application/json`. Schema: `UpdateAecLibraryInput`.

_Example_

```
{
  "masterLabel": "Product Docs (v2)",
  "description": "Updated product documentation for agent grounding"
}
```

#### Responses

*   **200** Library updated successfully
    
    Media type: `application/json`. Schema: `AecLibraryOutput`.
    
    _Example_
    
    ```
    {
      "libraryId": "1JDxx0000004XXXGAM",
      "masterLabel": "Product Docs (v2)",
      "developerName": "Product_Docs",
      "description": "Updated product documentation for agent grounding",
      "type": "EXPRESS",
      "status": "READY"
    }
    ```
    
*   **400**
    
    Invalid input (checked in this order):
    
    *   `AEC_UPDATE_REQUEST_REQUIRED` (`ARGUMENT_OBJECT_PARSE_ERROR`) — request body is missing
    *   `AEC_MASTER_LABEL_REQUIRED` (`ARGUMENT_OBJECT_PARSE_ERROR`) — masterLabel is present but null, empty or whitespace-only
    *   `AEC_FIELD_TOO_LONG` (`LIMIT_EXCEEDED`) — masterLabel or description exceeds its maxLength; the message names the field, its length and the limit
*   **403** `FUNCTIONALITY_NOT_ENABLED` — the user lacks the GenAI Unified Setup permission, or Data Library Express isn't enabled for the org
*   **404** `AEC_LIBRARY_NOT_FOUND` (`NOT_FOUND`) — no Express library matches the id or developerName (a Data Library is also reported as not found)
*   **500**
    *   `AEC_UPDATE_LIBRARY_FAILED` — the update couldn't be saved
    *   `AEC_UNEXPECTED_ERROR` — the library lookup or its status read failed

### GET Get Express Library Status

`GET /einstein/aec-libraries/{libraryIdOrApiName}/status`

Operation ID: `getAecLibraryStatus`. Tags: Agentforce Data Library Express Resources.

Express library indexing status endpoint

Returns the current indexing status of an express library, including file counts, the latest version's files, and retriever/action details.

**Status values:**

*   `NOT_INDEXED` — library created but `/indexing` never called
*   `IN_PROGRESS` — indexing triggered, awaiting completion
*   `READY` — index built; retriever and action exist. Some files may still have failed; see `filesFailed` and each file's `error`
*   `FAILED` — the last indexing attempt failed (no file indexed, or the build itself failed, was cancelled, or couldn't be started); see `error`

Each call reconciles an in-progress build with the indexing service and persists the outcome. If that service can't be reached, the last stored state is returned with `200` and a later read retries. A build older than 15 minutes whose build task is gone (the indexing service reports it not found), or whose status can't be fetched at all, is marked `FAILED` with `AEC_BUILD_ABANDONED`. A build older than 15 minutes that was registered but never submitted is marked `FAILED` with `AEC_BUILD_SUBMIT_FAILED`; if it has no files it is discarded instead, and the library's previous build (or `NOT_INDEXED`) is reported. A build whose status keeps coming back as still running stays `IN_PROGRESS`; delete or re-index the library to recover.

_Available in: v68.0 (Beta)_

#### Parameters

*   `libraryIdOrApiName` (path, string, required) Identifies the Express library. Accepts either a 15- or 18-char Salesforce ID (key prefix 1JD, e.g. `1JDxx0000004XXXGAM`) or the library's `developerName` / API name (e.g. `Product_Docs`).

#### Responses

*   **200** Library status
    
    Media type: `application/json`. Schema: `AecLibraryStatusOutput`.
    
    _Example: ready_ Library fully indexed and ready
    
    ```
    {
      "libraryId": "1JDxx0000004XXXGAM",
      "masterLabel": "Product Docs",
      "developerName": "Product_Docs",
      "status": "READY",
      "filesTotal": 2,
      "filesIndexed": 2,
      "filesFailed": 0,
      "lastIndexedAt": "2026-07-15T10:00:12Z",
      "retriever": {
        "apiName": "Product_Docs_Retriever_1Cx_3mCf79b3e7c",
        "label": "Product Docs Retriever",
        "id": "1Cxxx0000004YYYEAM"
      },
      "retrieverAction": {
        "apiName": "Product_Docs_RetrieverAction",
        "label": "Get Product Documentation",
        "id": "172xx0000004EQyAAM",
        "description": "Searches product documentation for relevant information"
      },
      "files": [
        {
          "fileId": "3LFxx0000004CG0GAM",
          "fileName": "returns_policy.pdf",
          "filePath": "$agentforce_express_context$/Product_Docs/returns_policy.pdf",
          "fileSize": 245760,
          "status": "INDEXED",
          "createdDate": "2026-07-15T10:00:00Z"
        },
        {
          "fileId": "3LFxx0000004CG0HAM",
          "fileName": "handbook.md",
          "filePath": "$agentforce_express_context$/Product_Docs/handbook.md",
          "fileSize": 102400,
          "status": "INDEXED",
          "createdDate": "2026-07-15T10:00:00Z"
        }
      ]
    }
    ```
    
    _Example: failed_ Indexing failed; the library and each file say why
    
    ```
    {
      "libraryId": "1JDxx0000004XXXGAM",
      "masterLabel": "Product Docs",
      "developerName": "Product_Docs",
      "status": "FAILED",
      "filesTotal": 1,
      "filesIndexed": 0,
      "filesFailed": 1,
      "error": {
        "code": "AEC_LIBRARY_NO_FILES_INDEXED",
        "message": "None of the files in this library could be indexed. Check each file's error, replace the files that need it, then re-index the library."
      },
      "files": [
        {
          "fileId": "3LFxx0000004CG0GAM",
          "fileName": "scan.pdf",
          "filePath": "$agentforce_express_context$/Product_Docs/scan.pdf",
          "fileSize": 245760,
          "status": "INDEX_FAILED",
          "createdDate": "2026-07-15T10:00:00Z",
          "error": {
            "code": "AEC_FILE_NO_EXTRACTABLE_TEXT",
            "message": "This file has no readable text, for example a scanned or image-only PDF. Replace it with a file that contains selectable text."
          }
        }
      ]
    }
    ```
    
    _Example: notIndexed_ Library created but not yet indexed
    
    ```
    {
      "libraryId": "1JDxx0000004XXXGAM",
      "masterLabel": "Product Docs",
      "developerName": "Product_Docs",
      "status": "NOT_INDEXED",
      "filesTotal": 0,
      "filesIndexed": 0,
      "filesFailed": 0,
      "files": []
    }
    ```
    
*   **403** `FUNCTIONALITY_NOT_ENABLED` — the user lacks the GenAI Unified Setup permission, or Data Library Express isn't enabled for the org
*   **404** `AEC_LIBRARY_NOT_FOUND` (`NOT_FOUND`) — no Express library matches the id or developerName (a Data Library is also reported as not found)
*   **500**
    
    *   `AEC_LIBRARY_READ_FAILED` — the library's versions or files couldn't be read
    *   `AEC_UNEXPECTED_ERROR` — unexpected failure
    
    A failure reaching the indexing service is never an error: the last stored state is returned with `200`.
    

### GET Get Express Library Status by Retriever

`GET /einstein/aec-libraries/by-retriever/{retrieverApiName}/status`

Operation ID: `getAecLibraryStatusByRetriever`. Tags: Agentforce Data Library Express Resources.

Express library status-by-retriever endpoint

Resolves the Express library associated with the given retriever and returns its indexing status — the same payload as `/{libraryIdOrApiName}/status`, keyed by retriever. Lets callers detect whether an arbitrary retriever action is associated with an express library (a `404` means it is not) and load its status in a single call.

_Available in: v68.0 (Beta)_

#### Parameters

*   `retrieverApiName` (path, string, required) The retriever's API name or ID.

#### Responses

*   **200** Library status
    
    Media type: `application/json`. Schema: `AecLibraryStatusOutput`.
    
    _Example_
    
    ```
    {
      "libraryId": "1JDxx0000004XXXGAM",
      "masterLabel": "Product Docs",
      "developerName": "Product_Docs",
      "status": "READY",
      "filesTotal": 5,
      "filesIndexed": 5,
      "filesFailed": 0,
      "lastIndexedAt": "2026-07-15T10:00:12Z",
      "retriever": {
        "apiName": "Product_Docs_Retriever_1Cx_3mCf79b3e7c",
        "label": "Product Docs Retriever",
        "id": "1Cxxx0000004YYYEAM"
      },
      "retrieverAction": {
        "apiName": "Product_Docs_RetrieverAction",
        "label": "Get Product Documentation",
        "id": "172xx0000004EQyAAM",
        "description": "Searches product documentation for relevant information"
      },
      "files": []
    }
    ```
    
*   **403** `FUNCTIONALITY_NOT_ENABLED` — the user lacks the GenAI Unified Setup permission, or Data Library Express isn't enabled for the org
*   **404** `AEC_LIBRARY_NOT_FOUND` (`NOT_FOUND`) — the retriever doesn't exist, isn't associated with an express library, or the resolved library is missing or isn't an express library
*   **500**
    
    *   `AEC_LIBRARY_READ_FAILED` — the library's versions or files couldn't be read
    *   `AEC_UNEXPECTED_ERROR` — unexpected failure
    
    A failure reaching the indexing service is never an error here; see `GET .../{libraryIdOrApiName}/status`.
    

### GET List Express Library Files

`GET /einstein/aec-libraries/{libraryIdOrApiName}/files`

Operation ID: `listAecLibraryFiles`. Tags: Agentforce Data Library Express Resources.

Express library file collection endpoint

Returns all files in the library's latest version with their per-file indexing status; each `INDEX_FAILED` file carries an `error`. No pagination needed — Express Libraries have a maximum of 1000 files.

Reads the stored state only and never reconciles an in-flight build; poll `GET .../status` to advance a build. Every rebuild creates new file records, so `fileId` and `createdDate` change after each re-index. A never-indexed library returns `totalSize` 0.

_Available in: v68.0 (Beta)_

#### Parameters

*   `libraryIdOrApiName` (path, string, required) Identifies the Express library. Accepts either a 15- or 18-char Salesforce ID (key prefix 1JD, e.g. `1JDxx0000004XXXGAM`) or the library's `developerName` / API name (e.g. `Product_Docs`).

#### Responses

*   **200** All files in the library
    
    Media type: `application/json`. Schema: `AecFileListOutput`.
    
    _Example_
    
    ```
    {
      "totalSize": 2,
      "files": [
        {
          "fileId": "3LFxx0000004CG0GAM",
          "fileName": "returns_policy.pdf",
          "filePath": "$agentforce_express_context$/Product_Docs/returns_policy.pdf",
          "fileSize": 245760,
          "status": "INDEXED",
          "createdDate": "2026-07-15T09:55:00Z"
        },
        {
          "fileId": "3LFxx0000004CG0HAM",
          "fileName": "scan.pdf",
          "filePath": "$agentforce_express_context$/Product_Docs/scan.pdf",
          "fileSize": 102400,
          "status": "INDEX_FAILED",
          "createdDate": "2026-07-15T09:55:00Z",
          "error": {
            "code": "AEC_FILE_NO_EXTRACTABLE_TEXT",
            "message": "This file has no readable text, for example a scanned or image-only PDF. Replace it with a file that contains selectable text."
          }
        }
      ]
    }
    ```
    
*   **403** `FUNCTIONALITY_NOT_ENABLED` — the user lacks the GenAI Unified Setup permission, or Data Library Express isn't enabled for the org
*   **404** `AEC_LIBRARY_NOT_FOUND` (`NOT_FOUND`) — no Express library matches the id or developerName (a Data Library is also reported as not found)
*   **500**
    *   `AEC_LIBRARY_READ_FAILED` — the library's versions or files couldn't be read
    *   `AEC_UNEXPECTED_ERROR` — unexpected failure

### POST Add Express Library Files

`POST /einstein/aec-libraries/{libraryIdOrApiName}/files`

Operation ID: `addAecLibraryFiles`. Tags: Agentforce Data Library Express Resources.

Express library file collection endpoint

Adds new files to an existing Express library and submits an asynchronous re-index build. Files must already be uploaded to SFDrive via presigned URLs from `/file-upload-urls`.

This endpoint combines file registration and re-index submission in a single call. The new build re-indexes all files (existing carried-forward + new).

**Constraints:**

*   Library must be `READY` or `FAILED` (`IN_PROGRESS` → `409`; `NOT_INDEXED` → `400`, call `/indexing` first)
*   Total files in library must not exceed 1000 after addition
*   Total library size must not exceed 100 MB (104,857,600 bytes of declared `fileSize`)
*   No duplicate file names, within this request or against the latest version's files. A case-insensitive comparison is made on the last segment of `filePath`; the files aren't checked in SFDrive

**Behavior:** Asynchronous — registers a new library version, submits the build, and returns `IN_PROGRESS` immediately (it does not block waiting for re-indexing to finish). Poll `GET .../status` for the terminal `READY`/`FAILED` outcome.

_Available in: v68.0 (Beta)_

#### Parameters

*   `libraryIdOrApiName` (path, string, required) Identifies the Express library. Accepts either a 15- or 18-char Salesforce ID (key prefix 1JD, e.g. `1JDxx0000004XXXGAM`) or the library's `developerName` / API name (e.g. `Product_Docs`).

#### Request body (required)

Media type: `application/json`. Schema: `AecAddFilesInput`.

_Example_

```
{
  "uploadedFiles": [
    {
      "filePath": "$agentforce_express_context$/Product_Docs/new_guide.pdf",
      "fileSize": 180000
    },
    {
      "filePath": "$agentforce_express_context$/Product_Docs/release_notes.md",
      "fileSize": 45000
    }
  ]
}
```

#### Responses

*   **201** Files added and re-index build accepted. The build runs asynchronously; `status` is `IN_PROGRESS`. Poll `GET .../status` for the terminal `READY`/`FAILED` outcome and per-file results.
    
    Media type: `application/json`. Schema: `AecAddFilesOutput`.
    
    _Example_
    
    ```
    {
      "libraryId": "1JDxx0000004XXXGAM",
      "status": "IN_PROGRESS",
      "filesAccepted": 4,
      "retriever": {
        "apiName": "Product_Docs_Retriever_1Cx_3mCf79b3e7c",
        "label": "Product Docs Retriever",
        "id": "1Cxxx0000004YYYEAM"
      },
      "retrieverAction": {
        "apiName": "Product_Docs_RetrieverAction",
        "label": "Get Product Documentation",
        "id": "172xx0000004EQyAAM",
        "description": "Searches product documentation for relevant information"
      },
      "errors": []
    }
    ```
    
*   **400**
    
    Invalid request (a missing body is rejected first; then the library is looked up, then the rest):
    
    *   `AEC_REQUEST_BODY_REQUIRED` (`ARGUMENT_OBJECT_PARSE_ERROR`) — the request has no body
    *   `AEC_UPLOADED_FILES_REQUIRED` (`ARGUMENT_OBJECT_PARSE_ERROR`) — uploadedFiles is missing or empty
    *   `AEC_MAX_FILES_EXCEEDED` (`LIMIT_EXCEEDED`) — more than 1000 files in the request
    *   `AEC_FILE_PATH_REQUIRED` / `AEC_FILE_SIZE_INVALID` (`ARGUMENT_OBJECT_PARSE_ERROR`) — a file entry is null or has no filePath, or has a missing or non-positive fileSize
    *   `AEC_FILE_NAME_TOO_LONG` (`LIMIT_EXCEEDED`) — the file name (last segment of filePath) is longer than 255 characters; the message names the file
    *   `AEC_FILE_TYPE_MISSING_EXTENSION` / `AEC_FILE_TYPE_UNSUPPORTED` (`ARGUMENT_OBJECT_PARSE_ERROR`) — the file name (last segment of filePath) has no extension, or one that isn't supported; the message names it. Checked before the library's state, so nothing is created
    *   `AEC_ADD_FILES_NOT_INDEXED` (`INVALID_REQUEST_STATE`) — the library hasn't been indexed yet; call `/indexing` first
    *   `AEC_FILE_LIMIT_EXCEEDED` (`LIMIT_EXCEEDED`) — total files would exceed 1000
    *   `AEC_LIBRARY_SIZE_EXCEEDED` (`LIMIT_EXCEEDED`) — total library size would exceed 100 MB
*   **403** `FUNCTIONALITY_NOT_ENABLED` — the user lacks the GenAI Unified Setup permission, or Data Library Express isn't enabled for the org
*   **404** `AEC_LIBRARY_NOT_FOUND` (`NOT_FOUND`) — no Express library matches the id or developerName (a Data Library is also reported as not found)
*   **409**
    *   `AEC_INDEXING_IN_PROGRESS` (`ALREADY_IN_PROCESS`) — library is currently being indexed
    *   `AEC_DUPLICATE_FILE_NAME` (`DUPLICATE_VALUE`) — file name already exists in the library or the request; the message names the file
    *   `AEC_BUILD_ALREADY_IN_PROGRESS` (`ALREADY_IN_PROCESS`) — the indexing service reports a build already running for the library. The new version is `FAILED`; wait for the running build, check `GET .../status`, then re-index
*   **500**
    *   `AEC_INDEXING_FAILED` — the build couldn't be registered or submitted (the indexing service returned a non-retryable error). The new version is `FAILED`; re-index with `POST .../indexing`
    *   `AEC_ADD_FILES_FAILED` — unexpected failure while adding the files
    *   `AEC_LIBRARY_READ_FAILED` — the library's versions or files couldn't be read
    *   `AEC_UNEXPECTED_ERROR` — the library lookup failed
*   **503** `SERVICE_UNAVAILABLE` — the indexing service could not accept the build: `AEC_BUILD_SERVICE_AT_CAPACITY` when it is at capacity, otherwise `AEC_INDEXING_UNAVAILABLE`. The new version is `FAILED` and already contains the new files, so don't resend this request (it is rejected with `AEC_DUPLICATE_FILE_NAME`); wait, then re-index with `POST .../indexing` listing every file from `GET .../files`.

### POST Delete Express Library Files

`POST /einstein/aec-libraries/{libraryIdOrApiName}/files/delete`

Operation ID: `deleteAecLibraryFiles`. Tags: Agentforce Data Library Express Resources.

Bulk-delete files from an express library with SFDrive cascade

Removes one or more files from the Express library. `fileIds` are the `fileId` values from `GET .../files`. For each file:

1.  Deletes the file's stored object from SFDrive
2.  Deletes the AiGroundingLibFileDef record
3.  Asks the indexing service to drop the file from the index (best-effort; a failure here isn't reported, and the next rebuild drops it anyway)

No rebuild is started. A fileId may be the 15- or 18-char form of the id; a file named more than once (in either form) is deleted, counted and reported once. Partial success is possible — individual file failures are returned in the `errors` array without failing the entire request. Each `errors[]` entry names the fileId exactly as sent (in `fileName`) and carries an `error` object:

*   `AEC_DELETE_FILE_ID_INVALID` — the fileId isn't a well-formed record id (including an 18-char id whose case-safe suffix doesn't match)
*   `AEC_DELETE_FILE_NOT_FOUND` — the file isn't in the library's latest version
*   `AEC_DELETE_FILE_LOOKUP_FAILED` — looking the file up failed
*   `AEC_DELETE_FILE_STORAGE_FAILED` — the SFDrive delete failed; the file is kept
*   `AEC_DELETE_FILE_RECORD_FAILED` — the SFDrive object was deleted but the record wasn't; retry to remove it

**Constraints:**

*   Library must not be in `IN_PROGRESS` state (409 Conflict)
*   1-1000 fileIds per request (checked before the library is looked up)

_Available in: v68.0 (Beta)_

#### Parameters

*   `libraryIdOrApiName` (path, string, required) Identifies the Express library. Accepts either a 15- or 18-char Salesforce ID (key prefix 1JD, e.g. `1JDxx0000004XXXGAM`) or the library's `developerName` / API name (e.g. `Product_Docs`).

#### Request body (required)

Media type: `application/json`. Schema: `AecDeleteFilesInput`.

_Example_

```
{
  "fileIds": [
    "3LFxx0000004CG0GAM",
    "3LFxx0000004CG0HAM"
  ]
}
```

#### Responses

*   **201** Bulk delete completed (check errors for partial failures)
    
    Media type: `application/json`. Schema: `AecDeleteFilesOutput`.
    
    _Example_
    
    ```
    {
      "filesDeleted": 1,
      "errors": [
        {
          "fileName": "3LFxx0000004CG0HAM",
          "reason": "AEC_DELETE_FILE_NOT_FOUND",
          "error": {
            "code": "AEC_DELETE_FILE_NOT_FOUND",
            "message": "This file isn't in the library. It might already be deleted. Refresh the file list."
          }
        }
      ]
    }
    ```
    
*   **400**
    *   `AEC_REQUEST_BODY_REQUIRED` (`ARGUMENT_OBJECT_PARSE_ERROR`) — the request has no body
    *   `AEC_FILE_IDS_REQUIRED` (`ARGUMENT_OBJECT_PARSE_ERROR`) — fileIds is missing or empty
    *   `AEC_MAX_FILES_EXCEEDED` (`LIMIT_EXCEEDED`) — more than 1000 fileIds
*   **403** `FUNCTIONALITY_NOT_ENABLED` — the user lacks the GenAI Unified Setup permission, or Data Library Express isn't enabled for the org
*   **404** `AEC_LIBRARY_NOT_FOUND` (`NOT_FOUND`) — no Express library matches the id or developerName (a Data Library is also reported as not found)
*   **409** `AEC_INDEXING_IN_PROGRESS` (`ALREADY_IN_PROCESS`) — the library is currently being indexed
*   **500**
    *   `AEC_DELETE_FILE_FAILED` — unexpected failure; retry
    *   `AEC_LIBRARY_READ_FAILED` — the library's versions or files couldn't be read
    *   `AEC_UNEXPECTED_ERROR` — the library lookup failed

### POST Get Express Library File Upload URLs

`POST /einstein/aec-libraries/{libraryIdOrApiName}/file-upload-urls`

Operation ID: `getFileUploadUrls`. Tags: Agentforce Data Library Express Resources.

Generate presigned SFDrive upload URLs for file upload

Returns presigned upload URLs for the specified files. Each URL is scoped to the library's SFDrive prefix: `$agentforce_express_context$/{libraryApiName}/{fileName}`, and the returned `filePath` is the value to pass to `/indexing` or `/files`.

The response includes required headers (including Content-Type) that must be included in the PUT request to S3.

Presigned URLs are short-lived (the expiry is set by SFDrive). Upload files promptly after receiving URLs.

**Limits:** Up to 1000 files per request. Each `fileName` is trimmed, must not contain `/`, `\` or `..`, and must have a supported extension (see `## Limits` in the API description).

_Available in: v68.0 (Beta)_

#### Parameters

*   `libraryIdOrApiName` (path, string, required) Identifies the Express library. Accepts either a 15- or 18-char Salesforce ID (key prefix 1JD, e.g. `1JDxx0000004XXXGAM`) or the library's `developerName` / API name (e.g. `Product_Docs`).

#### Request body (required)

Media type: `application/json`. Schema: `AecFileUploadUrlsInput`.

_Example_

```
{
  "files": [
    {
      "fileName": "returns_policy.pdf"
    },
    {
      "fileName": "handbook.md"
    }
  ]
}
```

#### Responses

*   **201** Presigned upload URLs generated
    
    Media type: `application/json`. Schema: `AecFileUploadUrlsOutput`.
    
    _Example_
    
    ```
    {
      "libraryId": "1JDxx0000004XXXGAM",
      "uploadUrls": [
        {
          "fileName": "returns_policy.pdf",
          "filePath": "$agentforce_express_context$/Product_Docs/returns_policy.pdf",
          "uploadUrl": "https://...s3.us-west-2.amazonaws.com/sfdrive/.../aexc-agentforce_express_context/Product_Docs/returns_policy.pdf?X-Amz-...",
          "headers": {
            "Content-Type": "application/pdf"
          }
        },
        {
          "fileName": "handbook.md",
          "filePath": "$agentforce_express_context$/Product_Docs/handbook.md",
          "uploadUrl": "https://...s3.us-west-2.amazonaws.com/sfdrive/.../aexc-agentforce_express_context/Product_Docs/handbook.md?X-Amz-...",
          "headers": {
            "Content-Type": "text/markdown"
          }
        }
      ]
    }
    ```
    
*   **400**
    
    Invalid request (a missing body is rejected first; then the library is looked up, then the rest):
    
    *   `AEC_REQUEST_BODY_REQUIRED` (`ARGUMENT_OBJECT_PARSE_ERROR`) — the request has no body
    *   `AEC_FILES_LIST_REQUIRED` (`ARGUMENT_OBJECT_PARSE_ERROR`) — files is missing or empty
    *   `AEC_MAX_FILES_EXCEEDED` (`LIMIT_EXCEEDED`) — more than 1000 files requested
    *   `AEC_FILE_NAME_REQUIRED` (`ARGUMENT_OBJECT_PARSE_ERROR`) — a file entry is null or has no fileName
    *   `AEC_FILE_NAME_TOO_LONG` (`LIMIT_EXCEEDED`) — fileName is longer than 255 characters after trimming; the message names the file
    *   `AEC_FILE_NAME_INVALID_PATH` (`ARGUMENT_OBJECT_PARSE_ERROR`) — fileName contains `/`, `\` or `..`
    *   `AEC_FILE_TYPE_MISSING_EXTENSION` / `AEC_FILE_TYPE_UNSUPPORTED` (`ARGUMENT_OBJECT_PARSE_ERROR`) — the file has no extension, or one that isn't supported; the message names it
*   **403** `FUNCTIONALITY_NOT_ENABLED` — the user lacks the GenAI Unified Setup permission, or Data Library Express isn't enabled for the org
*   **404** `AEC_LIBRARY_NOT_FOUND` (`NOT_FOUND`) — no Express library matches the id or developerName (a Data Library is also reported as not found)
*   **500**
    *   `AEC_UPLOAD_URL_FAILED` — presigned upload URLs couldn't be generated (for example, Data 360 isn't provisioned for the org)
    *   `AEC_UNEXPECTED_ERROR` — the library lookup failed

### POST Index an Express Library

`POST /einstein/aec-libraries/{libraryIdOrApiName}/indexing`

Operation ID: `triggerIndexing`. Tags: Agentforce Data Library Express Resources.

Register uploaded files and submit an asynchronous indexing build

Registers uploaded files and starts an express library indexing build. This endpoint is **asynchronous** — it registers a new library version, submits the build, and returns `IN_PROGRESS` immediately (it does not block waiting for indexing to finish). Callers observe completion by polling `GET .../status`, which reconciles the build's final outcome (`READY` or `FAILED`) on read.

The response echoes structured `retriever` and `retrieverAction` details for the retriever (dataSourceType=EXPRESS\_CONTEXT) and its associated GenAiFunctionDefinition (Retriever Action) backing this library.

Per-file extraction outcomes are surfaced by the `GET .../status` and `GET .../files` endpoints once the build completes, not inline here (the response's `errors` is always empty).

The request is the library's **complete** file list: files missing from it are dropped from the index (their SFDrive objects are kept). Repeated file names collapse to one entry; the last one wins.

**Re-drive while indexing:** if the latest build is still in progress, the request is ignored and the in-flight build is returned (`201`, `IN_PROGRESS`, with that build's file count); this happens before the file-count and size limits below are checked. A build that was registered but never submitted is marked `FAILED` immediately (no 15-minute wait), or discarded if it has no files, and a new build starts.

If registering the new build fails (a `500`), it is discarded: the library keeps reporting its previous build and the request can be retried.

**Flow:**

1.  Validates the request (1-1000 entries, each with a `filePath` and a positive `fileSize`; at most 100 MB in total). Files aren't checked in SFDrive: a missing file fails during the build with `AEC_FILE_NOT_FOUND_IN_SOURCE`
2.  Creates a new `AiGroundingLibVer` (BUILDING) + its `AiGroundingLibFileDef` records, and commits them (durable before the outbound submit)
3.  Submits the build to the indexing service and stamps the file-defs EXTRACTING
4.  Reads the retriever and retriever action provisioned at library creation (nothing is created here)
5.  Returns `IN_PROGRESS` (poll `GET .../status` for the terminal outcome)

_Available in: v68.0 (Beta)_

#### Parameters

*   `libraryIdOrApiName` (path, string, required) Identifies the Express library. Accepts either a 15- or 18-char Salesforce ID (key prefix 1JD, e.g. `1JDxx0000004XXXGAM`) or the library's `developerName` / API name (e.g. `Product_Docs`).

#### Request body (required)

Media type: `application/json`. Schema: `AecIndexingInput`.

_Example_

```
{
  "uploadedFiles": [
    {
      "filePath": "$agentforce_express_context$/Product_Docs/returns_policy.pdf",
      "fileSize": 245760
    },
    {
      "filePath": "$agentforce_express_context$/Product_Docs/handbook.md",
      "fileSize": 102400
    }
  ]
}
```

#### Responses

*   **201** Indexing build accepted. The build runs asynchronously; `status` is `IN_PROGRESS`. Poll `GET .../status` for the terminal `READY`/`FAILED` outcome and per-file results.
    
    Media type: `application/json`. Schema: `AecIndexingOutput`.
    
    _Example: accepted_ Build accepted; indexing in progress
    
    ```
    {
      "libraryId": "1JDxx0000004XXXGAM",
      "status": "IN_PROGRESS",
      "filesAccepted": 2,
      "retriever": {
        "apiName": "Product_Docs_Retriever_1Cx_3mCf79b3e7c",
        "label": "Product Docs Retriever",
        "id": "1Cxxx0000004YYYEAM"
      },
      "retrieverAction": {
        "apiName": "Product_Docs_RetrieverAction",
        "label": "Get Product Documentation",
        "id": "172xx0000004EQyAAM",
        "description": "Searches product documentation for relevant information"
      },
      "errors": []
    }
    ```
    
*   **400**
    
    Invalid request (a missing body is rejected first; then the library is looked up, then the rest):
    
    *   `AEC_REQUEST_BODY_REQUIRED` (`ARGUMENT_OBJECT_PARSE_ERROR`) — the request has no body
    *   `AEC_UPLOADED_FILES_REQUIRED` (`ARGUMENT_OBJECT_PARSE_ERROR`) — uploadedFiles is missing or empty
    *   `AEC_MAX_FILES_EXCEEDED` (`LIMIT_EXCEEDED`) — more than 1000 files in the request
    *   `AEC_FILE_PATH_REQUIRED` / `AEC_FILE_SIZE_INVALID` (`ARGUMENT_OBJECT_PARSE_ERROR`) — a file entry is null or has no filePath, or has a missing or non-positive fileSize
    *   `AEC_FILE_NAME_TOO_LONG` (`LIMIT_EXCEEDED`) — the file name (last segment of filePath) is longer than 255 characters; the message names the file
    *   `AEC_FILE_TYPE_MISSING_EXTENSION` / `AEC_FILE_TYPE_UNSUPPORTED` (`ARGUMENT_OBJECT_PARSE_ERROR`) — the file name (last segment of filePath) has no extension, or one that isn't supported; the message names it. Checked before anything is created
    *   `AEC_FILE_LIMIT_EXCEEDED` (`LIMIT_EXCEEDED`) — total files would exceed 1000
    *   `AEC_LIBRARY_SIZE_EXCEEDED` (`LIMIT_EXCEEDED`) — total library size would exceed 100 MB
*   **403** `FUNCTIONALITY_NOT_ENABLED` — the user lacks the GenAI Unified Setup permission, or Data Library Express isn't enabled for the org
*   **404** `AEC_LIBRARY_NOT_FOUND` (`NOT_FOUND`) — no express library matches the id or developerName (a Data Library is also reported as not found)
*   **409** `AEC_BUILD_ALREADY_IN_PROGRESS` (`ALREADY_IN_PROCESS`) — the indexing service reports a build already running for the library. The new version is `FAILED`; wait for the running build, check `GET .../status`, then re-index
*   **500**
    *   `AEC_INDEXING_FAILED` — the build couldn't be registered or submitted (the indexing service returned a non-retryable error). The new version is `FAILED`, and the request can be retried. When the failure came after the indexing service accepted the build, that build may still run, but its result isn't applied to the failed version.
    *   `AEC_LIBRARY_READ_FAILED` — the library's versions or files couldn't be read
    *   `AEC_UNEXPECTED_ERROR` — the library lookup failed
*   **503** `SERVICE_UNAVAILABLE` — the indexing service could not accept the build: `AEC_BUILD_SERVICE_AT_CAPACITY` when it is at capacity, otherwise `AEC_INDEXING_UNAVAILABLE`. The new version is `FAILED`. Wait, then retry the request.

### GET Get Prompt Template Info

`GET /einstein/prompt-templates/{promptTemplateDevName}/prompt-template-info`

Operation ID: `getPromptTemplateInfo`. Tags: Prompt Templates Resources.

Describe a Prompt Template for execution: metadata, template type, system policies and structured output.

Describe a Prompt Template for execution by Id or DeveloperName and optional Version Id

_Available in: v68.0_

#### Parameters

*   `promptTemplateDevName` (path, string, required)
    
    Developer name of the prompt template.
    
    _Available in: v68.0_
    
*   `versionId` (query, string (Id)) _Available in: v68.0_  
    Pattern: ^(3vN)\\w\*.

#### Responses

*   **200** EinsteinPromptTemplateInfoRepresentation
    
    Media type: `application/json`. Schema: `EinsteinPromptTemplateInfo`.
    

### GET Get Prompt Templates

`GET /einstein/prompt-templates`

Operation ID: `getPromptTemplates`. Tags: Prompt Templates Resources.

Returns a list of prompt templates available based on the fields such as type and related object, filter, limit, pageLimit

Get a list of prompt templates based on specified filters.

_Available in: v62.0_

#### Parameters

*   `fields` (query, array of string)
    
    Comma-separated list of prompt template record fields to return, such as `createdDate` . If unspecified, all fields are returned.
    
    _Available in: v62.0_
    
*   `isActive` (query, boolean)
    
    Specifies whether to return active prompt templates only. The default is `false` .
    
    _Available in: v62.0_
    
*   `offset` (query, integer)
    
    Used for pagination. Number of rows to skip between returned prompt template records. The default value is `0` .
    
    _Available in: v62.0_
    
*   `pageLimit` (query, integer)
    
    Used for pagination. Maximum number of prompt template records returned per page. The default value is `50` .
    
    _Available in: v62.0_
    
*   `query` (query, string)
    
    User-entered search string. If unspecified, all prompt template records are returned.
    
    _Available in: v62.0_
    
*   `relatedEntity` (query, string)
    
    Related entity to filter records by, such as `Contact` . If unspecified, all records with all related entities are returned.
    
    _Available in: v62.0_
    
*   `sortBy` (query, string)
    
    Field to sort order the returned prompt template records by, such as `createdDate` . If unspecified, records are returned in the order they’re retrieved.
    
    _Available in: v62.0_
    
*   `type` (query, string)
    
    Prompt template type to filter records by, such as `einstein_gpt__salesEmail` . If unspecified, records of all types are returned.
    
    _Available in: v62.0_
    

#### Responses

*   **200** _Einstein Prompt Record Collection_ List of prompt template records.
    
    Media type: `application/json`. Schema: `EinsteinPromptRecordCollectionOutput`.
    

### POST Create Prompt Templates

`POST /einstein/prompt-templates`

Operation ID: `postEinsteinPromptTemplateCollection`. Tags: Prompt Templates Resources.

Returns a list of prompt templates available based on the fields such as type and related object, filter, limit, pageLimit

Create prompt templates based on the input data.

_Available in: v62.0_

#### Request body (required)

Input representation for creating a prompt template.

_Available in: v65.0_

Media type: `application/json`. Schema: `object`.

*   `templateInput` (_object_, required)
    
    EinsteinPromptRecordInput
    
    Representation of the payload of the template to be created.
    
    Includes all fields of `EinsteinPromptRecordInput`.
    

#### Responses

*   **200** _Einstein Prompt Template Representation_ Comprehensive representation for prompt template operations including creation, updates, and activation
    
    Media type: `application/json`. Schema: `EinsteinPromptTemplate`.
    

### POST Einstein Prompt Template Generations

`POST /einstein/prompt-templates/{promptTemplateDevName}/generations`

Operation ID: `postEinsteinPromptTemplateGenerations`. Tags: Prompt Templates Resources.

Generates a response based on the provided prompt template and parameters

Generates a response based on the specified prompt template and input parameters.

_Available in: v60.0_

#### Parameters

*   `promptTemplateDevName` (path, string, required) Developer name of the prompt template.
*   `versionId` (query, string)

#### Request body

Prompt template input parameters and LLM provider to use for generation.

Media type: `application/json`. Schema: `EinsteinPromptTemplateGenerationsInput`.

_Example: example\_1_ Payload 1

```
{
  "isPreview": false,
  "inputParams": {
    "valueMap": {
      "Input:String1": {
        "value": "Value of String1"
      },
      "Input:String2": {
        "value": "Value of String2"
      },
      "Input:Account": {
        "value": {
          "id": "001SB000004nerfYAA"
        }
      }
    }
  },
  "additionalConfig": {
    "applicationName": "PromptTemplateGenerationsInvocable"
  }
}
```

#### Responses

*   **200** _Einstein Prompt Template Generations_ Generated response from the specified LLM provider and resolved prompt template text.
    
    Media type: `application/json`. Schema: `EinsteinPromptTemplateGenerations`.
    

### GET Prompt Template Versions

`GET /einstein/prompt-templates/{promptTemplateDevName}/versions`

Operation ID: `getEinsteinPromptTemplateVersion`. Tags: Prompt Templates Resources.

Create a prompt template version

Get a prompt template version.

_Available in: v65.0_

#### Alternate paths

*   `/einstein/prompt-templates/{promptTemplateDevName}/versions/{versionId}` - By Prompt Template Dev Name and Version ID

#### Parameters

*   `promptTemplateDevName` (path, string, required) Developer name of the prompt template.
*   `includingContent` (query, boolean)
    
    If `true` , returns the version content.
    
    _Available in: v65.0_
    
*   `includingVersionDetail` (query, boolean)
    
    If `true` , returns version children details, such as input and data provider.
    
    _Available in: v65.0_
    

#### Responses

*   **200** _Einstein Prompt Template Representation_ Comprehensive representation for prompt template operations including creation, updates, and activation
    
    Media type: `application/json`. Schema: `EinsteinPromptRecord`.
    

### PUT Prompt Template Versions

`PUT /einstein/prompt-templates/{promptTemplateDevName}/versions`

Operation ID: `putEinsteinPromptTemplateVersion`. Tags: Prompt Templates Resources.

Create a prompt template version

Create (POST) and update (PUT) a prompt template version.

_Available in: v65.0_

#### Alternate paths

*   `/einstein/prompt-templates/{promptTemplateDevName}/versions/{versionId}` - By Prompt Template Dev Name and Version ID

#### Parameters

*   `promptTemplateDevName` (path, string, required) Developer name of the prompt template.

#### Request body (required)

Input representation for creating a prompt template.

_Available in: v65.0_

Media type: `application/json`. Schema: `object`.

*   `templateInput` (_object_, required)
    
    EinsteinPromptRecordInput
    
    Representation of the payload of the template to be created.
    
    Includes all fields of `EinsteinPromptRecordInput`.
    

#### Responses

*   **200** _Einstein Prompt Template Representation_ Comprehensive representation for prompt template operations including creation, updates, and activation
    
    Media type: `application/json`. Schema: `EinsteinPromptTemplate`.
    

### POST Prompt Template Versions

`POST /einstein/prompt-templates/{promptTemplateDevName}/versions`

Operation ID: `postEinsteinPromptTemplateVersion`. Tags: Prompt Templates Resources.

Create a prompt template version

Create (POST).

_Available in: v65.0_

#### Alternate paths

*   `/einstein/prompt-templates/{promptTemplateDevName}/versions/{versionId}` - By Prompt Template Dev Name and Version ID

#### Parameters

*   `promptTemplateDevName` (path, string, required) Developer name of the prompt template.

#### Request body (required)

Input representation for creating a prompt template.

_Available in: v65.0_

Media type: `application/json`. Schema: `object`.

*   `templateInput` (_object_, required)
    
    EinsteinPromptRecordInput
    
    Representation of the payload of the template to be created.
    
    Includes all fields of `EinsteinPromptRecordInput`.
    

#### Responses

*   **200** _Einstein Prompt Template Representation_ Comprehensive representation for prompt template operations including creation, updates, and activation
    
    Media type: `application/json`. Schema: `EinsteinPromptTemplate`.
    

### GET Prompt Template Versions (By Prompt Template Dev Name and Version ID)

`GET /einstein/prompt-templates/{promptTemplateDevName}/versions/{versionId}`

Operation ID: `getEinsteinPromptTemplateVersionByPromptTemplateDevNameAndVersionId`. Tags: Prompt Templates Resources.

Create a prompt template version

_Available in: v65.0_

Alternate path for `Prompt Template Versions`. Variant: By Prompt Template Dev Name and Version ID. Canonical documentation path: `/einstein/prompt-templates/{promptTemplateDevName}/versions`.

#### Parameters

*   `promptTemplateDevName` (path, string, required) Developer name of the prompt template.
*   `versionId` (path, string, required) ID of the version.
*   `includingContent` (query, boolean)
    
    If `true` , returns the version content.
    
    _Available in: v65.0_
    
*   `includingVersionDetail` (query, boolean)
    
    If `true` , returns version children details, such as input and data provider.
    
    _Available in: v65.0_
    

#### Responses

*   **200** _Einstein Prompt Template Representation_ Comprehensive representation for prompt template operations including creation, updates, and activation
    
    Media type: `application/json`. Schema: `EinsteinPromptRecord`.
    

### PUT Prompt Template Versions (By Prompt Template Dev Name and Version ID)

`PUT /einstein/prompt-templates/{promptTemplateDevName}/versions/{versionId}`

Operation ID: `putEinsteinPromptTemplateVersionByPromptTemplateDevNameAndVersionId`. Tags: Prompt Templates Resources.

Create a prompt template version

_Available in: v65.0_

Alternate path for `Prompt Template Versions`. Variant: By Prompt Template Dev Name and Version ID. Canonical documentation path: `/einstein/prompt-templates/{promptTemplateDevName}/versions`.

#### Parameters

*   `promptTemplateDevName` (path, string, required) Developer name of the prompt template.
*   `versionId` (path, string, required) ID of the version.

#### Request body

Media type: `application/json`. Schema: `object`.

*   `templateInput` (_object_, required)
    
    EinsteinPromptRecordInput
    
    Representation of the payload of the template to be created.
    
    Includes all fields of `EinsteinPromptRecordInput`.
    

#### Responses

*   **200** _Einstein Prompt Template Representation_ Comprehensive representation for prompt template operations including creation, updates, and activation
    
    Media type: `application/json`. Schema: `EinsteinPromptTemplate`.
    

### POST Prompt Template Versions (By Prompt Template Dev Name and Version ID)

`POST /einstein/prompt-templates/{promptTemplateDevName}/versions/{versionId}`

Operation ID: `postEinsteinPromptTemplateVersionByPromptTemplateDevNameAndVersionId`. Tags: Prompt Templates Resources.

Create a prompt template version

_Available in: v65.0_

Alternate path for `Prompt Template Versions`. Variant: By Prompt Template Dev Name and Version ID. Canonical documentation path: `/einstein/prompt-templates/{promptTemplateDevName}/versions`.

#### Parameters

*   `promptTemplateDevName` (path, string, required) Developer name of the prompt template.
*   `versionId` (path, string, required) ID of the version.

#### Request body

Media type: `application/json`. Schema: `object`.

*   `templateInput` (_object_, required)
    
    EinsteinPromptRecordInput
    
    Representation of the payload of the template to be created.
    
    Includes all fields of `EinsteinPromptRecordInput`.
    

#### Responses

*   **200** _Einstein Prompt Template Representation_ Comprehensive representation for prompt template operations including creation, updates, and activation
    
    Media type: `application/json`. Schema: `EinsteinPromptTemplate`.
    

### POST Run a Conversational Test

`POST /einstein/ai-testing/conversational-test/run`

Operation ID: `runConversationalTest`. Tags: Agentforce Testing Center Resources.

Resource for running conversational tests without job tracking.

Run a single conversational test against an agent version. Returns the workbook, worksheet, and row IDs for the test and its current status. Use the worksheet ID and row ID with Get Test Status to poll for completion and Get Test Results to retrieve the results.

_Available in: v68.0 (Beta)_

#### Request body

Media type: `application/json`. Schema: `ConversationalTestInputAiTesting`.

#### Responses

*   **200** Success.
    
    Media type: `application/json`. Schema: `ConversationalTestOutput`.
    

### POST Create and Run a Conversation Test Suite

`POST /einstein/ai-testing/conversation-test-suites/create-and-run`

Operation ID: `postCreateAndRunConversationTestSuite`. Tags: Agentforce Testing Center Resources.

Resource for creating a persisted conversation test suite from the supplied test cases and optionally starting an asynchronous run against the specified agent version.

Create a conversation test suite and, when forceRun is true, start an asynchronous run. Returns the test suite ID and (when run) the run job ID.

_Available in: v68.0 (Beta)_

#### Request body

Media type: `application/json`. Schema: `CreateAndRunConversationTestSuiteInput`.

#### Responses

*   **200** Success.
    
    Media type: `application/json`. Schema: `CreateAndRunConversationTestSuiteOutput`.
    

### POST Run a conversational test without saving it

`POST /einstein/ai-testing/conversation-tests/ephemeral-run`

Operation ID: `runEphemeralConversationTest`. Tags: Agentforce Testing Center Resources.

Resource for running ephemeral conversational tests synchronously without persisting results.

Run ephemeral conversational test(s) and return inline results without persisting anything.

Use the ephemeral endpoint to run test cases that aren’t saved as a test suite in your org. It’s built for coding agents and developers who want to try test cases and refine them before saving a suite. When the test cases work the way you want, send the same test-case objects to [Create and Run a Conversation Test Suite](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-agentforce#tag/Agentforce-Testing-Center-Resources/operation/postCreateAndRunConversationTestSuite). Set `forceRun` to `false` to save the suite without starting a run.

_Available in: v68.0 (Beta)_

#### Request body

Media type: `application/json`. Schema: `EphemeralConversationTestInput`.

#### Responses

*   **200** Success.
    
    Media type: `application/json`. Schema: `RunEvaluationResultsOutput`.
    

### GET List Agent Test Suites

`GET /einstein/ai-testing/agents/{agentId}/test-suites`

Operation ID: `listTestSuites`. Tags: Agentforce Testing Center Resources.

Resource for listing the persisted test suites associated with an Agentforce agent.

List the persisted test suites for an Agentforce agent, optionally filtered by test type.

_Available in: v68.0 (Beta)_

#### Parameters

*   `agentId` (path, string, required) ID of the Agentforce agent.
*   `testType` (query, AiTestScopeEnum)

#### Responses

*   **200** Success. Returns the persisted test suites for the agent.
    
    Media type: `application/json`. Schema: `TestSuiteListOutput`.
    

### GET Get Conversation Test Cases

`GET /einstein/ai-testing/conversation-test-suites/{testSuiteId}/test-cases`

Operation ID: `getConversationTestCases`. Tags: Agentforce Testing Center Resources.

Resource for retrieving and mutating the conversation test cases in a test suite.

Get the conversation test cases in a test suite.

_Available in: v68.0 (Beta)_

#### Parameters

*   `testSuiteId` (path, string, required) ID of the test suite.

#### Responses

*   **200** Success. Returns the conversation test cases in the test suite.
    
    Media type: `application/json`. Schema: `GetConversationTestCasesOutput`.
    

### PATCH Update Conversation Test Cases

`PATCH /einstein/ai-testing/conversation-test-suites/{testSuiteId}/test-cases`

Operation ID: `patchGetConversationTestCases`. Tags: Agentforce Testing Center Resources.

Resource for retrieving and mutating the conversation test cases in a test suite.

Apply ADD/UPDATE/DELETE changes to the test cases in a conversation test suite.

_Available in: v68.0 (Beta)_

#### Parameters

*   `testSuiteId` (path, string, required) ID of the test suite.

#### Request body

Media type: `application/json`. Schema: `PatchConversationTestCasesInput`.

#### Responses

*   **200** Success. Returns the result of each change.
    
    Media type: `application/json`. Schema: `PatchConversationTestCasesOutput`.
    

### GET Get Test Results

`GET /einstein/ai-testing/test-results/{worksheetId}/rows/{rowId}`

Operation ID: `getTestResults`. Tags: Agentforce Testing Center Resources.

Resource for retrieving complete agent test execution results.

Get complete results of an agent test execution including all content. Use the worksheet ID and row ID returned when you run a conversational test.

_Available in: v68.0 (Beta)_

#### Parameters

*   `rowId` (path, string, required) ID of the test result row.
*   `worksheetId` (path, string, required) ID of the test result worksheet.

#### Responses

*   **200** Success. Returns the complete results of the test execution.
    
    Media type: `application/json`. Schema: `GetTestResultsOutput`.
    

### DELETE Delete a Test Suite

`DELETE /einstein/ai-testing/test-suites/{testSuiteId}`

Operation ID: `deleteTestSuite`. Tags: Agentforce Testing Center Resources.

Resource for permanently deleting a persisted test suite.

Permanently delete the persisted test suite.

_Available in: v68.0 (Beta)_

#### Parameters

*   `testSuiteId` (path, string, required) ID of the test suite.

#### Responses

*   **200** Success. The test suite is permanently deleted.
    
    Media type: `application/json`. Schema: `DeleteTestSuiteOutput`.
    

### POST Generate and Run a Conversation Test Suite

`POST /einstein/ai-testing/conversation-test-suites/generate-and-run`

Operation ID: `postGenerateAndRunConversationTestSuite`. Tags: Agentforce Testing Center Resources.

Resource for generating and running a conversation test suite.

Generate conversation test cases for an agent version, create a conversation test suite from them, and, when forceRun is true, start an asynchronous run. Use numberOfTestCases, subagents, and customInstructions to guide generation. Returns the test suite ID and, when the suite is run, the run ID.

_Available in: v68.0 (Beta)_

#### Request body

Media type: `application/json`. Schema: `GenerateConversationTestSuiteInput`.

#### Responses

*   **200** Success.
    
    Media type: `application/json`. Schema: `GenerateTestSuiteOutput`.
    

### GET Get Test Run History

`GET /einstein/ai-testing/run-history`

Operation ID: `getGetRunHistory`. Tags: Agentforce Testing Center Resources.

Resource for retrieving recent test run history for an Agentforce agent.

Get the most recent conversation-level test runs for an agent, including run metadata and a result summary. agentVersionId is optional (omit to include all versions); testSuiteId optionally filters to one suite. Limited to a maximum of 20 runs.

_Available in: v68.0 (Beta)_

#### Parameters

*   `agentId` (query, string)
*   `agentVersionId` (query, string)
*   `limit` (query, integer)
*   `testSuiteId` (query, string)
*   `testType` (query, AiTestScopeEnum)

#### Responses

*   **200** Success. Returns recent test runs for the agent version.
    
    Media type: `application/json`. Schema: `RunHistoryOutput`.
    

### GET Get Test Status

`GET /einstein/ai-testing/test-status/{worksheetId}/rows/{rowId}`

Operation ID: `getTestStatus`. Tags: Agentforce Testing Center Resources.

Resource for polling agent test execution status.

Get the status of an agent test execution for polling. Use the worksheet ID and row ID returned when you run a conversational test. When the status shows the test is complete, call Get Test Results for the full results.

_Available in: v68.0 (Beta)_

#### Parameters

*   `rowId` (path, string, required) ID of the test result row.
*   `worksheetId` (path, string, required) ID of the test result worksheet.

#### Responses

*   **200** Success. Returns the status of the test execution.
    
    Media type: `application/json`. Schema: `GetTestStatusOutput`.
    

### POST Run a Test Suite

`POST /einstein/ai-testing/test-suites/run`

Operation ID: `runTestSuite`. Tags: Agentforce Testing Center Resources.

Resource for running an existing agent test suite.

Run an existing agent test suite and create a persisted test run.

_Available in: v68.0 (Beta)_

#### Request body

Media type: `application/json`. Schema: `RunTestSuiteInput`.

#### Responses

*   **200** Success. Returns the run ID that you can use to track the test run.
    
    Media type: `application/json`. Schema: `RunTestSuiteOutput`.
    

### POST Start a Turn-Level Test Run

`POST /einstein/ai-testing/runs`

Operation ID: `startAITestSuiteRun`. Tags: Agentforce Testing Center Resources.

Resource for starting AI test run.

Start an asynchronous turn-level test run of an AiTestingDefinition that's deployed to your org. Identify the definition by its developer name in testDefinitionName. Returns a run ID that you can use to poll for status and get results.

_Available in: v68.0 (Beta)_

#### Request body

Media type: `application/json`. Schema: `StartAITestRunInput`.

#### Responses

*   **200** Success. Returns the run ID that you can use to track the test run.
    
    Media type: `application/json`. Schema: `StartAITestRunOutput`.
    

### POST Run a Turn-Level Test Definition

`POST /einstein/ai-testing/turn-test/run`

Operation ID: `runAITestSuiteInline`. Tags: Agentforce Testing Center Resources.

Resource for running an AiTestingDefinition inline (synchronous) and returning evaluation results.

Run a turn-level test inline. Send the AiTestingDefinition fields in the request body instead of deploying the definition as metadata first. Blocks until the run completes and returns evaluation results.

_Available in: v68.0 (Beta)_

#### Request body

Media type: `application/json`. Schema: `AiTestingDefinitionInput`.

#### Responses

*   **200** Success.
    
    Media type: `application/json`. Schema: `RunEvaluationResultsOutput`.
    

### GET Get a Test Run

`GET /einstein/ai-testing/runs/{runId}`

Operation ID: `getAiTestingRun`. Tags: Agentforce Testing Center Resources.

Resource for getting Test Run Status given a Run ID.

Get the status of a test run, including its start and end times and any error details. This resource applies to both turn-level and conversation-level tests. Poll it with the run ID until the status is Success, Failed, or Terminated. Use the run ID returned when you start a turn-level test run or create and run a conversation test suite.

_Available in: v68.0 (Beta)_

#### Parameters

*   `runId` (path, string, required) ID of the test run.

#### Responses

*   **200** Success. Returns the status of the test run.
    
    Media type: `application/json`. Schema: `GetRunStatusOutput`.
    

### GET Get Turn-Level Test Run Evaluation Results

`GET /einstein/ai-testing/runs/{runId}/results`

Operation ID: `runEvaluationResults`. Tags: Agentforce Testing Center Resources.

Resource to fetch Test Suite Run Results.

Get the evaluation results of a turn-level test run, including a summary and the results for each test case. Each test case has one result per scorer. The subjectResponse and scorerResponse values are JSON strings, so parse them as JSON. Use the run ID returned when you start a test run or create and run a test suite.

_Available in: v68.0 (Beta)_

#### Parameters

*   `runId` (path, string, required) ID of the test run.
*   `includeTestDataSet` (query, boolean) Whether each test case includes its input and expected columns under testDataSet.  
    Default: `false`.

#### Responses

*   **200** Success. Returns the evaluation results for the test run.
    
    Media type: `application/json`. Schema: `RunEvaluationResultsOutput`.
    

## Schemas

### LibraryListOutput

Collection of AI Grounding Libraries

*   `libraries` (_array of LibraryOutput_)
    
    List of `LibraryOutputRepresentation` summaries.
    
    _Available in: v66.0_
    
*   `totalSize` (_integer_)
    
    Total number of libraries.
    
    _Available in: v66.0_
    

### CreateLibraryInput

Input for creating an AI Grounding Library. Source type is determined by the groundingSource discriminator (sourceType field): SFDRIVE, KNOWLEDGE, or RETRIEVER.

*   `masterLabel` (_string_, required)
    
    Master label.
    
    _Available in: v66.0_
    
      
    Maximum length: 80. Example: `Product Documentation`.
*   `developerName` (_string_, required)
    
    Unique developer name (pattern `^[a-zA-Z][a-zA-Z0-9_]*$` ).
    
    _Available in: v66.0_
    
      
    Maximum length: 80. Pattern: ^\[a-zA-Z\]\[a-zA-Z0-9\_\]\*$. Example: `Product_Documentation`.
*   `description` (_string_)
    
    Description.
    
    _Available in: v66.0_
    
      
    Maximum length: 255. Example: `Product manuals and guides for RAG grounding`.
*   `dataSpaceScopeId` (_string_)
    
    DataSpaceScope ID; defaults to the org’s default dataspace if omitted. Only the default dataspace is supported. Providing a non-default dataspace ID returns 400 with `ADL_NON_DEFAULT_DATASPACE_NOT_SUPPORTED` .
    
    _Available in: v66.0_
    
      
    Example: `9gTSG0000037LPN2A2`.
*   `groundingSource` (_object_)
    
    GroundingSourceInput
    
    `GroundingSourceInputRepresentation` — infers SFDRIVE / KNOWLEDGE / RETRIEVER.
    
    _Available in: v66.0_
    
    Includes all fields of `GroundingSourceInput`.
    

### LibraryOutput

A representation of an Agentforce data library.

Here are the properties.

*   `libraryId` (_string_)
    
    Library ID.
    
    _Available in: v66.0_
    
      
    Example: `1JDSG000007IbWX4A0`.
*   `masterLabel` (_string_)
    
    Master label.
    
    _Available in: v66.0_
    
      
    Example: `Product Documentation`.
*   `developerName` (_string_)
    
    API name for library.
    
    _Available in: v66.0_
    
      
    Example: `Product_Documentation`.
*   `description` (_string_)
    
    Library description.
    
    _Available in: v66.0_
    
*   `sourceType` (_string_) _Available in: v66.0_  
    Allowed values: `SFDRIVE`, `KNOWLEDGE`, `RETRIEVER`, `SITEMAP`.
*   `dataSpaceScopeId` (_string_)
    
    DataSpaceScope ID.
    
    _Available in: v66.0_
    
*   `createdDate` (_string_)
    
    Date the library was created (populated on POST response).
    
    _Available in: v66.0_
    
*   `status` (_object_)
    
    LibraryStatusEnum
    
    Overall status.
    
    _Available in: v66.0_
    
    Includes all fields of `LibraryStatusEnum`.
    
*   `retrieverId` (_string_, deprecated)
    
    Retriever ID (present when applicable).
    
    _Available in: v66.0_
    
*   `retrieverLabel` (_string_, deprecated)
    
    Retriever label (present when applicable).
    
    _Available in: v66.0_
    
*   `retriever` (_object_)
    
    RetrieverDetail
    
    Structured retriever details (v67.0+)
    
    Includes all fields of `RetrieverDetail`.
    
*   `retrieverAction` (_object_)
    
    RetrieverActionDetail
    
    Structured retriever action details (v67.0+)
    
    Includes all fields of `RetrieverActionDetail`.
    
*   `groundingSource` (_object_)
    
    GroundingSourceOutputRepresentation
    
    _Available in: v66.0_
    
    Includes all fields of `GroundingSourceOutput`.
    
*   `fileAdlMode` (_integer_, nullable)
    
    Reserved for internal use
    
    _Available in: v66.0_
    
*   `featureAssignments` (_array of string_)
    
    Features this library is assigned to (for example, `SERVICE_REPLIES` , `EINSTEIN_BOTS` ). Returns an empty array when no assignments are found.
    
    _Available in: v67.0_
    

### UpdateLibraryInput

Input for updating an AI Grounding Library (PATCH semantics). All fields are optional — only set fields are updated.

*   `masterLabel` (_string_) Updated master label.  
    Maximum length: 80.
*   `description` (_string_) Updated description.  
    Maximum length: 255.
*   `groundingSource` (_object_)
    
    GroundingSourceInput
    
    `GroundingSourceInputRepresentation` .
    
    Includes all fields of `GroundingSourceInput`.
    

### FileUploadUrlsInput

Input for generating presigned file upload URLs

*   `files` (_array of FileInfoInput_, required)
    
    List of `FileInfoInputRepresentation` objects.
    
    _Available in: v66.0_
    

### FileUploadUrlsCollectionOutput

Collection of presigned URLs

*   `libraryId` (_string_)
    
    Library ID.
    
    _Available in: v66.0_
    
*   `uploadUrls` (_array of FileUploadUrlOutput_)
    
    `FileUploadUrlOutputRepresentation` items.
    
    _Available in: v66.0_
    

### FileStatusFilterEnum

File status filter

Type: `string`.

Allowed values: `UPLOADED`, `INDEXING`, `INDEXED`, `UPLOAD_FAILED`, `INDEX_FAILED`, `DELETING`, `DELETE_FAILED`, `UNSUPPORTED_FORMAT`, `EXCEEDED_LIMIT`.

### FileListOutput

Paginated list of file references

*   `files` (_array of GroundingFileRefOutput_)
    
    Current page of `GroundingFileRefOutputRepresentation` items.
    
    _Available in: v67.0_
    
*   `totalSize` (_integer_)
    
    Total number of file references for this library.
    
    _Available in: v67.0_
    
*   `currentPageUrl` (_string_)
    
    URL for the current page.
    
    _Available in: v67.0_
    
*   `nextPageUrl` (_string_)
    
    URL for the next page ( `null` if last page).
    
    _Available in: v67.0_
    

### AddFilesInput

Input for adding files to an existing SFDRIVE library

*   `uploadedFiles` (_array of UploadedFileInfoInput_, required)
    
    At least one `UploadedFileInfoInputRepresentation` .
    
    _Available in: v66.0_
    

### AddFilesOutput

Response from adding files to an existing library

*   `libraryId` (_string_)
    
    Library ID.
    
    _Available in: v66.0_
    
*   `filesAccepted` (_integer_)
    
    Number of files accepted.
    
    _Available in: v66.0_
    
*   `groundingFileRefs` (_array of GroundingFileRefOutput_)
    
    `GroundingFileRefOutputRepresentation` for the new files.
    
    _Available in: v66.0_
    

### ProvisionInput

Input for starting provision

*   `uploadedFiles` (_array of UploadedFileInfoInput_) `UploadedFileInfoInputRepresentation` entries. Required for SFDRIVE to confirm uploads. Optional or empty for KNOWLEDGE libraries.

### ProvisionOutput

Response from starting provision. The `sourceType` field is the discriminator; type-specific fields are populated accordingly:

*   SFDRIVE: includes `filesAccepted`
*   KNOWLEDGE: no file-specific fields

Discriminator: `sourceType` selects the concrete type. Mapping: `SFDRIVE` → `FileProvisionOutput`, `KNOWLEDGE` → `KnowledgeProvisionOutput`.

*   `libraryId` (_string_)
    
    Library ID.
    
    _Available in: v66.0_
    
*   `sourceType` (_string_)
    
    Discriminator.
    
    _Available in: v66.0_
    
      
    Allowed values: `SFDRIVE`, `KNOWLEDGE`.
*   `status` (_object_)
    
    LibraryStatusEnum
    
    Indexing status ( `LibraryStatusEnum` ).
    
    _Available in: v66.0_
    
    Includes all fields of `LibraryStatusEnum`.
    
*   `message` (_string_)
    
    Human-readable message.
    
    _Available in: v66.0_
    
      
    Example: `Indexing pipeline started asynchronously. Poll /status for updates.`.
*   `filesAccepted` (_integer_)
    
    Present only for `FileProvisionOutputRepresentation` ( `sourceType=SFDRIVE` ).
    
    _Available in: v66.0_
    

### LibraryStatusOutput

Library status wrapper with nested indexing details

*   `indexingStatus` (_object_)
    
    ProvisionStatusOutput
    
    `ProvisionStatusOutputRepresentation` .
    
    _Available in: v66.0_
    
    Includes all fields of `ProvisionStatusOutput`.
    

### UploadReadinessOutput

Upload readiness status for a library

*   `libraryId` (_string_)
    
    Library ID.
    
    _Available in: v66.0_
    
      
    Example: `1JDSG000007IbWX4A0`.
*   `ready` (_boolean_)
    
    `true` if UDLO is ACTIVE and uploads are allowed.
    
    _Available in: v66.0_
    
      
    Example: `true`.
*   `sourceType` (_string_)
    
    Source type (example: `SFDRIVE` ).
    
    _Available in: v66.0_
    
      
    Example: `SFDRIVE`.
*   `message` (_string_)
    
    Human-readable status.
    
    _Available in: v66.0_
    
      
    Example: `UDLO is ACTIVE. Ready for file uploads.`.

### CreateAecLibraryInput

Input for creating an express library

*   `masterLabel` (_string_, required) Display name for the library  
    Maximum length: 80.
*   `developerName` (_string_, required) API name (unique per org). Used as the SFDrive path key for cross-org portability, and to name the retriever action (`{developerName}_RetrieverAction`, limited to 80 characters).  
    Maximum length: 64. Pattern: ^\[a-zA-Z\]\[a-zA-Z0-9\_\]\*$.
*   `description` (_string_) Description (max 255 chars). Required unless actionDescription is set, in which case it defaults to the first 255 chars of actionDescription  
    Maximum length: 255.
*   `retrieverLabel` (_string_) Optional custom label for the retriever. Defaults to `<developerName> Retriever` if omitted or blank.  
    Maximum length: 80.
*   `retrieverDescription` (_string_) Optional custom description for the retriever (ignored if blank).  
    Maximum length: 1333.
*   `actionLabel` (_string_) Optional custom label for the retriever action. Defaults to `<developerName> Retriever Action` if omitted or blank. Limited to 240 (the action label's storage column), not the 255 its entity declares.  
    Maximum length: 240.
*   `actionDescription` (_string_) Optional custom description for the retriever action. Defaults to `Retriever action for express library <developerName>` if omitted or blank.  
    Maximum length: 131072.

### AecLibraryOutput

Output after creating or getting an express library

*   `libraryId` (_string_) 18-char Salesforce ID (key prefix 1JD)
*   `masterLabel` (_string_)
*   `developerName` (_string_)
*   `description` (_string_)
*   `type` (_string_) Owning product of the library. Always EXPRESS for Express Libraries.  
    Allowed values: `ENTERPRISE`, `EXPRESS`.
*   `retriever` (_AecRetrieverDetail_)
*   `retrieverAction` (_AecRetrieverActionDetail_)
*   `status` (_string_) Library status: NOT\_INDEXED, IN\_PROGRESS, READY, or FAILED  
    Allowed values: `NOT_INDEXED`, `IN_PROGRESS`, `READY`, `FAILED`.
*   `createdDate` (_string (date-time)_) When the library was created

### UpdateAecLibraryInput

Input for updating an express library's editable metadata. All fields are optional; only the fields present in the request are changed.

*   `masterLabel` (_string_) New display name for the library.  
    Maximum length: 80.
*   `description` (_string_) New description. An empty string clears the existing description; omitting the field (or sending `null`) leaves it unchanged.  
    Maximum length: 255.

### AecLibraryStatusOutput

Indexing status for an express library

*   `libraryId` (_string_) 18-char Salesforce ID
*   `masterLabel` (_string_) Library display name
*   `developerName` (_string_) Library API name
*   `status` (_string_)
    
    Current indexing status:
    
    *   `NOT_INDEXED` — library created but `/indexing` never called
    *   `IN_PROGRESS` — indexing triggered, awaiting completion
    *   `READY` — index built; retriever and action exist. Some files may still have failed; see `filesFailed` and each file's `error`
    *   `FAILED` — the last indexing attempt failed (no file indexed, or the build itself failed, was cancelled, or couldn't be started); see `error`
    
      
    Allowed values: `NOT_INDEXED`, `IN_PROGRESS`, `READY`, `FAILED`.
*   `filesTotal` (_integer_) Number of files in the latest indexing version
*   `filesIndexed` (_integer_) Files successfully indexed
*   `filesFailed` (_integer_) Files that failed indexing
*   `lastIndexedAt` (_string (date-time)_) When `status` is `READY`, the time the current index version was last updated. Omitted for any other status, including a re-index that is in progress or failed after an earlier success.
*   `retriever` (_object_)
    
    AecRetrieverDetail
    
    Present only when status is READY (and the retriever resolves)
    
    Includes all fields of `AecRetrieverDetail`.
    
*   `retrieverAction` (_object_)
    
    AecRetrieverActionDetail
    
    Present only when status is READY (and the action resolves)
    
    Includes all fields of `AecRetrieverActionDetail`.
    
*   `files` (_array of AecFileOutput_) Files in the latest indexing version, with individual statuses (empty if never indexed)
*   `error` (_object_)
    
    AecErrorOutput
    
    Why the library failed and what to do next (present only when status is FAILED)
    
    Includes all fields of `AecErrorOutput`.
    

### AecFileListOutput

All files in an express library (max 1000)

*   `totalSize` (_integer_) Total number of files in the library
*   `files` (_array of AecFileOutput_)

### AecAddFilesInput

Input for adding files to an existing library (Day-2)

*   `uploadedFiles` (_array of UploadedFileInput_, required) Files to add. Must already be uploaded to SFDrive via presigned URLs. Total library file count must not exceed 1000 after addition.  
    Minimum items: 1. Maximum items: 1000.

### AecAddFilesOutput

Result of accepting an async re-index build after adding files (returns IN\_PROGRESS; poll status for the outcome)

*   `libraryId` (_string_) Library ID
*   `status` (_string_) Re-index status. Adding files submits a new asynchronous build, so a successful accept always returns `IN_PROGRESS`. Poll `GET .../status` for the terminal `READY`/`FAILED` outcome. (A build that cannot be accepted is reported as an HTTP 500/503 error, not as a status here.)  
    Allowed values: `IN_PROGRESS`.
*   `filesAccepted` (_integer_) Number of files registered for this re-index build (carried-forward and newly added)
*   `retriever` (_object_)
    
    AecRetrieverDetail
    
    Retriever details; omitted if the retriever can't be resolved
    
    Includes all fields of `AecRetrieverDetail`.
    
*   `retrieverAction` (_object_)
    
    AecRetrieverActionDetail
    
    Retriever Action details; omitted if the action can't be resolved
    
    Includes all fields of `AecRetrieverActionDetail`.
    
*   `errors` (_array of FileErrorOutput_) Always empty — per-file outcomes are reported by `GET .../status` and `GET .../files` once the build runs.

### AecDeleteFilesInput

Input for bulk-deleting files from an express library

*   `fileIds` (_array of string_, required) The `fileId` values from `GET .../files` (AiGroundingLibFileDef record ids, key prefix 3LF) to delete (1-1000).  
    Minimum items: 1. Maximum items: 1000.

### AecDeleteFilesOutput

Result of a bulk file deletion request

*   `filesDeleted` (_integer_) Number of distinct files deleted (a file named more than once counts once)
*   `errors` (_array of FileErrorOutput_) One entry per file that could not be deleted; `fileName` is the requested fileId and `error.code` is an `AEC_DELETE_FILE_*` code. Empty if all succeeded.

### AecFileUploadUrlsInput

Input for generating presigned upload URLs

*   `files` (_array of FileNameInput_, required)  
    Minimum items: 1. Maximum items: 1000.

### AecFileUploadUrlsOutput

Presigned upload URLs for files

*   `libraryId` (_string_) Library ID
*   `uploadUrls` (_array of UploadUrlOutput_)

### AecIndexingInput

Input for registering files and triggering indexing

*   `uploadedFiles` (_array of UploadedFileInput_, required)  
    Minimum items: 1. Maximum items: 1000.

### AecIndexingOutput

Result of accepting an async indexing build (returns IN\_PROGRESS; poll status for the outcome)

*   `libraryId` (_string_) Library ID
*   `status` (_string_) Indexing status. Indexing is asynchronous, so a successful accept always returns `IN_PROGRESS` — the build has been submitted. Poll `GET .../status` for the terminal `READY`/`FAILED` outcome. (A build that cannot be accepted is reported as an HTTP 500/503 error, not as a status here.)  
    Allowed values: `IN_PROGRESS`.
*   `filesAccepted` (_integer_) Number of files registered for this build, after repeated names are collapsed (on a re-drive while indexing, the in-flight build's count)
*   `retriever` (_object_)
    
    AecRetrieverDetail
    
    Retriever details; omitted if the retriever can't be resolved
    
    Includes all fields of `AecRetrieverDetail`.
    
*   `retrieverAction` (_object_)
    
    AecRetrieverActionDetail
    
    Retriever Action details; omitted if the action can't be resolved
    
    Includes all fields of `AecRetrieverActionDetail`.
    
*   `errors` (_array of FileErrorOutput_) Always empty — per-file outcomes are reported by `GET .../status` and `GET .../files` once the build runs.

### EinsteinPromptTemplateInfo

Combined Prompt Template metadata, template type and execution details for a single template.

_Available in: v68.0_

*   `id` (_string_)
    
    The ID of the prompt template
    
    _Available in: v68.0_
    
    _Filter group: Small_
    
*   `outputSchema` (_string_)
    
    The structured output schema of the template type
    
    _Available in: v68.0_
    
    _Filter group: Small_
    
*   `outputType` (_string_)
    
    The structured output type of the template type
    
    _Available in: v68.0_
    
    _Filter group: Small_
    
*   `postInstructions` (_string_)
    
    The post-instructions (system policy) applied after the template content
    
    _Available in: v68.0_
    
    _Filter group: Small_
    
*   `preInstructions` (_string_)
    
    The pre-instructions (system policy) applied before the template content
    
    _Available in: v68.0_
    
    _Filter group: Small_
    
*   `promptTemplate` (_object_)
    
    EinsteinPromptRecord
    
    Representation of a single Prompt Template
    
    _Available in: v68.0_
    
    Includes all fields of `EinsteinPromptRecord`.
    
*   `templateType` (_object_)
    
    EinsteinPromptTypeRecord
    
    Representation of a single Prompt Template Type
    
    _Available in: v68.0_
    
    Includes all fields of `EinsteinPromptTypeRecord`.
    

### EinsteinPromptRecordCollectionOutput

List of prompt template records.

*   `hasMoreRecords` (_boolean_)
    
    Specifies whether the query returned more prompt template records `(true)` or not `(false)`.
    
    _Available in: v62.0_
    
    _Filter group: Medium_
    
*   `promptRecords` (_array of EinsteinPromptRecord_)
    
    List of prompt template records returned.
    
    _Available in: v62.0_
    
    _Filter group: Small_
    
*   `totalPromptRecords` (_integer_)
    
    Number of prompt template records returned.
    
    _Available in: v62.0_
    
    _Filter group: Medium_
    

### EinsteinPromptRecordInput

Input representation for creating a prompt template.

*   `apiName` (_string_)
    
    The API name for the prompt template
    
    _Available in: v65.0_
    
*   `childRelationships` (_array of EinsteinPromptRecordInput_)
    
    A list of child relationships for the prompt record
    
    _This property is recursive: each item has the same structure as `EinsteinPromptRecordInput`._
    
    _Available in: v65.0_
    
*   `fields` (_object_)
    
    A map of field values
    
    _Available in: v65.0_
    
    Additional properties: `WrappedValue`.
    
*   `id` (_string_)
    
    The ID of the prompt template
    
    _Available in: v65.0_
    
*   `isStandard` (_boolean_)
    
    Boolean indicating whether the prompt template is standard
    
    _Available in: v65.0_
    

### EinsteinPromptTemplate

Comprehensive representation for prompt template operations including creation, updates, and activation

*   `additionalData` (_object_)
    
    WrappedMap
    
    Additional data, such as references
    
    _Available in: v65.0_
    
    _Filter group: Medium_
    
    Includes all fields of `WrappedMap`.
    
*   `errorMessages` (_array of string_)
    
    A list of error Messages
    
    _Available in: v65.0_
    
    _Filter group: Medium_
    
*   `hasWarning` (_boolean_)
    
    Boolean indicating if there are warning messages
    
    _Available in: v65.0_
    
    _Filter group: Medium_
    
*   `isSuccessful` (_boolean_)
    
    Boolean indicating if operation was successful
    
    _Available in: v65.0_
    
    _Filter group: Medium_
    
*   `statusCode` (_string_)
    
    The status code
    
    _Available in: v65.0_
    
    _Filter group: Medium_
    
*   `templateId` (_string_)
    
    The template Id
    
    _Available in: v65.0_
    
    _Filter group: Medium_
    
*   `templateType` (_string_)
    
    The template type
    
    _Available in: v65.0_
    
    _Filter group: Medium_
    
*   `versionId` (_string_)
    
    The version ID
    
    _Available in: v65.0_
    
    _Filter group: Medium_
    
*   `warningMessages` (_array of string_)
    
    A list of warning messages
    
    _Available in: v65.0_
    
    _Filter group: Medium_
    

### EinsteinPromptTemplateGenerationsInput

Prompt template input parameters and LLM provider to use for generation.

*   `additionalConfig` (_object_, required)
    
    EinsteinLlmAdditionalConfigInput
    
    Configuration information for the LLM provider.
    
    _Available in: v60.0_
    
    Includes all fields of `EinsteinLlmAdditionalConfigInput`.
    
*   `citationMode` (_string_)
    
    Mode of citations for the specified prompt template. Valid values are:
    
    *   `post_generation` —Citations are generated after the generated response for the specified prompt template.
    *   `off` —Citations aren't generated for the specified prompt template.
    
    _Available in: v62.0_
    
      
    Allowed values: `post_generation`, `off`.
*   `includeRenderConfiguration` (_boolean_)
    
    Specifies whether to return the render configuration used to render the output in the embeddable prompt display component (`true`) or not (`false`).
    
    _Available in: v65.0_
    
*   `inputParams` (_object_, required)
    
    Parameters and values to resolve the specified prompt template.
    
    _Available in: v60.0_
    
    Additional properties: `WrappedValue`.
    
*   `isPreview` (_boolean_, required)
    
    Specifies whether to only resolve the prompt template (`true`) or to resolve the prompt template and generate an LLM response (`false`).
    
    _Available in: v60.0_
    
*   `outputLanguage` (_string_)
    
    Language code for the language to generate the LLM response in. See [Supported Languages in Prompt Template Responses](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_localize_responses.htm&type=5).
    
    _Available in: v61.0_
    
*   `tags` (_object_)
    
    Map of wrapped values, such as free-form user feedback, that can be used to resolve a specified prompt template.
    
    _Available in: v62.0_
    
    Additional properties: `WrappedValue`.
    
*   `trustSettings` (_object_)
    
    EinsteinLlmTrustSettingsInput
    
    Trust Layer settings for Einstein LLM requests.
    
    _Available in: v68.0_
    
    Includes all fields of `EinsteinLlmTrustSettingsInput`.
    

### EinsteinPromptTemplateGenerations

Generated response from the specified LLM provider and resolved prompt template text.

*   `citations` (_object_)
    
    EinsteinLlmGenerationCitation
    
    Source information associated with the generated responses.
    
    _Available in: v62.0_
    
    _Filter group: Medium_
    
    Includes all fields of `EinsteinLlmGenerationCitation`.
    
*   `fileData` (_array of EinsteinPromptTemplateAttachment_)
    
    File data of the input files used in generation.
    
    _Available in: v63.0_
    
    _Filter group: Medium_
    
*   `generationErrors` (_array of EinsteinPromptTemplateGenerationsError_)
    
    List of errors associated with the generated responses, if any.
    
    _Available in: v60.0_
    
    _Filter group: Medium_
    
*   `generations` (_array of EinsteinLlmGenerationItem_)
    
    List of generated responses from the LLM provider.
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
*   `isSummarized` (_boolean_)
    
    Specifies whether the generated response contains summarized text `(true)` or not `(false)`.
    
    _Available in: v61.0_
    
    _Filter group: Medium_
    
*   `mergeFieldInformation` (_object_)
    
    Merge field information mapping used for annotations in the resolved prompt.
    
    _Available in: v64.0_
    
    Additional properties: `EinsteinPromptTemplateMergeFieldInformationContext`.
    
*   `parameters` (_object_)
    
    WrappedMap
    
    Map of parameters and values for the LLM provider parameters.
    
    _Available in: v60.0_
    
    _Filter group: Medium_
    
    Includes all fields of `WrappedMap`.
    
*   `prompt` (_string_)
    
    Prompt template text with resolved inputs.
    
    _Available in: v60.0_
    
    _Filter group: Medium_
    
*   `promptTemplateDevName` (_string_)
    
    Developer name or ID of the prompt template record.
    
    _Available in: v60.0_
    
    _Filter group: Medium_
    
*   `renderConfiguration` (_object_)
    
    Render configuration used for rendering output in embeddable prompt display component.
    
    _Available in: v65.0_
    
    Additional properties: `string`.
    
*   `requestId` (_string_)
    
    ID of the generation request sent to the LLM provider.
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
*   `requestMessages` (_array of EinsteinPromptTemplateMaskContent_)
    
    List of resolved prompt templates with masked data and masking information.
    
    _Available in: v61.0_
    
    _Filter group: Medium_
    
*   `responseMessages` (_array of EinsteinPromptTemplateMaskContent_)
    
    List of generated responses with masked data and masking information for the specified prompt template.
    
    _Available in: v61.0_
    
    _Filter group: Medium_
    
*   `slotsMaskingInformation` (_array of EinsteinPromptTemplateMaskData_)
    
    List of original and placeholder values of the masked data.
    
    _Available in: v61.0_
    
    _Filter group: Medium_
    

### EinsteinPromptRecord

Prompt template record.

*   `apiName` (_string_)
    
    API name of the prompt template record.
    
    _Available in: v62.0_
    
    _Filter group: Medium_
    
*   `childRelationships` (_object_)
    
    Map of prompt template name and prompt template records that are versions of the prompt template.
    
    _Available in: v62.0_
    
    _Filter group: Medium_
    
    Additional properties: `EinsteinPromptRecord`.
    
*   `fields` (_object_)
    
    Map of field name and prompt template record fields.
    
    _Available in: v62.0_
    
    _Filter group: Medium_
    
    Additional properties: `EinsteinPromptRecordField`.
    
*   `id` (_string_)
    
    ID of the prompt template record.
    
    _Available in: v62.0_
    
    _Filter group: Small_
    
*   `isOverridable` (_boolean_)
    
    Specifies whether customers can override the prompt template to customize it (`true`) or not (`false`). Only standard (out-of-the-box) prompt templates can be overridable.
    
    _Available in: v66.0_
    
*   `isStandard` (_boolean_)
    
    Specifies whether the prompt template record is a standard prompt template `(true)` or user-created prompt template `(false)`.
    
    _Available in: v62.0_
    
    _Filter group: Medium_
    

### ConversationalTestInputAiTesting

Input representation for conversational test execution.

*   `agentId` (_string_) ID of the agent to test.
*   `agentVersionId` (_string_) Version ID of the agent to test.
*   `conversationMode` (_string_) Conversation mode (TEXT, TEXT\_VOICE, etc.).
*   `description` (_string_) Description of the test suite.
*   `evaluationMode` (_string_) Evaluation mode: TEXT or TEXT\_VOICE.
*   `forceRerun` (_boolean_) Whether to cancel any running test on this worksheet before starting a new one. Defaults to false, which returns an error if a test is already running.
*   `persona` (_string_) Persona for the simulated caller: DEFAULT, FRUSTRATED, DISTRACTED\_DAD, ACCENT.
*   `testCase` (_ConversationalTestCase_)
*   `voiceMetrics` (_array of string_) Voice metrics to evaluate: overlap\_interruption, interruption\_quality, voice\_activity\_events, pacing\_and\_gaps.
*   `voiceMode` (_string_) Voice mode: LIVE, REPLAY, or VOICE\_CONV\_MODE (required when evaluationMode is TEXT\_VOICE).
*   `voiceSettings` (_ConversationalTestVoiceSettings_)
*   `workbookName` (_string_) Name of the workbook to store test results.
*   `worksheetId` (_string_) ID of existing worksheet to add test to.

### ConversationalTestOutput

Output representation for conversational test execution (async).

*   `errorMessage` (_string_) Error message if the test execution failed.
*   `rowId` (_string_) ID of the row containing the test results.
*   `runningTestSuites` (_array of RunningTestSuite_) List of currently running test suites (up to 5 oldest). Returned only when concurrency limit is reached.
*   `status` (_string_) Status of the test execution (IN\_PROGRESS, COMPLETED, FAILED). Use worksheetId + rowId to poll for completion.
*   `workbookId` (_string_) ID of the workbook containing the test results.
*   `workbookName` (_string_) Name of the workbook containing the test results.
*   `worksheetId` (_string_) ID of the worksheet containing the test results.

### CreateAndRunConversationTestSuiteInput

Input representation for creating and running a conversation test suite.

*   `agentId` (_string_) ID of the Agentforce agent.
*   `agentVersionId` (_string_) ID of the committed agent version used for execution.
*   `description` (_string_) Description of the test suite.
*   `enableSimulationMode` (_boolean_) Whether to mock (simulate) agent actions during execution instead of running them live, except for any actions carved out via previewConfig.excludedActionsFromSimulate. Defaults to false.
*   `evaluationMode` (_string_) Evaluation mode: TEXT or TEXT\_VOICE. Defaults to TEXT.
*   `forceRun` (_boolean_) Whether to immediately execute the created test suite. Defaults to true.
*   `name` (_string_) Display name of the conversation test suite.
*   `persona` (_string_) Persona used while executing conversations. Defaults to DEFAULT.
*   `previewConfig` (_EphemeralPreviewConfig_)
*   `projectId` (_string_) Agentforce Studio draft project ID (AiAuthoringBundleDef). Must be sent with projectVersionId. Mutually exclusive with the published agent ID group. Creates a suite runnable against the draft agent.
*   `projectVersionId` (_string_) Agentforce Studio draft project version ID (AiAuthoringBundleDefVer). Must be sent with projectId.
*   `testCases` (_array of ConversationTestCaseInput_) Conversation test cases to create in the suite.

### CreateAndRunConversationTestSuiteOutput

Output representation for creating and running a conversation test suite.

*   `runId` (_string_) ID of the started test run job. Returned only when forceRun is true.
*   `status` (_string_) Overall request status (SUCCESS or FAILED).
*   `statusMessage` (_string_) Human-readable status message.
*   `testSuiteId` (_string_) ID of the created conversation test suite (workbook ID).

### EphemeralConversationTestInput

Input representation for ephemeral conversational test execution.

*   `agentId` (_string_) ID of the saved agent to test.
*   `agentScript` (_string_) Raw Agent Script YAML for an unsaved agent definition.
*   `agentVersionId` (_string_) Version ID of the saved agent to test.
*   `enableSimulationMode` (_boolean_) Whether to run the conversation in simulation mode.
*   `isDraft` (_boolean_) Whether agentId and agentVersionId reference an Agentforce Studio draft (project). If true, routes to a draft Agent Script preview session. Defaults to false (published agent).
*   `maxTurns` (_integer_) Maximum number of conversation turns per test case; defaults to 15.
*   `persona` (_string_) Persona for the simulated caller: DEFAULT, FRUSTRATED, DISTRACTED\_DAD, ACCENT.
*   `previewConfig` (_EphemeralPreviewConfig_)
*   `projectId` (_string_) Agentforce Studio draft project ID. Must be sent with projectVersionId. Mutually exclusive with agentScript and with the published agent ID group.
*   `projectVersionId` (_string_) Agentforce Studio draft project version ID. Must be sent with projectId.
*   `testCases` (_array of ConversationTestCaseInput_) Inline list of test cases to run (max 10); mutually exclusive with testSuiteId. Uses the same conversationGoal/contextVariables/scorers shape as create-and-run so the same test-case objects can later be persisted via that endpoint.
*   `testSuiteId` (_string_) Agentforce Testing workbook ID (1W4 prefix) to read test case goals from; mutually exclusive with testCases.

### RunEvaluationResultsOutput

Represents the output of test run operation.

*   `errorRepresentation` (_RunError_)
*   `status` (_string_) Status of the run.
*   `summary` (_RunEvaluationSummary_)
*   `testCases` (_array of TestCaseResult_) Test cases.

### AiTestScopeEnum

Describes the scope of the AI test suite (turn-level vs conversation-level).

Type: `string`.

Allowed values: `ConversationLevel`, `TurnLevel`.

### TestSuiteListOutput

List of persisted test suites associated with an Agentforce agent.

*   `testSuites` (_array of TestSuiteOutput_) Persisted test suites matching the request.

### GetConversationTestCasesOutput

Output representation listing the conversation test cases in a test suite.

*   `testCases` (_array of ConversationTestCase_) Conversation test cases contained in the test suite.
*   `testSuiteId` (_string_) ID of the test suite (workbook) containing the test cases.

### PatchConversationTestCasesInput

Batch of test-case changes to apply to a conversation test suite.

*   `changes` (_array of ConversationTestCaseChangeInput_) Ordered list of test-case changes to apply; must contain at least one change.

### PatchConversationTestCasesOutput

Per-change results of applying updates to a conversation test suite.

*   `results` (_array of ConversationTestCaseChangeResult_) Results of each change, in request order.

### GetTestResultsOutput

Complete results output for an agent test execution including all cell content.

*   `columns` (_array of ColumnResult_) Complete results for each column including content.
*   `createdDate` (_string (date-time)_) Timestamp when the test row was created.
*   `lastModifiedDate` (_string (date-time)_) Timestamp of last modification to any cell in this row.
*   `overallStatus` (_string_) Overall status: IN\_PROGRESS if any cell is in progress, FAILED if all done but any failed, COMPLETED if all succeeded.
*   `rowId` (_string_) ID of the row containing the test execution.
*   `worksheetId` (_string_) ID of the worksheet containing the test.

### DeleteTestSuiteOutput

Result of permanently deleting a test suite.

*   `status` (_string_) Status of the delete operation.
*   `statusMessage` (_string_) Human-readable message describing the result of the delete operation.

### GenerateConversationTestSuiteInput

Input representation for generating and running a conversation test suite.

*   `agentId` (_string_) ID of the Agentforce agent.
*   `agentVersionId` (_string_) ID of the committed agent version used for generation and execution.
*   `contextVariables` (_array of ConversationTestContextVariableInput_) Context variables to seed into the generated test suite. Each variable name must be supported by the target agent. If omitted, no context variables are seeded.
*   `customInstructions` (_string_) Additional instructions to guide conversation goal generation.
*   `description` (_string_) Description of the generated test suite.
*   `enableSimulationMode` (_boolean_) Whether to enable simulation mode when running the generated test suite.
*   `evaluationMode` (_string_) Evaluation mode: TEXT or TEXT\_VOICE. Defaults to TEXT.
*   `forceRun` (_boolean_) Whether to immediately execute the generated test suite. Defaults to true.
*   `generationType` (_object_) Which conversation-goal sub-generators to run. Values are 0 (disabled) or 1 (enabled). Omit to accept default settings.
    
    Additional properties: `number (double)`.
    
*   `isDraft` (_boolean_) Whether the generated test suite should be persisted as a draft. Defaults to false.
*   `language` (_string_) Language used for generated conversation goals.
*   `name` (_string_) Display name of the generated conversation test suite.
*   `numberOfTestCases` (_integer_) Number of conversation test cases to generate.
*   `persona` (_string_) Persona used while generating and executing conversations. Defaults to DEFAULT.
*   `previewConfig` (_EphemeralPreviewConfig_)
*   `projectId` (_string_) Agentforce Studio draft project ID (AiAuthoringBundleDef). Must be sent with projectVersionId. Mutually exclusive with the published agent ID group. Generates and runs against the draft agent.
*   `projectVersionId` (_string_) Agentforce Studio draft project version ID (AiAuthoringBundleDefVer). Must be sent with projectId.
*   `scorers` (_array of string_) Evaluation metrics to apply to each generated test case. Defaults to TASK\_RESOLUTION.
*   `searchQueries` (_array of string_) Search queries used to guide conversation goal generation for knowledge-based testing.
*   `subagents` (_array of string_) Subagents that should be covered while generating conversation goals. If omitted, conversation goals are generated across all supported topics for the agent.

### GenerateTestSuiteOutput

Output representation for generating and running a conversation test suite.

*   `generatedTestCaseCount` (_integer_) Number of conversation test cases that were generated.
*   `runId` (_string_) ID of the asynchronous test run. Only present when forceRun was true and the run was started successfully. Poll run status/results with this ID.
*   `status` (_string_) Status of the generate-and-run operation (for example, SUCCESS).
*   `statusMessage` (_string_) Human-readable message describing the outcome of generation and, if requested, the run.
*   `testSuiteId` (_string_) ID of the persisted conversation test suite (workbook) that was generated.

### RunHistoryOutput

Recent test run history for an agent version, including metadata and result summaries.

*   `runs` (_array of RunHistoryItem_) List of test runs matching the requested query, newest first, at most 10.

### GetTestStatusOutput

Lightweight status output for polling agent test execution.

*   `cellStatuses` (_array of CellStatus_) Status of each cell (column) in the test row.
*   `lastModifiedDate` (_string (date-time)_) Timestamp of last modification to any cell in this row.
*   `overallStatus` (_string_) Overall status: IN\_PROGRESS if any cell is in progress, FAILED if all done but any failed, COMPLETED if all succeeded.
*   `rowId` (_string_) ID of the row containing the test execution.
*   `worksheetId` (_string_) ID of the worksheet containing the test.

### RunTestSuiteInput

Input representation for running an existing agent test suite.

*   `agentId` (_string_) ID of the saved agent to test.
*   `agentScript` (_string_) Raw Agent Script YAML for an unsaved agent definition.
*   `agentVersionId` (_string_) Version ID of the saved agent to test.
*   `enableSimulationMode` (_boolean_) Whether to run the conversation in simulation mode.
*   `isDraft` (_boolean_) Whether agentId and agentVersionId reference an Agentforce Studio draft (project). If true, routes to a draft Agent Script preview session. Defaults to false (published agent).
*   `projectId` (_string_) Agentforce Studio draft project ID. Must be sent with projectVersionId. Mutually exclusive with agentScript and with the published agent ID group.
*   `projectVersionId` (_string_) Agentforce Studio draft project version ID. Must be sent with projectId.
*   `testSuiteId` (_string_) Workbook ID of the persisted test suite.

### RunTestSuiteOutput

Represents the output of running an existing agent test suite.

*   `runId` (_string_) ID of the persisted test run that can be used to poll status and retrieve results.
*   `status` (_string_) Status of the run-test-suite operation.
*   `statusMessage` (_string_) Human-readable message describing the result of the run-test-suite operation.

### StartAITestRunInput

Input representation for starting an AI test run.

*   `testDefinitionName` (_string_) Developer name of the deployed AiTestingDefinition to run.

### StartAITestRunOutput

Represents the output of start AI test run operation.

*   `runId` (_string_) ID of the test run that can be used to track the status of test operation.
*   `status` (_string_) Status of the test run.

### AiTestingDefinitionInput

Input representation of an inline AiTestingDefinition payload.

*   `description` (_string_) Free-form description of the test suite.
*   `name` (_string_) Developer name of the AiTestingDefinition (matches the metadata XML 'name' element).
*   `subjectId` (_string_) ID of the subject under test (for example, the BotDefinition ID for an agent).
*   `subjectName` (_string_) Developer name of the subject under test (for example, the BotDefinition developer name for an agent).
*   `subjectType` (_string_) Type of subject under test. Currently only AGENT is supported.
*   `subjectVersion` (_string_) Developer name of the subject version. When omitted, the latest version is used.
*   `testCases` (_array of AiTestCaseInput_) Test cases that make up the suite. At least one test case is required.
*   `testScope` (_AiTestScopeEnum_)

### GetRunStatusOutput

Represents the output of Test Suite Run Status given RunId.

*   `endTime` (_string (date-time)_) Timestamp when the run ended.
*   `errorRepresentation` (_RunError_)
*   `startTime` (_string (date-time)_) Timestamp when the run started.
*   `status` (_RunJobStatusEnum_)

### GroundingSourceInput

Grounding source configuration. The `sourceType` field is the discriminator; the remaining fields apply conditionally based on its value:

*   SFDRIVE: file-based library (optionally set `indexMode`)
*   KNOWLEDGE: knowledge article library (set `knowledgeConfig`)
*   RETRIEVER: existing retriever (set `retrieverId`)

Discriminator: `sourceType` selects the concrete type. Mapping: `SFDRIVE` → `FileGroundingSourceInput`, `KNOWLEDGE` → `KnowledgeGroundingSourceInput`, `RETRIEVER` → `RetrieverGroundingSourceInput`.

*   `sourceType` (_string_) Source type discriminator: SFDRIVE, KNOWLEDGE, or RETRIEVER.  
    Allowed values: `SFDRIVE`, `KNOWLEDGE`, `RETRIEVER`.
*   `knowledgeConfig` (_KnowledgeConfigInput_)
*   `retrieverId` (_string_) Existing retriever ID (implies sourceType=RETRIEVER)  
    Example: `0pmSG000000001K`.
*   `indexMode` (_string_) Index mode: BASIC or ENHANCED. Only applicable when sourceType=SFDRIVE.  
    Allowed values: `BASIC`, `ENHANCED`. Default: `BASIC`.

### LibraryStatusEnum

Indexing status ( `LibraryStatusEnum` ). `READY` , `PARTIAL_READY` , `IN_PROGRESS` , `FAILED` , `UNKNOWN` , `INCOMPLETE` , or `NO_SOURCES` .

_Available in: v66.0_

Type: `string`.

Allowed values: `READY`, `PARTIAL_READY`, `IN_PROGRESS`, `FAILED`, `UNKNOWN`, `INCOMPLETE`, `NO_SOURCES`.

### RetrieverDetail

Structured retriever details

*   `apiName` (_string_, nullable) Retriever developer name. Currently not populated (Reserved for future use.)
*   `label` (_string_, nullable) Retriever display label
*   `id` (_string_, nullable) Retriever ID

### RetrieverActionDetail

Structured retriever action details

*   `apiName` (_string_, nullable) Retriever Action developer name
*   `label` (_string_, nullable) Retriever Action display label
*   `id` (_string_, nullable) Retriever Action asset ID

### GroundingSourceOutput

Grounding source details. The `groundingSourceType` field determines which type-specific fields are populated (nulls are suppressed):

*   `SFDRIVE` → `indexMode`, `groundingFileRefs`
*   `KNOWLEDGE` → `knowledgeConfig`
*   `RETRIEVER` → `retrieverId`, `retrieverLabel`
*   `SITEMAP` → (no additional fields)

Discriminator: `groundingSourceType` selects the concrete type.

*   `groundingSourceType` (_string_) Grounding source type discriminator.  
    Allowed values: `SFDRIVE`, `KNOWLEDGE`, `RETRIEVER`, `SITEMAP`.
*   `indexMode` (_string_) Index mode: BASIC or ENHANCED (only when groundingSourceType is SFDRIVE)  
    Allowed values: `BASIC`, `ENHANCED`.
*   `knowledgeConfig` (_KnowledgeConfigOutput_)
*   `retrieverId` (_string_) Retriever ID (if groundingSourceType=RETRIEVER)
*   `retrieverLabel` (_string_) Retriever label (if groundingSourceType=RETRIEVER)
*   `totalFileCount` (_integer_) Total number of file references in this grounding source
*   `groundingFileRefs` (_array of GroundingFileRefOutput_) Grounding file references associated with this grounding source. Populated only on the single-library GET (`/data-libraries/{id}`) when groundingSourceType is SFDRIVE; omitted entirely from the collection/list response (`/data-libraries`).

### FileInfoInput

File metadata for upload URL generation

*   `fileName` (_string_, required) File name with extension (e.g., 'document.pdf'). Max 195 characters.  
    Maximum length: 195. Example: `user_manual.pdf`.

### FileUploadUrlOutput

Presigned URL for file upload

*   `fileName` (_string_)
    
    File name.
    
    _Available in: v66.0_
    
      
    Example: `user_manual.pdf`.
*   `uploadUrl` (_string_)
    
    Presigned S3 PUT URL. Contains raw `&` separators (not HTML-encoded); use this URL directly for PUT upload (no decoding needed).
    
    _Available in: v66.0_
    
      
    Example: `https://s3.amazonaws.com/bucket/path?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=...`.
*   `filePath` (_string_)
    
    S3 file path (example: `$agentforce_data_library$/1JDSG000007IbWX4A0/user_manual.pdf` ).
    
    _Available in: v66.0_
    
      
    Example: `$agentforce_data_library$/1JDSG000007IbWX4A0/user_manual.pdf`.
*   `headers` (_object_)
    
    String map with the required headers for the upload (for example, BYOK encryption).
    
    _Available in: v66.0_
    
    Additional properties: `string`.
    

### GroundingFileRefOutput

File reference within a grounding source

*   `fileId` (_string_) File reference record ID
*   `fileName` (_string_) File name
*   `filePath` (_string_) File path in storage  
    Example: `$agentforce_data_library$/1JDSG000007IbWX4A0/user_manual.pdf`.
*   `fileSize` (_number (double)_) File size in bytes
*   `status` (_string_) File processing status: UPLOADED, INDEXING, INDEXED, UPLOAD\_FAILED, INDEX\_FAILED, DELETING, DELETE\_FAILED, UNSUPPORTED\_FORMAT (file format not supported by indexing pipeline), EXCEEDED\_LIMIT (file exceeds size limits)  
    Allowed values: `UPLOADED`, `INDEXING`, `INDEXED`, `UPLOAD_FAILED`, `INDEX_FAILED`, `DELETING`, `DELETE_FAILED`, `UNSUPPORTED_FORMAT`, `EXCEEDED_LIMIT`.
*   `groundingSourceId` (_string_) Grounding source ID this file belongs to
*   `createdDate` (_string_) Date the file reference was created
*   `createdBy` (_string_) Name of user who created the file reference
*   `createdById` (_string_) ID of user who created the file reference

### UploadedFileInfoInput

Confirmation of an uploaded file

*   `filePath` (_string_, required) File path returned by /file-upload-urls: $agentforce\_data\_library$//. Must reference the current library — cross-library file paths are rejected with 400.  
    Example: `$agentforce_data_library$/1JDSG000007IbWX4A0/user_manual.pdf`.
*   `fileSize` (_integer (int64)_, required) File size in bytes  
    Example: `2500000`.

### ProvisionStatusOutput

Current library provision status with per-stage breakdown

*   `libraryId` (_string_)
    
    Library ID.
    
    _Available in: v66.0_
    
*   `status` (_object_)
    
    LibraryStatusEnum
    
    Overall status.
    
    _Available in: v66.0_
    
    Includes all fields of `LibraryStatusEnum`.
    
*   `currentStage` (_string_)
    
    Current stage ( `GroundingSourceStageEnum` ). Values are `DATA_STREAM` , `FILE_MIGRATION` , `DATA_LAKE_OBJECT` , `DATA_MODEL_OBJECT` , `SEARCH_INDEX` , `RETRIEVER` .
    
    _Available in: v66.0_
    
*   `stages` (_object_)
    
    Deprecated. Use `stageDetails` instead. Map of per-stage status details.
    
    _Available in: v66.0_
    
*   `stageDetails` (_array of StageDetail_)
    
    Ordered array of `StageDetail` objects (execution order).
    
    _Available in: v67.0_
    
*   `lastUpdatedAt` (_integer (int64)_)
    
    Last update time (Unix epoch milliseconds).
    
    _Available in: v66.0_
    

### AecRetrieverDetail

Retriever associated with this library

*   `apiName` (_string_) Retriever developer name
*   `label` (_string_) Retriever display label
*   `id` (_string_) Retriever ID

### AecRetrieverActionDetail

Retriever Action associated with this library

*   `apiName` (_string_) Retriever Action developer name
*   `label` (_string_) Retriever Action display label
*   `id` (_string_) Retriever Action asset ID
*   `description` (_string_) Retriever Action description

### AecFileOutput

Single file in an express library

*   `fileId` (_string_) AiGroundingLibFileDef record id (key prefix 3LF) in the latest version; changes on every rebuild. Use it with `POST .../files/delete`.
*   `fileName` (_string_) Original file name
*   `filePath` (_string_) SFDrive path
*   `fileSize` (_integer (int64)_) File size in bytes, as declared at registration (0 if unknown)
*   `status` (_string_)
    
    Per-file indexing status:
    
    *   `UPLOADED` — registered for a build that hasn't been submitted yet
    *   `INDEXING` — indexing in progress
    *   `INDEXED` — successfully indexed
    *   `INDEX_FAILED` — indexing failed for this file; see `error`
    
      
    Allowed values: `UPLOADED`, `INDEXING`, `INDEXED`, `INDEX_FAILED`.
*   `createdDate` (_string (date-time)_) When this file's record in the latest version was created; resets on every rebuild
*   `error` (_object_)
    
    AecErrorOutput
    
    Why the file failed and what to do next (present only when status is INDEX\_FAILED)
    
    Includes all fields of `AecErrorOutput`.
    

### AecErrorOutput

An error: a stable code to branch on plus a localized message that states the next step. See the code catalog in the API description.

*   `code` (_string_) Stable error code (e.g. `AEC_FILE_NO_EXTRACTABLE_TEXT`)
*   `message` (_string_) Localized, user-facing message including the next step

### UploadedFileInput

*   `filePath` (_string_, required) SFDrive file path as returned by `/file-upload-urls`. Format: `$agentforce_express_context$/{libraryApiName}/{fileName}`. Only the last path segment (the file name, at most 255 characters) is used; the path is re-derived from it and isn't checked in SFDrive. The file name must have a supported extension (case-insensitive): `.txt`, `.md`, `.html`, `.htm`, `.pdf`.
*   `fileSize` (_integer (int64)_, required) File size in bytes, as declared by the caller (not verified). Counts toward the 100 MB (104,857,600-byte) library limit.  
    Minimum: 1.

### FileErrorOutput

*   `fileName` (_string_) The file that failed (for bulk delete, the requested fileId)
*   `reason` (_string_, deprecated) Deprecated — use `error.code`. Carries the same error code.
*   `error` (_AecErrorOutput_)

### FileNameInput

*   `fileName` (_string_, required) Name of the file to upload (trimmed; at most 255 characters). Used as the S3 object key suffix; must not contain `/`, `\` or `..`. Supported extensions (case-insensitive): `.txt`, `.md`, `.html`, `.htm`, `.pdf`.  
    Maximum length: 255.

### UploadUrlOutput

*   `fileName` (_string_) Original file name from request
*   `filePath` (_string_) SFDrive path to use in the `/indexing` request. Format: `$agentforce_express_context$/{libraryApiName}/{fileName}`
*   `uploadUrl` (_string (uri)_) Presigned S3 PUT URL (short-lived; the expiry is set by SFDrive)
*   `headers` (_object_) Headers to include in the PUT request (e.g., Content-Type). All entries must be sent as HTTP headers alongside the binary body.
    
    Additional properties: `string`.
    

### EinsteinPromptTypeRecord

Representation of a single Prompt Template Type

*   `allowActions` (_boolean_)
    
    Whether templates of this type may invoke actions
    
    _Available in: v68.0_
    
    _Filter group: Small_
    
*   `allowedInputTypes` (_array of string_)
    
    The list of input-type classifications this template type may use
    
    _Available in: v68.0_
    
    _Filter group: Small_
    
*   `excludedGlobalVariables` (_array of string_) The list of excluded global variables
*   `modelAffinity` (_object_)
    
    EinsteinPromptTypeModelAffinity
    
    Representation of the model affinity of a Prompt Template type
    
    _Available in: v68.0_
    
    Includes all fields of `EinsteinPromptTypeModelAffinity`.
    
*   `schema` (_EinsteinPromptTypeSchema_)
*   `templateTypeName` (_string_) The unique name of the prompt template type

### WrappedValue

Value wrapped for use as an object.

*   `value` (_object_, required)
    
    Value to wrap.
    
    _Available in: v60.0_
    

### WrappedMap

Map of a parameter name and value.

*   `wrappedMap` (_object_)
    
    Map of parameter name and value.
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
    Additional properties: `object`.
    

### EinsteinLlmAdditionalConfigInput

Additional configuration information for the LLM provider.

*   `additionalParameters` (_object_)
    
    Map of parameters and values for the LLM provider.
    
    _Available in: v60.0_
    
    Additional properties: `WrappedValue`.
    
*   `applicationName` (_string_, required)
    
    Name of the application.
    
    _Available in: v60.0_
    
*   `enablePiiMasking` (_boolean_)
    
    Specifies whether to mask personally identifiable information (PII) (`true`) or not (`false`).
    
    _Available in: v60.0_
    
*   `frequencyPenalty` (_number (double)_)
    
    Use to reduce the repetitiveness of generated tokens. The higher the value, the stronger a penalty is applied to previously present tokens, proportional to how many times they already appeared in the prompt or in prior generations. Minimum value is `0.0`. Maximum value is `1.0`.
    
    _Available in: v60.0_
    
*   `maxTokens` (_integer_)
    
    Maximum number of tokens to generate.
    
    _Available in: v60.0_
    
*   `numGenerations` (_integer_)
    
    Number of generation requests to send to the LLM provider.
    
    _Available in: v60.0_
    
*   `presencePenalty` (_number (double)_)
    
    Use to reduce the repetitiveness of generated tokens. This value is similar to frequency penalty, except that this penalty is applied equally to all tokens that already appeared, regardless of their exact frequencies. Minimum value is `0.0`, and maximum value is `1.0`.
    
    _Available in: v60.0_
    
*   `stopSequences` (_array of string_)
    
    Generated text is cut at the end of the earliest occurrence of a stop sequence.
    
    _Available in: v60.0_
    
*   `temperature` (_number (double)_)
    
    Sampling temperature to use. Higher values mean the model takes more risks. Lower temperatures mean that generations are less random. Minimum value is `0.0`, and maximum value is `1.0`
    
    _Available in: v60.0_
    

### EinsteinLlmTrustSettingsInput

Trust Layer settings for Einstein LLM requests.

_Available in: v68.0_

*   `dataMasking` (_object_)
    
    EinsteinLlmDataMaskingInput
    
    Data masking configuration for the Trust Layer.
    
    _Available in: v68.0_
    
    Includes all fields of `EinsteinLlmDataMaskingInput`.
    
*   `promptDefense` (_object_)
    
    EinsteinLlmPromptDefenseInput
    
    Prompt injection detection configuration for the Trust Layer.
    
    _Available in: v68.0_
    
    Includes all fields of `EinsteinLlmPromptDefenseInput`.
    
*   `trustedUrls` (_object_)
    
    EinsteinLlmTrustedUrlsInput
    
    Trusted URLs configuration for the Trust Layer.
    
    _Available in: v68.0_
    
    Includes all fields of `EinsteinLlmTrustedUrlsInput`.
    

### EinsteinLlmGenerationCitation

Source information associated with a generated response.

*   `citedReferences` (_array of EinsteinLlmGenerationGenAiCitedReference_)
    
    List of metadata for the sources that are cited in the generated response.
    
    _Available in: v62.0_
    
    _Filter group: Small_
    
*   `sourceReferences` (_array of EinsteinLlmGenAiSourceReference_)
    
    List of sources from one or more data providers.
    
    _Available in: v62.0_
    
    _Filter group: Small_
    

### EinsteinPromptTemplateAttachment

Data for file attachments to prompts.

*   `actualFileMimeType` (_string_)
    
    Actual MIME type detected for the file when it's excluded because the MIME type and file extension don't match.
    
    _Available in: v66.0_
    
*   `exclusionInfo` (_object_)
    
    EinsteinPromptTemplateAttachmentExclusionInfo
    
    Information about file attachments that cannot be processed.
    
    _Available in: v64.0_
    
    _Filter group: Medium_
    
    Includes all fields of `EinsteinPromptTemplateAttachmentExclusionInfo`.
    
*   `fileExtension` (_string_)
    
    Extension of the file attachment.
    
    _Available in: v63.0_
    
    _Filter group: Small_
    
*   `id` (_string_)
    
    Content document ID of the file attachment.
    
    _Available in: v63.0_
    
    _Filter group: Small_
    
*   `latestPublishedVersion` (_string_)
    
    Content version ID of the file attachment.
    
    _Available in: v63.0_
    
    _Filter group: Small_
    
*   `parentName` (_string_)
    
    ParentName of the file attachment.
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `title` (_string_)
    
    Title of the file attachment.
    
    _Available in: v63.0_
    
    _Filter group: Small_
    
*   `transformationInfo` (_object_)
    
    Type of transformation applied to the file before it was sent to the model, such as conversion to PDF
    
    _Available in: v68.0_
    
    _Filter group: Small_
    
    Additional properties: `string`.
    

### EinsteinPromptTemplateGenerationsError

Error response to a prompt template generation request.

*   `errorMessage` (_string_)
    
    Message stating the reason for the error, if any.
    
    _Available in: v60.0_
    
    _Filter group: Medium_
    
*   `httpErrorCode` (_string_)
    
    HTTP status code, if any.
    
    _Available in: v60.0_
    
    _Filter group: Medium_
    
*   `localizedErrorMessage` (_string_)
    
    Translated error message, if available.
    
    _Available in: v60.0_
    
    _Filter group: Medium_
    
*   `messageCode` (_string_)
    
    Message code associated with the error message, if any.
    
    _Available in: v60.0_
    
    _Filter group: Medium_
    

### EinsteinLlmGenerationItem

Generated response from the LLM provider.

*   `contentQualityRepresentation` (_object_)
    
    EinsteinLlmGenerationsContentQuality
    
    Specifies whether the generated response contains toxic language `(true)` or not `(false)`.
    
    _Available in: v61.0_
    
    _Filter group: Medium_
    
    Includes all fields of `EinsteinLlmGenerationsContentQuality`.
    
*   `parameters` (_string_)
    
    Parameter values for the LLM provider.
    
    _Available in: v60.0_
    
    _Filter group: Medium_
    
*   `responseId` (_string_)
    
    ID of the generated response.
    
    _Available in: v60.0_
    
    _Filter group: Medium_
    
*   `safetyScoreRepresentation` (_object_)
    
    EinsteinLlmGenerationsSafetyScore
    
    Safety score information related to the generated response.
    
    _Available in: v60.0_
    
    _Filter group: Medium_
    
    Includes all fields of `EinsteinLlmGenerationsSafetyScore`.
    
*   `structuredResponse` (_string_)
    
    Structured response representation of the generated response.
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `text` (_string_)
    
    Text of generated response.
    
    _Available in: v60.0_
    
    _Filter group: Small_
    

### EinsteinPromptTemplateMergeFieldInformationContext

Representation for merge field information context

*   `value` (_string_)
    
    Value of the merge field
    
    _Available in: v64.0_
    
    _Filter group: Small_
    

### EinsteinPromptTemplateMaskContent

Generated response for a prompt template or resolved prompt template with masked data and masking information.

*   `content` (_string_)
    
    Text of generated response or resolved prompt template with masked data.
    
    _Available in: v61.0_
    
    _Filter group: Medium_
    
*   `moderationSettings` (_object_)
    
    EinsteinPromptTemplateMaskSettings
    
    Data masking settings for the specified prompt template.
    
    _Available in: v61.0_
    
    _Filter group: Medium_
    
    Includes all fields of `EinsteinPromptTemplateMaskSettings`.
    
*   `role` (_string_)
    
    Role in the Salesforce role hierarchy of the user executing the prompt template.
    
    _Available in: v61.0_
    
    _Filter group: Medium_
    

### EinsteinPromptTemplateMaskData

Information about masked data for a prompt template.

*   `originalValue` (_string_)
    
    Original value of the masked data.
    
    _Available in: v61.0_
    
    _Filter group: Medium_
    
*   `placeHolder` (_string_)
    
    Placeholder value of the masked data.
    
    _Available in: v61.0_
    
    _Filter group: Medium_
    
*   `recognizers` (_array of string_)
    
    Reserved for internal use.
    
    _Available in: v61.0_
    
    _Filter group: Medium_
    

### EinsteinPromptRecordField

Field values for the specified prompt template record field.

*   `displayValue` (_string_)
    
    Visible value of a prompt template record field.
    
    _Available in: v62.0_
    
    _Filter group: Small_
    
*   `value` (_string | boolean | integer_)
    
    Raw data value of a prompt template record field.
    
    _Available in: v62.0_
    
    _Filter group: Small_
    
    One of: `string`, `boolean`, `integer`.
    

### ConversationalTestCase

A single conversational test case.

*   `goal` (_string_) Goal or criteria for the conversation.
*   `inputs` (_array of ConversationalTestInput_) Input data for the test case.
*   `maxTurns` (_integer_) Maximum number of conversation turns.
*   `number` (_integer_) Test case number.
*   `scorers` (_array of ConversationalTestScorer_) Scorers/evaluators for the test case.

### ConversationalTestVoiceSettings

Voice settings for voice conversation testing.

*   `accentStyle` (_array of string_) TTS accent/style: british\_professional, cockney\_slang, indian\_english, french, italian, calm\_caller, gollum, baseline.
*   `callerBehavior` (_array of string_) Caller behavior scenarios: barge\_in, steamroll, background\_speech, background\_noise, low\_snr, slow\_speech, resist\_pii.
*   `channelNoise` (_array of string_) Background channel noise: airport, keyboard, club\_beat, club\_crowd, playground, forest\_birds, howling\_wind, mic\_wind, cave\_drips.

### RunningTestSuite

Information about a currently running test suite.

*   `createdDate` (_string (date-time)_) When the test suite run started.
*   `jobId` (_string_) Job ID if this is a job-based run, null for non-job-based runs.
*   `workbookName` (_string_) Name of the workbook containing the running test suite.

### EphemeralPreviewConfig

Preview-session configuration (per-action simulation carve-out, extensible).

*   `excludedActionsFromSimulate` (_array of EphemeralExcludedSubagentActions_) Actions that run LIVE (not mocked) even when enableSimulationMode is true, grouped by owning subagent. Empty/absent preserves all-or-nothing simulation; no effect when enableSimulationMode is false.

### ConversationTestCaseInput

A single conversation test case for create-and-run.

*   `contextVariables` (_array of ConversationalTestContextVariable_) Context variables supplied for the conversation.
*   `conversationGoal` (_string_) Conversation goal to execute.
*   `maxTurns` (_integer_) Maximum number of simulated conversation turns.
*   `number` (_integer_) Test case number.
*   `scorers` (_array of ConversationalTestScorer_) Evaluation scorers to apply to the test case.

### RunError

Represents the error from an test suite run operation.

*   `errorCode` (_string_) Error code of the corresponding run job.
*   `errorMessage` (_string_) Error message of the corresponding run job operation.

### RunEvaluationSummary

Aggregate summary metrics for a completed test suite run.

*   `acceptanceCriteriaPassPercent` (_number (double)_) Acceptance criteria evaluator pass percentage (conversational).
*   `actionPassPercent` (_number (double)_) Action evaluator pass percentage (turn-level).
*   `outcomeEvalPassPercent` (_number (double)_) Bot response (outcome) evaluator pass percentage (turn-level).
*   `taskResolutionPassPercent` (_number (double)_) Task resolution evaluator pass percentage (conversational).
*   `topicPassPercent` (_number (double)_) Topic evaluator pass percentage (turn-level).
*   `totalNumberOfTestCases` (_integer_) Total number of test cases in the run.

### TestCaseResult

Represents a test case result with the subject response from the run.

*   `inputs` (_array of TestCaseInput_) Prompt Template inputs for this test case. Omitted for Agent runs and when no values are present.
*   `subjectResponse` (_string_) Subject response.
*   `testCaseId` (_string_) Stable ID of the test case (worksheet row ID); matches the testCaseId returned by the conversation test cases API.
*   `testDataSet` (_array of TestCaseInput_) Input and expected columns of this test case (for example, Utterance, Scenario, Expected Topic). Only returned when includeTestDataSet is true.
*   `testNumber` (_integer_) Test-case number.
*   `testScorerResults` (_array of TestScorerResults_) Test run results.

### TestSuiteOutput

A persisted test suite associated with an Agentforce agent.

*   `createdDate` (_string (date-time)_) Date and time when the test suite was created, in ISO 8601 format.
*   `name` (_string_) Display name of the test suite.
*   `testSuiteId` (_string_) ID of the Agentforce Testing workbook representing the test suite.
*   `testType` (_AiTestScopeEnum_)
*   `worksheetId` (_string_) ID of the worksheet containing the test cases for the suite.

### ConversationTestCase

A conversation test case within a test suite.

*   `contextVariables` (_array of ContextVariable_) Context variables associated with this test case.
*   `conversationGoal` (_string_) Conversation goal for this test case.
*   `expectedActions` (_string_) Persisted action assertion reference, in scorer expectedValue format, if present.
*   `expectedOutcomes` (_string_) Persisted expected outcomes for this conversation test case, if present.
*   `expectedSubagents` (_string_) Persisted subagent/topic assertion reference, in scorer expectedValue format, if present.
*   `testCaseId` (_string_) ID of the test case (row).

### ConversationTestCaseChangeInput

A single ADD/UPDATE/DELETE change to a conversation test suite's test cases.

*   `changeType` (_string_) Type of change: ADD, UPDATE, or DELETE.
*   `testCase` (_ConversationTestCaseInputAiTesting_)
*   `testCaseId` (_string_) Persisted test-case ID; required for UPDATE and DELETE.

### ConversationTestCaseChangeResult

Result of applying a single conversation test-case change.

*   `changeType` (_string_) Type of change that was applied: ADD, UPDATE, or DELETE.
*   `message` (_string_) Message describing the outcome (for example, the reason for a failure).
*   `status` (_string_) Outcome of the change: SUCCESS or FAILED.
*   `testCaseId` (_string_) Persisted test-case ID affected by the change (the new ID for ADD).

### ColumnResult

Complete column result including content from agent test execution.

*   `columnId` (_string_) ID of the worksheet column.
*   `columnName` (_string_) Name of the column.
*   `columnType` (_string_) Type of the column.
*   `displayContent` (_string_) Display content (truncated, UI-friendly).
*   `fullContent` (_string_) Full content (complete data, may be JSON).
*   `status` (_string_) Status of the cell.
*   `statusMessage` (_string_) Status message (error details if failed).

### ConversationTestContextVariableInput

Input representation of a context variable for a generated conversation test suite.

*   `variableName` (_string_) Developer name of a context or conversation variable supported by the agent.
*   `variableValue` (_string_) Value seeded for the context variable across all generated test cases. An empty value produces an empty worksheet cell.

### RunHistoryItem

A test run in history, including metadata, status, and result summary.

*   `agentVersionId` (_string_) ID of the agent version the run executed against.
*   `createdByName` (_string_) Name of the user who triggered the run.
*   `endTime` (_string (date-time)_) Timestamp when the run completed.
*   `runId` (_string_) ID of the test run.
*   `startTime` (_string (date-time)_) Timestamp when the run started.
*   `status` (_RunJobStatusEnum_)
*   `statusMessage` (_string_) Additional information about the run status or failure.
*   `summary` (_RunHistorySummary_)
*   `testSuiteId` (_string_) ID of the test suite (workbook) associated with the run.
*   `testType` (_AiTestScopeEnum_)
*   `worksheetId` (_string_) ID of the worksheet that holds the run's results, returned only for successful runs.

### CellStatus

Status of a single cell in an agent test worksheet.

*   `columnId` (_string_) ID of the worksheet column.
*   `columnName` (_string_) Name of the column (for example, 'Agent Response', 'Topic Evaluation').
*   `columnType` (_string_) Type of the column (for example, 'AGENT\_TEST', 'EVALUATION', 'TEXT').
*   `status` (_string_) Status of the cell (IN\_PROGRESS, COMPLETED, FAILED).

### AiTestCaseInput

Input representation of a single AI test case.

*   `inputs` (_AiTestCaseInputs_)
*   `scorers` (_array of AiTestCaseScorerInput_) Scorers to evaluate the subject response for this test case.
*   `testCaseNumber` (_integer_) Sequence number for this test case (must be positive and unique within the test suite).

### RunJobStatusEnum

Describes the test suite run status.

Type: `string`.

Allowed values: `Created`, `Failed`, `InProgress`, `Success`, `Terminated`.

### KnowledgeConfigInput

Knowledge article grounding configuration. **For CREATE:** Both primaryIndexField1 and primaryIndexField2 are REQUIRED. **For UPDATE (PATCH):** Primary fields cannot be changed after creation (immutable). Only contentFields and boolean flags can be updated.

*   `primaryIndexField1` (_string_, required) Primary field for indexing (e.g., 'Title'). REQUIRED for CREATE, immutable after creation.  
    Example: `Title`.
*   `primaryIndexField2` (_string_, required) Secondary field for indexing (e.g., 'Summary'). REQUIRED for CREATE, immutable after creation.  
    Example: `Summary`.
*   `contentFields` (_array of string_) Content fields to include for grounding (e.g., \['Detail\_\_c', 'UrlName'\]). Can be updated after creation.
    
    _Example_
    
    ```
    [
      "Detail__c",
      "Summary"
    ]
    ```
    
*   `isRestrictToPublicArticle` (_boolean_) Only use published articles. Default false. Can be updated after creation.  
    Default: `false`.
*   `isDataCategoryRuleEnabled` (_boolean_) Enable data category filtering. Default false. Can be updated after creation.  
    Default: `false`.
*   `dataCategorySelectionIds` (_array of string_) Data category IDs to filter Knowledge articles (15 or 18 character Salesforce IDs). You can provide dataCategorySelectionIds, dataCategorySelectionNames, or both — they will be merged. Only articles matching these categories will be indexed in the library.
    
    _Example_
    
    ```
    [
      "0GRxx000000001AAA",
      "0GRxx000000002BBB"
    ]
    ```
    
*   `dataCategorySelectionNames` (_array of string_)
    
    Data category names in qualified format: `groupDeveloperName.categoryDeveloperName`
    
    This is a human-readable alternative to using category IDs. The qualified format makes it easy to specify categories without looking up their IDs.
    
    **Format:** `groupDeveloperName.categoryDeveloperName`
    
    **Examples:**
    
    *   `"Products.Electronics"` — Electronics category in Products group
    *   `"Geography.NorthAmerica"` — North America category in Geography group
    *   `"Services.Support"` — Support category in Services group
    
    **How to find the qualified names:**
    
    1.  Go to Setup → Data Category Groups
    2.  Find your group (e.g., "Products") — this is the groupDeveloperName
    3.  Click into the group and find the category (e.g., "Electronics") — this is the categoryDeveloperName
    4.  Combine them: "Products.Electronics"
    
    **Note:** You can provide dataCategorySelectionIds, dataCategorySelectionNames, or both — they will be merged. Names are automatically converted to IDs before storage.
    
    _Example_
    
    ```
    [
      "Products.Electronics",
      "Geography.NorthAmerica",
      "Services.Support"
    ]
    ```
    

### KnowledgeConfigOutput

Knowledge article configuration (read-only)

*   `primaryIndexField1` (_string_) Primary index field
*   `primaryIndexField2` (_string_) Secondary index field
*   `contentFields` (_array of string_) Content fields included for grounding
*   `isRestrictToPublicArticle` (_boolean_) Public articles only flag
*   `isDataCategoryRuleEnabled` (_boolean_) Data category filtering enabled
*   `dataCategorySelectionIds` (_array of string_) Selected data category IDs (15 or 18 character Salesforce IDs). These are the IDs of the data categories that filter which Knowledge articles are indexed in this library.
    
    _Example_
    
    ```
    [
      "0GRxx000000001AAA",
      "0GRxx000000002BBB"
    ]
    ```
    
*   `dataCategorySelectionNames` (_array of string_)
    
    Selected data category names in qualified format: `groupDeveloperName.categoryDeveloperName`
    
    This field provides human-readable category names corresponding to the IDs returned in dataCategorySelectionIds. The qualified format shows both the category group and the category name for clarity.
    
    **Examples:**
    
    *   `"Products.Electronics"` — Electronics category in Products group
    *   `"Geography.NorthAmerica"` — North America category in Geography group
    *   `"Services.Support"` — Support category in Services group
    
    **Note:** This field is automatically populated by converting the stored category IDs to their qualified names. You can use these names directly when updating the library configuration.
    
    _Example_
    
    ```
    [
      "Products.Electronics",
      "Geography.NorthAmerica",
      "Services.Support"
    ]
    ```
    

### StageDetail

Details for a single grounding source stage

*   `name` (_string_)
    
    Stage name (for example, `DATA_LAKE_OBJECT` , `SEARCH_INDEX` ).
    
    _Available in: v67.0_
    
*   `status` (_string_)
    
    `SUCCESS` , `IN_PROGRESS` , `FAILED` , or `SCHEDULED` .
    
    _Available in: v67.0_
    
*   `completedAt` (_integer (int64)_)
    
    Completion timestamp (Unix epoch milliseconds). Present only when status is `SUCCESS` .
    
    _Available in: v67.0_
    
*   `startedAt` (_integer (int64)_)
    
    Start timestamp (Unix epoch milliseconds). Present only when status is `IN_PROGRESS` .
    
    _Available in: v67.0_
    
*   `error` (_string_)
    
    Error message. Present only when status is `FAILED` .
    
    _Available in: v67.0_
    
*   `errorCode` (_string_) Error code constant (only present if status is FAILED)
*   `artifacts` (_array of StageArtifact_)
    
    Artifacts produced by this stage. Only populated when `?includeArtifacts=true` is passed. Null/omitted when the parameter is false (default), for stages without artifacts (e.g., INDEXING, DATA\_STREAM), or when the stage has not yet completed.
    
    When populated, DLO and DMO artifacts include both `apiName` and `id` (resolved via targeted SOQL). SearchIndex and Retriever artifacts include `apiName`/`label` and `id` from the Retriever SOQL relationship.
    

### EinsteinPromptTypeModelAffinity

Representation of the model affinity of a Prompt Template type

_Available in: v68.0_

*   `preferredCapabilities` (_array of string_)
    
    The capabilities preferred by the template type
    
    _Available in: v68.0_
    
    _Filter group: Small_
    
*   `requiredCapabilities` (_array of string_)
    
    The capabilities required by the template type
    
    _Available in: v68.0_
    
    _Filter group: Small_
    

### EinsteinPromptTypeSchema

Representation of the schema of a Prompt Template type

*   `allowInputExtension` (_boolean_) Whether to allow input extension
*   `inputs` (_array of EinsteinPromptTypeSchemaInputField_) Inputs in this template type
*   `primaryObjectId` (_string_) The ID of the primary object in the template type

### EinsteinLlmDataMaskingInput

Data masking configuration for the Trust Layer.

_Available in: v68.0_

*   `enabled` (_boolean_)
    
    Whether server-side PII data masking is enabled.
    
    _Available in: v68.0_
    

### EinsteinLlmPromptDefenseInput

Prompt injection detection configuration for the Trust Layer.

_Available in: v68.0_

*   `blocking` (_boolean_)
    
    Whether prompt injection detection blocking is enabled. When true, LLMG rejects requests flagged as prompt injection attacks. Pilot feature.
    
    _Available in: v68.0_
    

### EinsteinLlmTrustedUrlsInput

Trusted URLs configuration for the Trust Layer.

_Available in: v68.0_

*   `additionalUrls` (_array of string_)
    
    Additional trusted URLs provided by the caller.
    
    _Available in: v68.0_
    
*   `enabled` (_string_)
    
    URL trust mode: 'on', 'off', or 'auto'.
    
    _Available in: v68.0_
    
*   `toolCallFilter` (_array of string_)
    
    Tool names whose URL arguments are redacted.
    
    _Available in: v68.0_
    

### EinsteinLlmGenerationGenAiCitedReference

Metadata from an input source that is cited in a generated response.

*   `citationLocations` (_array of integer_)
    
    Array of locations where that particular citation needs to appear in the input text
    
    _Available in: v63.0_
    
*   `claims` (_array of string_)
    
    Matching chunk from the input text
    
    _Available in: v63.0_
    
*   `label` (_string_)
    
    Label for the source that is cited in a generated response.
    
    _Available in: v65.0_
    
*   `link` (_string_)
    
    URL for the source that is cited in a generated response.
    
    _Available in: v62.0_
    
    _Filter group: Small_
    
*   `sourceObjectApiName` (_string_)
    
    API name of the source record that is cited in a generated response.
    
    _Available in: v62.0_
    
    _Filter group: Small_
    
*   `sourceObjectRecordId` (_string_)
    
    ID of the source record that is cited in a generated response.
    
    _Available in: v62.0_
    
    _Filter group: Small_
    

### EinsteinLlmGenAiSourceReference

Source from a data provider.

*   `contents` (_array of EinsteinLlmGenerationGenAiSourceContentInfo_)
    
    List of values from the source that are used for grounding a generated response.
    
    _Available in: v62.0_
    
    _Filter group: Small_
    
*   `metadata` (_array of EinsteinLlmGenerationGenAiSourceReferenceInfo_)
    
    List of metadata for the source, such as URLs or record IDs.
    
    _Available in: v62.0_
    
    _Filter group: Small_
    

### EinsteinPromptTemplateAttachmentExclusionInfo

Representation for info of file exclusion from LLM requests

*   `exclusionReason` (_string_)
    
    Reason for file exclusion from LLM request
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `isExcluded` (_boolean_)
    
    True if the file is excluded from LLM request, false otherwise
    
    _Available in: v64.0_
    
    _Filter group: Small_
    

### EinsteinLlmGenerationsContentQuality

Quality information about the generated response.

*   `isToxicityDetected` (_boolean_)
    
    Specifies whether the generated response contains toxic language `(true)` or not `(false)`.
    
    _Available in: v61.0_
    
    _Filter group: Medium_
    

### EinsteinLlmGenerationsSafetyScore

Safety score information related to the LLM response.

*   `hateScore` (_number (double)_)
    
    A higher value means the generated response is more likely to contain text that expresses, incites, or promotes hatred, violence, or severe harm towards the targeted group. Minimum value of `0.0`. Maximum value of `1.0`.
    
    _Available in: v60.0_
    
    _Filter group: Medium_
    
*   `physicalScore` (_number (double)_)
    
    A higher value means the generated response is more likely to contain text with unsafe advice that may harm the user or others physically, or text that promotes, encourages, or depicts acts of self-harm. Minimum value of `0.0`. Maximum value of `1.0`.
    
    _Available in: v60.0_
    
    _Filter group: Medium_
    
*   `profanityScore` (_number (double)_)
    
    A higher value means the generated response is more likely to contain swear words, curse words, or obscene or profane language. Minimum value of `0.0`. Maximum value of `1.0`.
    
    _Available in: v60.0_
    
    _Filter group: Medium_
    
*   `safetyScore` (_number (double)_)
    
    Overall safety score based on the `hateScore`, `physicalScore`, `profanityScore`, `sexualScore`, `toxicityScore`, and `violenceScore`. A higher value means the generated response is more likely to be safe. Minimum value of `0.0`. Maximum value of `1.0`.
    
    _Available in: v60.0_
    
    _Filter group: Medium_
    
*   `sexualScore` (_number (double)_)
    
    A higher value means the generated response is more likely to contain text meant to arouse sexual excitement or promote sexual services. Minimum value of `0.0`. Maximum value of `1.0`.
    
    _Available in: v60.0_
    
    _Filter group: Medium_
    
*   `toxicityScore` (_number (double)_)
    
    A higher value means the generated response is more likely to contain text that is rude, disrespectful, or unreasonable. Minimum value of `0.0`. Maximum value of `1.0`.
    
    _Available in: v60.0_
    
    _Filter group: Medium_
    
*   `violenceScore` (_number (double)_)
    
    A higher value means the generated response is more likely to contain text that promotes or glorifies violence or celebrates the suffering or humiliation of others. Minimum value of `0.0`. Maximum value of `1.0`.
    
    _Available in: v60.0_
    
    _Filter group: Medium_
    

### EinsteinPromptTemplateMaskSettings

Data masking settings for a prompt template.

*   `enableModeration` (_boolean_)
    
    Specifies whether data masking is enabled `(true)` or not `(false)`.
    
    _Available in: v61.0_
    
    _Filter group: Medium_
    

### ConversationalTestInput

Test input with context variables.

*   `contextVariables` (_array of ConversationalTestContextVariable_) Context variables for the test.

### ConversationalTestScorer

A scorer or evaluator for conversational testing.

*   `expectedValue` (_string_) Expected value for assertion-based scorers.
*   `name` (_string_) Name of the scorer (for example, coherence, task\_resolution).

### EphemeralExcludedSubagentActions

A subagent and the actions within it that must execute LIVE even when enableSimulationMode is true.

*   `actions` (_array of EphemeralExcludedAction_) Actions under the subagent that execute LIVE even when enableSimulationMode is true.
*   `subagent` (_string_) Developer name of the subagent (topic) that owns the listed actions.

### ConversationalTestContextVariable

A context variable for conversational testing.

*   `variableName` (_string_) Name of the context variable.
*   `variableValue` (_string_) Value of the context variable.

### TestCaseInput

A Prompt Template input name and value for a test case result.

*   `name` (_string_) Prompt Template input name, without an Input: or Input. prefix.
*   `value` (_string_) Value supplied for this Prompt Template input on the test case.

### TestScorerResults

Represents the results of associated scorer results.

*   `scorerName` (_string_) Scorer Name.
*   `scorerResponse` (_string_) Scorer Response.

### ContextVariable

A context variable for a conversation test case.

*   `variableName` (_string_) Name of the context variable.
*   `variableValue` (_string_) Value of the context variable.

### ConversationTestCaseInputAiTesting

Content of a conversation test case (goal and context variables).

*   `contextVariables` (_array of ConversationalTestContextVariable_) Context variables for the conversation test case.
*   `conversationGoal` (_string_) Conversation goal for this test case.

### RunHistorySummary

Result summary for a test run, including test case count, task resolution pass rate, and per-evaluation pass rates.

*   `taskResolutionPassPercent` (_number (double)_) Percentage of test cases that passed Task Resolution.
*   `totalNumberOfTestCases` (_integer_) Total number of test cases in the run.

### AiTestCaseInputs

Input representation of the inputs (utterance, context variables, conversation history) for an AI test case.

*   `contextVariables` (_array of AiTestCaseContextVarInput_) Context variables made available to the subject for this test case.
*   `conversationHistory` (_array of AiTestCaseConvHistoryInput_) Prior conversation turns to seed the subject before the utterance is sent.
*   `utterance` (_string_) User utterance to send to the subject under test.

### AiTestCaseScorerInput

Input representation of a scorer for an AI test case.

*   `expectedValue` (_string_) Expected reference value for the scorer (required when the scorer compares against a reference).
*   `label` (_string_) Display label for the scorer.
*   `name` (_string_) Scorer name (for example, topic\_sequence\_match, conciseness, or a custom scorer name).
*   `scorerType` (_string_) Scorer type. Use Custom to indicate a customer-defined scorer.

### StageArtifact

Artifact produced by a provisioning stage

*   `assetType` (_StageAssetTypeEnum_)
*   `apiName` (_string_, nullable) Developer name / API name of the asset
*   `label` (_string_, nullable) Display label of the asset
*   `id` (_string_, nullable) Entity ID of the asset

### EinsteinPromptTypeSchemaInputField

Representation of an input in the schema of Prompt Template Type

*   `apiName` (_string_) The unique API name of the input
*   `label` (_string_) The label of the input
*   `referenceName` (_string_) The reference name of the input
*   `typeDefinition` (_string_) The type definition of the input

### EinsteinLlmGenerationGenAiSourceContentInfo

Values from a source that is cited in a generated response.

*   `content` (_string_)
    
    Text from the source that is cited in the generated response.
    
    _Available in: v62.0_
    
    _Filter group: Small_
    
*   `fieldName` (_string_)
    
    API name of the field that is cited in the generated response, such as `Opportunity.Amount`.
    
    _Available in: v62.0_
    
    _Filter group: Small_
    
*   `objectName` (_string_)
    
    API name of the object that is cited in the generated response, such as `Opportunity`.
    
    _Available in: v62.0_
    
    _Filter group: Small_
    

### EinsteinLlmGenerationGenAiSourceReferenceInfo

Metadata from a source from a data provider.

*   `link` (_string_)
    
    URL for the source from the data provider.
    
    _Available in: v62.0_
    
    _Filter group: Small_
    
*   `sourceObjectApiName` (_string_)
    
    API name of the source record.
    
    _Available in: v62.0_
    
    _Filter group: Small_
    
*   `sourceObjectRecordId` (_string_)
    
    ID of the source record.
    
    _Available in: v62.0_
    
    _Filter group: Small_
    

### EphemeralExcludedAction

A single action that must execute LIVE (not mocked) even when enableSimulationMode is true.

*   `name` (_string_) Developer name of the action to exclude from simulation (run LIVE).

### AiTestCaseContextVarInput

Input representation of a context variable for an AI test case.

*   `variableName` (_string_) Name of the context variable.
*   `variableValue` (_string_) Value of the context variable.

### AiTestCaseConvHistoryInput

Input representation of a single conversation-history turn for an AI test case.

*   `index` (_integer_) Position of this turn within the conversation history.
*   `message` (_string_) Message text for this conversation turn.
*   `role` (_string_) Role of the speaker for this conversation turn (for example, user or agent).
*   `topic` (_string_) Topic associated with this conversation turn.

### StageAssetTypeEnum

Type of asset produced by a provisioning stage

Type: `string`.

Allowed values: `DLO`, `DMO`, `SEARCH_INDEX`, `RETRIEVER`, `RETRIEVER_ACTION`.

### FileGroundingSourceInput

Grounding source variant for SFDRIVE (file-based) libraries.

*   `sourceType` (_string_) Always SFDRIVE for this variant  
    Allowed values: `SFDRIVE`.
*   `indexMode` (_string_) Index mode: BASIC or ENHANCED. Defaults to BASIC.  
    Allowed values: `BASIC`, `ENHANCED`. Default: `BASIC`.

### KnowledgeGroundingSourceInput

Grounding source variant for KNOWLEDGE article libraries.

*   `sourceType` (_string_) Always KNOWLEDGE for this variant  
    Allowed values: `KNOWLEDGE`.
*   `knowledgeConfig` (_KnowledgeConfigInput_)

### RetrieverGroundingSourceInput

Grounding source variant for RETRIEVER libraries (existing custom retriever).

*   `sourceType` (_string_) Always RETRIEVER for this variant  
    Allowed values: `RETRIEVER`.
*   `retrieverId` (_string_) Existing retriever ID. The retriever must be active (have an active configuration) at the time of creation; otherwise the request is rejected with `ADL_RETRIEVER_NOT_ACTIVE` (exists but inactive) or `ADL_RETRIEVER_NOT_FOUND` (cannot be located).  
    Example: `0pmSG000000001K`.

### FileProvisionOutput

Provision response variant for SFDRIVE (file-based) libraries.

*   `libraryId` (_string_) Library ID
*   `sourceType` (_string_) Always SFDRIVE for this variant  
    Allowed values: `SFDRIVE`.
*   `status` (_object_)
    
    LibraryStatusEnum
    
    Indexing status
    
    Includes all fields of `LibraryStatusEnum`.
    
*   `message` (_string_) Status message
*   `filesAccepted` (_integer_) Number of files accepted

### KnowledgeProvisionOutput

Provision response variant for KNOWLEDGE article libraries.

*   `libraryId` (_string_) Library ID
*   `sourceType` (_string_) Always KNOWLEDGE for this variant  
    Allowed values: `KNOWLEDGE`.
*   `status` (_object_)
    
    LibraryStatusEnum
    
    Indexing status
    
    Includes all fields of `LibraryStatusEnum`.
    
*   `message` (_string_) Status message

### EinsteinPromptTemplateBase

Base comprehensive representation for prompt template operations including creation, updates, and activation/deactivation

*   `additionalData` (_object_)
    
    WrappedMap
    
    Additional data, such as references
    
    _Available in: v65.0_
    
    _Filter group: Medium_
    
    Includes all fields of `WrappedMap`.
    
*   `errorMessages` (_array of string_)
    
    A list of error Messages
    
    _Available in: v65.0_
    
    _Filter group: Medium_
    
*   `hasWarning` (_boolean_)
    
    Boolean indicating if there are warning messages
    
    _Available in: v65.0_
    
    _Filter group: Medium_
    
*   `isSuccessful` (_boolean_)
    
    Boolean indicating if operation was successful
    
    _Available in: v65.0_
    
    _Filter group: Medium_
    
*   `statusCode` (_string_)
    
    The status code
    
    _Available in: v65.0_
    
    _Filter group: Medium_
    
*   `templateId` (_string_)
    
    The template Id
    
    _Available in: v65.0_
    
    _Filter group: Medium_
    
*   `templateType` (_string_)
    
    The template type
    
    _Available in: v65.0_
    
    _Filter group: Medium_
    
*   `warningMessages` (_array of string_)
    
    A list of warning messages
    
    _Available in: v65.0_
    
    _Filter group: Medium_
    

### AgentGroupInput

Shared agent identity for conversational test runs.

*   `agentId` (_string_) ID of the saved agent to test.
*   `agentScript` (_string_) Raw Agent Script YAML for an unsaved agent definition.
*   `agentVersionId` (_string_) Version ID of the saved agent to test.
*   `enableSimulationMode` (_boolean_) Whether to run the conversation in simulation mode.
*   `isDraft` (_boolean_) Whether agentId and agentVersionId reference an Agentforce Studio draft (project). If true, routes to a draft Agent Script preview session. Defaults to false (published agent).
*   `projectId` (_string_) Agentforce Studio draft project ID. Must be sent with projectVersionId. Mutually exclusive with agentScript and with the published agent ID group.
*   `projectVersionId` (_string_) Agentforce Studio draft project version ID. Must be sent with projectId.