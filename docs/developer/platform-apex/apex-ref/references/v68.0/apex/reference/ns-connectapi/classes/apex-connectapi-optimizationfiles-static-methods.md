---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4922232a2f59fb53f6cbf019aad9fccbe142bd14568eac5edce809de92c7038
title: OptimizationFiles Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-optimizationfiles-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-optimizationfiles-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63448c9d35bc8ee82271355f0700500d392bc02e8eca9954ec898aba07969223
products:
  - Salesforce Platform
---

# OptimizationFiles Class

Fetch files associated with optimization requests for Enhanced Scheduling and Optimization. Requires Field Service to be enabled for the org and the running user to have Field Service enabled.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## OptimizationFiles Methods

These methods are for `OptimizationFiles`. All methods are static.

-   **[FetchOptimizationFiles(fetchFilesInput)](#fetchoptimizationfilesfetchfilesinput)**  


    Fetch the files generated for an optimization request in Enhanced Scheduling and Optimization.


### `FetchOptimizationFiles(fetchFilesInput)`

Fetch the files generated for an optimization request in Enhanced Scheduling and Optimization.

#### API Version

66.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.FetchFilesOutputRepresentation FetchOptimizationFiles(ConnectApi.fetchFilesInput fetchFilesInput)`



#### Parameters

- _fetchFilesInput_

    - : Type: [`ConnectApi.fetchFilesInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-fetch-files.md)

      The input representation containing the ID of the optimization request for which to retrieve the associated files.

#### Return Value

Type: [`ConnectApi.FetchFilesOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-fetch-files.md)

#### Usage

Use FetchOptimizationFiles to retrieve the Content Version files produced for a completed optimization request. Each file in the response corresponds to a file created in the org and is keyed by filename in the returned map.

#### Example


```apex
ConnectApi.fetchFilesInput input = new ConnectApi.fetchFilesInput();
      input.optimizationRequestId = '0XxXXXXXXXXXXXXX';
      
      ConnectApi.FetchFilesOutputRepresentation output =
      ConnectApi.OptimizationFiles.FetchOptimizationFiles(input);
      
      Map<String, ConnectApi.CreatedFile> files = output.createdFiles;
      
      for (String fileName : files.keySet()) {
      ConnectApi.CreatedFile file = files.get(fileName);
      System.debug(fileName + ': id=' + file.contentVersionId + ', success=' + file.success);
      }
```

