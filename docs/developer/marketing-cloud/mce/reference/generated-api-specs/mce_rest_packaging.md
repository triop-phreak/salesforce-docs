---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1378b313b5e9eee5788a00bb629248cb7b8b554aac8eb8ba5f27f743378e0a39
title: Package Manager
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/reference/generated-api-specs/mce_rest_packaging.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mce_rest_packaging
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb607d5c3007bca7a268925fa76ff26484aa3479ecde3e11f90f7e89779c04bc
products:
  - Marketing Cloud Engagement
---
Package Manager

# Package Manager

To deploy a company or industry-specific solution across your Marketing Cloud Engagement business units, create a package. You can create packages that contain fully configured journeys, automations, content assets, data extensions, attribute groups, and more.

After you create and download a package, [use Package Manager to deploy it to other business units](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_deploy_packaged_solution.htm).

This table lists the use cases that the Package Manager API supports.

| Supported Use Case | HTTP Verb | URI |
| --- | --- | --- |
| [Create a packaging job](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mce_rest_packaging?meta=createPackagingJob) | POST | /packaging/v1/packaging/jobs |
| [List packaging jobs](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mce_rest_packaging?meta=listPackagingJobs) | GET | /packaging/v1/packaging/jobs |
| [Get a packaging job](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mce_rest_packaging?meta=getPackagingJob) | GET | /packaging/v1/packaging/jobs/{id} |
| [Download a completed package](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mce_rest_packaging?meta=downloadPackagingJobPackage) | GET | /packaging/v1/packaging/jobs/{id}/package |

**Version:** 1.0

## Servers

*   `https://{subdomain}.rest.marketingcloudapis.com`
    *   `subdomain (default N/A) The unique API subdomain for your Marketing Cloud Engagement tenant. You can find this value in the Installed Packages section of Marketing Cloud Engagement Setup.`

## Security

*   `bearerAuth` (http)
    *   HTTP scheme: bearer (OAuth 2.0 access token)

## Operations

### GET List packaging jobs

`GET /packaging/v1/packaging/jobs`

Operation ID: `listPackagingJobs`.

Retrieves a list of packaging jobs.

#### Parameters

*   `Authorization` (header, string, required) A unique, time-limited token that you can use to issue requests to the Marketing Cloud Engagement API. Replace `YOUR_ACCESS_TOKEN` with your Marketing Cloud Engagement API authentication token.
    
    _Example_
    
    ```
    Bearer YOUR_ACCESS_TOKEN
    ```
    
*   `$page` (query, integer) The page number of results to retrieve. The default value is `1`.  
    Default: `1`. Minimum: 1.
*   `$pagesize` (query, integer) The maximum number of jobs to return on a page of results. The default value is `50`. The maximum value is `200`.  
    Default: `50`. Minimum: 1. Maximum: 200.
*   `status` (query, PackagingJobStatus) Filters jobs by their lifecycle statuses.

#### Responses

*   **200** Indicates that the request was successful.
    
    Media type: `application/json`. Schema: `PackagingJobPage`.
    
    _Example_
    
    ```
    {
      "page": 1,
      "pageSize": 50,
      "count": 2,
      "items": [
        {
          "id": 1001234,
          "status": "Completed",
          "createdDate": "2026-11-12T15:04:05Z",
          "definitionSnapshot": "{\"packagingDefinitionName\":\"Spring 2026 content\",\"serializedSelectionPayload\":\"{\\\"elements\\\":[{\\\"elementType\\\":\\\"categories\\\",\\\"elementId\\\":\\\"12346\\\"}]}\"}",
          "packagedDate": "2026-11-12T15:05:30Z",
          "expireDate": "2026-11-13T15:05:30Z",
          "customerKey": "spring-2026-content"
        },
        {
          "id": 1001187,
          "status": "Failed",
          "createdDate": "2026-11-11T09:12:44Z",
          "definitionSnapshot": "{\"packagingDefinitionName\":\"Welcome journey\",\"serializedSelectionPayload\":\"{\\\"elements\\\":[{\\\"elementType\\\":\\\"journeys\\\",\\\"elementId\\\":\\\"9b3b12d3-6a5a-454a-ac42-ace975eeba9d\\\"}]}\"}"
        }
      ]
    }
    ```
    
