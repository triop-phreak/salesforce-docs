---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 587c13f2a39677eea831c0a58d2be3f435eb247f83fa481672735a95df8cfd21
title: OptimizationFiles Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/apex/reference/ns-connectapi/classes/apex-connectapi-optimizationfiles-static-methods.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/apex-connectapi-optimizationfiles-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3bf15509a31b89886e47d6d92dd5c05f75956f549f4acc25d22a10bad62ca543
products:
  - Field Service
---

# OptimizationFiles Class

Fetch files associated with optimization requests for Enhanced Scheduling and Optimization. Requires Field Service to be enabled for the org and the running user to have Field Service enabled.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/service/field-service-dev/apex-classes-connect-api.md)

## OptimizationFiles Methods

These methods are for `OptimizationFiles`. All methods are static.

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

    - : Type: [`ConnectApi.fetchFilesInput`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_fetch_files.htm)

      The input representation containing the ID of the optimization request for which to retrieve the associated files.

#### Return Value

Type: [`ConnectApi.FetchFilesOutputRepresentation`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_fetch_files.htm)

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

