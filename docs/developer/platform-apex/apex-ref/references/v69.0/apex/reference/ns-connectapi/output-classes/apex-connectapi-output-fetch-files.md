---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9cfd5472fe8fc000a335e3fd4f36cf9cdb7cbcbaa717368b1524597f77d01713
title: ConnectApi.FetchFilesOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-fetch-files.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-fetch-files.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c62e8c729065bc4aeade0447df65cf77210613287baa137a269fde1f26d494a2
products:
  - Salesforce Platform
---

# ConnectApi.FetchFilesOutputRepresentation

Output representation returned by ConnectApi.OptimizationFiles.FetchOptimizationFiles(). Contains a map of the Content Version files created in the org for the optimization request.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`createdFiles`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [ConnectApi.CreatedFile](https://developer.salesforce.com/docs/platform/apex-ref/references/classes/apex-connectapi-createdfilerepresentation.md)>|A map of filenames to `ConnectApi.CreatedFile` objects. Each key is the name of a file associated with the optimization request, and each value describes the Content Version record created in the org for that file.|66.0|

**See Also**  


-   [FetchOptimizationFiles(fetchFilesInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-optimizationfiles-static-methods.md#fetchoptimizationfilesfetchfilesinput)