*   **401** Indicates that Marketing Cloud Engagement couldn't authorize your request because the OAuth bearer token is missing or invalid. When you receive a 401 response, verify that you obtained an authorization token and that the token is still valid.
    
    Media type: `application/json`. Schema: `Error`.
    
    _Example_
    
    ```
    {
      "documentation": "https://developer.salesforce.com/docs/atlas.en-us.mc-apis.meta/mc-apis/error-handling.htm",
      "errorcode": 0,
      "message": "Not Authorized"
    }
    ```
    
*   **500** Indicates that Marketing Cloud Engagement encountered an unexpected service or backend error when processing the request.
    
    Media type: `application/json`. Schema: `Error`.
    
    _Example_
    
    ```
    {
      "documentation": "https://developer.salesforce.com/docs/atlas.en-us.mc-apis.meta/mc-apis/error-handling.htm",
      "errorcode": 0,
      "message": "Internal Server Error"
    }
    ```
    

### POST Create a packaging job

`POST /packaging/v1/packaging/jobs`

Operation ID: `createPackagingJob`.

Creates a packaging job asynchronously.

#### Parameters

*   `Authorization` (header, string, required) A unique, time-limited token that you can use to issue requests to the Marketing Cloud Engagement API. Replace `YOUR_ACCESS_TOKEN` with your Marketing Cloud Engagement API authentication token.
    
    _Example_
    
    ```
    Bearer YOUR_ACCESS_TOKEN
    ```
    

#### Request body (required)

An object that contains the name of the packaging definition and the entities to package.

Media type: `application/json`. Schema: `SubmitJobRequest`.

_Example_

```
{
  "packagingDefinitionName": "Promotional Assets for Email",
  "selectedEntities": {
    "assets": [
      "12345"
    ]
  },
  "customerKey": "promotion-assets-email"
}
```

#### Responses

*   **200** Indicates that the job was submitted or that an existing job matched the `customerKey`.
    
    Media type: `application/json`. Schema: `SubmitJobResponse`.
    
    _Example: Job Created_
    
    ```
    {
      "job": {
        "id": 1001234,
        "status": "Pending",
        "createdDate": "2026-11-12T15:04:05Z",
        "definitionSnapshot": "{\"packagingDefinitionName\":\"Spring 2026 content\",\"serializedSelectionPayload\":\"{\\\"elements\\\":[{\\\"elementType\\\":\\\"categories\\\",\\\"elementId\\\":\\\"12346\\\"}]}\"}",
        "customerKey": "spring-2026-content"
      },
      "isDeduplicated": false
    }
    ```
    
    _Example: Matched Existing CustomerKey_
    
    ```
    {
      "job": {
        "id": 1001234,
        "status": "Completed",
        "createdDate": "2026-11-12T15:04:05Z",
        "definitionSnapshot": "{\"packagingDefinitionName\":\"Spring 2026 content\",\"serializedSelectionPayload\":\"{\\\"elements\\\":[{\\\"elementType\\\":\\\"categories\\\",\\\"elementId\\\":\\\"12346\\\"}]}\"}",
        "packagedDate": "2026-11-12T15:05:30Z",
        "expireDate": "2026-11-13T15:05:30Z",
        "customerKey": "spring-2026-content"
      },
      "isDeduplicated": true
    }
    ```
    
*   **400** Indicates a request validation failure, an unsupported element type, or an account limit failure. When you receive a 400 response, verify that the request syntax is accurate.
    
    Media type: `application/json`. Schema: `Error`.
    
    _Example_
    
    ```
    {
      "message": "JSON Deserialization Exception: Location Unknown",
      "errorcode": 10004,
      "documentation": ""
    }
    ```
    
*   **401** Indicates that Marketing Cloud Engagement couldn't authorize your request because the OAuth bearer token is missing or invalid. When you receive a 401 response, verify that you obtained an authorization token and that the token is still valid.
    
    Media type: `application/json`. Schema: `Error`.
    
    _Example_
    
    ```
    {
      "documentation": "https://developer.salesforce.com/docs/atlas.en-us.mc-apis.meta/mc-apis/error-handling.htm",
      "errorcode": 0,
      "message": "Not Authorized"
    }
    ```
    
*   **500** Indicates that Marketing Cloud Engagement encountered an unexpected service or backend error when processing the request.
    
    Media type: `application/json`. Schema: `Error`.
    
    _Example_
    
    ```
    {
      "documentation": "https://developer.salesforce.com/docs/atlas.en-us.mc-apis.meta/mc-apis/error-handling.htm",
      "errorcode": 0,
      "message": "Internal Server Error"
    }
    ```
    

### GET Get a packaging job

`GET /packaging/v1/packaging/jobs/{id}`

Operation ID: `getPackagingJob`.

Retrieves a packaging job.

#### Parameters

*   `Authorization` (header, string, required) A unique, time-limited token that you can use to issue requests to the Marketing Cloud Engagement API. Replace `YOUR_ACCESS_TOKEN` with your Marketing Cloud Engagement API authentication token.
    
    _Example_
    
    ```
    Bearer YOUR_ACCESS_TOKEN
    ```
    
*   `id` (path, integer (int64), required) A unique identifier for the packaging job.  
    Minimum: 1.

#### Responses

*   **200** Indicates that the request was successful.
    
    Media type: `application/json`. Schema: `PackagingJob`.
    
    _Example: Job Complete_
    
    ```
    {
      "id": 1001234,
      "status": "Completed",
      "createdDate": "2026-11-12T15:04:05Z",
      "definitionSnapshot": "{\"packagingDefinitionName\":\"Spring 2026 content\",\"serializedSelectionPayload\":\"{\\\"elements\\\":[{\\\"elementType\\\":\\\"categories\\\",\\\"elementId\\\":\\\"12346\\\"}]}\"}",
      "packagedDate": "2026-11-12T15:05:30Z",
      "expireDate": "2026-11-13T15:05:30Z",
      "customerKey": "spring-2026-content"
    }
    ```
    
    _Example: Job Processing_
    
    ```
    {
      "id": 1001234,
      "status": "Pending",
      "createdDate": "2026-11-12T15:04:05Z",
      "definitionSnapshot": "{\"packagingDefinitionName\":\"Spring 2026 content\",\"serializedSelectionPayload\":\"{\\\"elements\\\":[{\\\"elementType\\\":\\\"categories\\\",\\\"elementId\\\":\\\"12346\\\"}]}\"}",
      "customerKey": "spring-2026-content"
    }
    ```
    
*   **401** Indicates that Marketing Cloud Engagement couldn't authorize your request because the OAuth bearer token is missing or invalid. When you receive a 401 response, verify that you obtained an authorization token and that the token is still valid.
    
    Media type: `application/json`. Schema: `Error`.
    
    _Example_
    
    ```
    {
      "documentation": "https://developer.salesforce.com/docs/atlas.en-us.mc-apis.meta/mc-apis/error-handling.htm",
      "errorcode": 0,
      "message": "Not Authorized"
    }
    ```
    
*   **404** Indicates that the resource wasn't found or isn't visible in the caller's account context.
    
    Media type: `application/json`. Schema: `Error`.
    
    _Example_
    
    ```
    {
      "documentation": "https://developer.salesforce.com/docs/atlas.en-us.mc-apis.meta/mc-apis/error-handling.htm",
      "errorcode": 404,
      "message": "Not Found"
    }
    ```
    
*   **500** Indicates that Marketing Cloud Engagement encountered an unexpected service or backend error when processing the request.
    
    Media type: `application/json`. Schema: `Error`.
    
    _Example_
    
    ```
    {
      "documentation": "https://developer.salesforce.com/docs/atlas.en-us.mc-apis.meta/mc-apis/error-handling.htm",
      "errorcode": 0,
      "message": "Internal Server Error"
    }
    ```
    

### GET Download a completed package

`GET /packaging/v1/packaging/jobs/{id}/package`

Operation ID: `downloadPackagingJobPackage`.

Retrieves the complete JSON package snapshot for a completed job.

#### Parameters

*   `Authorization` (header, string, required) A unique, time-limited token that you can use to issue requests to the Marketing Cloud Engagement API. Replace `YOUR_ACCESS_TOKEN` with your Marketing Cloud Engagement API authentication token.
    
    _Example_
    
    ```
    Bearer YOUR_ACCESS_TOKEN
    ```
    
*   `id` (path, integer (int64), required) A unique identifier for the packaging job.  
    Minimum: 1.

#### Responses

*   **200**
    
    Indicates that the request was successful. The response is a JSON object that contains information about the package.
    
    The top-level envelope contains snapshot metadata, a dependency graph, derived inputs, packaging configuration, all resolved entities grouped by element type, and the original top-level selections. Entity-specific fields are preserved in `entities[*][*].data` and can vary by `elementType`. The response can include empty entity-type buckets and empty selection buckets.
    
    After you download a package, [use Package Manager to deploy it to other business units](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_deploy_packaged_solution.htm).
    
    Media type: `application/json`. Schema: `object`.
    
    *   `appVersion` (_string_, required) The version of the packaging application that produced the snapshot.
    *   `id` (_string_, required) A unique ID for the packaging job.
    *   `name` (_string_) The name of the packaging definition.
    *   `version` (_integer_, required) The snapshot version.
    *   `modelVersion` (_string_, required) The package snapshot model version.
    *   `references` (_object_, required) The dependency graph, keyed by `elementType/elementId`.
        
        Additional properties: `array of object`.
        
        *   `identifier` (_string_, required) The referenced entity key in `elementType/elementId` form.
        *   `relationship` (_string_, required) The type of relationship. The only value is `required`.
    *   `input` (_array of PackageInput_, required) The input definitions that are derived from tokens found in packaged entity data.
    *   `config` (_object_, required)
        *   `preserveCategories` (_boolean_, required) Indicates whether the category structure is preserved in the package.
        *   `storeImagesAsReferences` (_boolean_, required) Indicates whether image files are emitted as references instead of inline content.
    *   `entities` (_object_, required) The resolved entities, grouped first by element type and then by entity ID.
        
        Additional properties: `object`.
        
        Additional properties: `object`.
        
        *   `replacementSpec` (_object_) Optional replacement instructions for the entity.
        *   `issues` (_array of PackagingIssueRoot_, required) The packaging issues that are associated with the entity.
        *   `originID` (_string_, required) The original entity ID in the source account.
        *   `originEID` (_string_, required) The tenant identifier for your account, which begins with `mc_` and is different from your enterprise ID (EID).
        *   `data` (_object_, required) The serialized entity data, which is specific to the entity type.
    *   `selectedEntities` (_PackagedSelectedEntities_, required)
    
    _Example_
    
    ```
    {
      "appVersion": "1.0.0.0",
      "id": "1001234",
      "name": "Spring 2026 content",
      "version": 1,
      "modelVersion": "9",
      "references": {
        "categories/12345": [],
        "categories/12346": [
          {
            "identifier": "categories/12345",
            "relationship": "required"
          }
        ]
      },
      "input": [],
      "config": {
        "preserveCategories": true,
        "storeImagesAsReferences": false
      },
      "entities": {
        "assets": {},
        "attributeGroups": {},
        "attributeRelationships": {},
        "attributeSets": {},
        "automations": {},
        "categories": {
          "12345": {
            "issues": [],
            "originID": "12345",
            "originEID": "mc7k2q9xw4b8n3d6f1hexample",
            "data": {
              "description": "",
              "categoryType": "asset",
              "parentId": 0,
              "name": "Campaigns",
              "editable": 1,
              "extendable": 1
            }
          },
          "12346": {
            "issues": [],
            "originID": "12346",
            "originEID": "mc7k2q9xw4b8n3d6f1hexample",
            "data": {
              "description": "Assets for the spring 2026 campaign",
              "categoryType": "asset",
              "parentId": "{{mcpm#/entities/categories/12345/data/id}}",
              "name": "Spring 2026",
              "editable": 1,
              "extendable": 1
            }
          }
        },
        "cloudPageCollections": {},
        "codeResources": {},
        "dataExtensions": {},
        "dataExtractActivities": {},
        "dataFilterDefinitions": {},
        "dataFilters": {},
        "eventDefinitions": {},
        "fileTransferActivities": {},
        "importActivities": {},
        "journeys": {},
        "journeyTemplates": {},
        "landingPages": {},
        "microsites": {},
        "micrositePages": {},
        "micrositePageVersions": {},
        "primaryLandingPages": {},
        "queryActivities": {},
        "registeredCustomActivities": {},
        "scriptActivities": {},
        "sendDefinitions": {},
        "sharedDataExtensions": {},
        "siteMapVersions": {},
        "subscriberLists": {},
        "triggeredSendDefinitions": {},
        "verificationActivities": {}
      },
      "selectedEntities": {
        "assets": [],
        "attributeGroups": [],
        "automations": [],
        "cloudPageCollections": [],
        "dataExtensions": [],
        "journeys": [],
        "journeyTemplates": [],
        "sendDefinitions": [],
        "sharedDataExtensions": [],
        "triggeredSendDefinitions": [],
        "categories": [
          "12346"
        ]
      }
    }
    ```
    
*   **401** Indicates that Marketing Cloud Engagement couldn't authorize your request because the OAuth bearer token is missing or invalid. When you receive a 401 response, verify that you obtained an authorization token and that the token is still valid.
    
    Media type: `application/json`. Schema: `Error`.
    
    _Example_
    
    ```
    {
      "documentation": "https://developer.salesforce.com/docs/atlas.en-us.mc-apis.meta/mc-apis/error-handling.htm",
      "errorcode": 0,
      "message": "Not Authorized"
    }
    ```
    
*   **404** Indicates that the job doesn't exist, isn't owned by the caller, or isn't completed.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **410** Indicates that the completed package is no longer available.
    
    Media type: `application/json`. Schema: `Error`.
    
    _Example_
    
    ```
    {
      "message": "The requested package is no longer available.",
      "errorcode": 0,
      "documentation": ""
    }
    ```
    
*   **500** Indicates that Marketing Cloud Engagement encountered an unexpected service or backend error when processing the request.
    
    Media type: `application/json`. Schema: `Error`.
    
    _Example_
    
    ```
    {
      "documentation": "https://developer.salesforce.com/docs/atlas.en-us.mc-apis.meta/mc-apis/error-handling.htm",
      "errorcode": 0,
      "message": "Internal Server Error"
    }
    ```
    

## Schemas

### PackagingJobStatus

The status of the packaging job.

Type: `string`.

Allowed values: `Pending`, `Completed`, `Failed`.

### PackagingJobPage

*   `items` (_array of PackagingJob_, required)
*   `page` (_integer_, required)
*   `pageSize` (_integer_, required)
*   `count` (_integer (int64)_, required)

### Error

*   `errorcode` (_integer | string_)
    
    One of: `integer`, `string`.
    
*   `message` (_string_)

### SubmitJobRequest

The supported request fields. The API ignores unknown top-level properties.

*   `packagingDefinitionName` (_string_, required) The user-visible name for the inline packaging definition.  
    Minimum length: 1. Maximum length: 256.
*   `selectedEntities` (_SelectedEntities_, required)
*   `customerKey` (_string_) An external key for the packaging job.  
    Maximum length: 256.

### SubmitJobResponse

*   `job` (_PackagingJob_, required)
*   `isDeduplicated` (_boolean_, required) If `true`, the `customerKey` matched an existing job.

### PackagingJob

*   `id` (_integer (int64)_, required) A unique identifier for the packaging job.
*   `status` (_PackagingJobStatus_, required)
*   `createdDate` (_string (date-time)_, required) The date and time when the packaging job was created, in ISO 8601 format.
*   `definitionSnapshot` (_string_, required) A JSON string that captures the packaging definition when the job was submitted. The snapshot is an object with two properties: `packagingDefinitionName`, which is a string, and `serializedSelectionPayload`, which is a nested JSON string in the form `{"elements":[{"elementType":...,"elementId":...}]}`.
*   `packagedDate` (_string (date-time)_, nullable) The date and time when the packaging request completed. Responses include this property only after the packaging process completes.
*   `expireDate` (_string (date-time)_, nullable) The date and time when the completed artifact can be purged. This value is 24 hours after `packagedDate`.
*   `customerKey` (_string_, nullable) An external key for the job. The response omits this property if it wasn't specified when creating the package.  
    Maximum length: 256.
*   `warnings` (_array of object_) A list of warnings that occurred while creating the package.
    *   `code` (_string_, required) A code that identifies the type of issue.
    *   `message` (_string_, required) A description of the issue that occurred.
    *   `elementType` (_string_, required) The type of element that the warning applies to, such as `automations`.

### PackageInput

An input in the `input` array of the package. An input is one of two kinds:

*   A system-defined entity picker, which has `type` set to `entityPicker` and `isSystem` set to `true`.
*   An author-defined input, such as a `text` input, which doesn't include `isSystem`.

Both kinds include the `key`, `type`, and `entities` fields.

One of: `EntityPickerInput`, `AuthorDefinedInput`.

### PackagingIssueRoot

A top-level packaging issue that's attached directly to an entity's `issues` array. This schema extends `PackagingIssue` with fields that are stamped only on the root issue and are absent from nested `cause` issues:

*   `sourceJobType`: The originating job type. The value is always `PACKAGE`. This field isn't present on nested causes or on circular-dependency issues.
*   `errorId`, `stack`: Diagnostic fields that are present on RUNTIME-class issues. The `stack` field is a stack trace from the server.

Includes all fields of `PackagingIssue`.

*   `sourceJobType` (_string_) The originating job type. This field is present only on the root issue.  
    Allowed values: `PACKAGE`.
*   `errorId` (_string_) The diagnostic error identifier. This field is present on RUNTIME-class issues.
*   `stack` (_string_) A stack trace from the server for diagnostic purposes.

### PackagedSelectedEntities

The entities that you selected, as they appear in the completed package. Each key is an entity type, and its value is an array of entity IDs. This object has the same structure as the selection in the request, except that asset IDs are numbers instead of strings. IDs for all other entity types are strings.

*   `assets` (_array of integer (int64)_) The selected asset IDs, emitted as JSON numbers in the package artifact.

Additional properties: `array of string`.

### SelectedEntities

The entities to include in the request. Each key is an entity type, and each value is an array of entity IDs. The service treats all IDs as strings, including numeric asset IDs. If you omit a key or pass an empty array, no entities of that type are selected.

*   `assets` (_array of string_) The selected entity IDs. The service binds numeric IDs, including asset IDs, as strings.

Additional properties: `array of string`.

### EntityPickerInput

A system-defined entity-picker input (`type: entityPicker`, `isSystem: true`).

Includes all fields of `PackageInputBase`.

*   `type` (_string_, required) Always `entityPicker` for system-defined inputs.  
    Allowed values: `entityPicker`.
*   `isSystem` (_boolean_, required) Always `true` for system-defined inputs.  
    Allowed values: `true`.
*   `label` (_string_, required) The display label.
*   `description` (_string_) A user-defined description.
*   `meta` (_object_, required)
    *   `entityType` (_string_, required) The entity type that's shown in the picker, for example, `senderProfile`.
    *   `baseQuery` (_object_) A base filter that's applied to the picker query.
        *   `property` (_string_, required)
        *   `simpleOperator` (_string_, required)
        *   `value` (_string_, required)

### AuthorDefinedInput

A user-defined input, such as `text`, `colorPicker`, or `imagePicker`.

Includes all fields of `PackageInputBase`.

*   `label` (_string_) A display label.
*   `description` (_string_) A description.
*   `defaultValue` (_string_) A default value.
*   `isConfigured` (_boolean_) Indicates whether the user configured the input.

### PackagingIssue

A problem found while packaging an entity. Each issue has a `type` and a `level`. Some issue types include extra fields. For example, a `CIRCULAR_DEPENDENCIES` issue also includes `path`.

*   `type` (_string_, required) The issue discriminator, such as `ENTITY_NOT_FOUND`, `RUNTIME`, or `UNSUPPORTED_FUNCTIONALITY`.  
    Allowed values: `ATTRIBUTE_GROUP`, `CIRCULAR_DEPENDENCIES`, `CLOUDPAGES_INVALID_DOMAIN`, `DATA_EXTRACT_ACTIVITY_TYPE`, `DE_FIELD_VALIDATION`, `EMAIL_LEGACY_ID_ERROR`, `ENTITY_CREATE_FAILED`, `ENTITY_CREATE_KEY_CONFLICT`, `ENTITY_NOT_FOUND`, `ENTITY_NOT_VALIDATED`, `EVENT_DEFINITION_UPDATE_ACTIVE_JOURNEY`, `FETCH_IMAGE`, `GENERIC_JOB`, `PACKAGE_DEFINITION_NAME_NOT_UNIQUE`, `PACKAGE_SIZE_EXCEEDED`, `RATE_LIMIT_EXCEEDED`, `REFERENCE_PATH_ERROR`, `REST_API`, `RUNTIME`, `SOAP_API`, `UNKNOWN`, `UNPUBLISHED_IMAGE`, `UNSUPPORTED_AMPSCRIPT`, `UNSUPPORTED_FUNCTIONALITY`.
*   `level` (_string_, required) The severity of the issue.  
    Allowed values: `INFO`, `WARNING`, `ERROR`, `FATAL`.
*   `cause` (_PackagingIssue_)
*   `path` (_array of string_) The entity path for a `CIRCULAR_DEPENDENCIES` issue.
*   `task` (_object_)
    *   `isComplete` (_boolean_, required)  
        Allowed values: `false`.
*   `entity` (_object_)
    *   `entityType` (_string_, required)
    *   `retrievalProperty` (_string_, required)
    *   `value` (_any_, required)
    *   `parentPath` (_string_)
    *   `locationInformation` (_object_)

### PackageInputBase

*   `key` (_string_, required) The wire key for the input, for example, `senderProfile`.
*   `type` (_string_, required) The input kind, such as `entityPicker` or `text`.
*   `entities` (_array of string_, required) The entity keys, in `entityType/id` form, that embed this input.