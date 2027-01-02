---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5ba888fc9ab377263337b89697561c62d74bc5f48350e26f5a76cb340724e9a
title: abortFileUpload(repositoryId, fileId, uploadId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/apex-reference/ns-publicsectrsltn/contenthubfileuploadconnect/apex-publicsectrsltn-contenthubfileuploadconnect-abortfileuploadmethod.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/apex-publicsectrsltn-contenthubfileuploadconnect-abortfileuploadmethod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2932c3d4cc4696a96b810b176a39064cd4286c0a897e44b13f5da860e30f0777
products:
  - Public Sector
---

# abortFileUpload(repositoryId, fileId, uploadId)

To cancel a file upload, the abortFileUpload method is invoked. This method is specifically used for aborting multi-part uploads to an external storage.

## Signature


```apex
ConnectApi.ContentHubFileUploadConnect.abortFileUpload(repositoryId, fileId, uploadId)
```

## Parameters

-   **_repositoryId_**:

    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    The ID of the repository.

-   **_fileId_**:

    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    The ID of the file to be uploaded.

-   **_uploadId_**:

    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    The ID of the upload task.


-   **Sample Code Snippet**:

    
    ```apex
         @AuraEnabled(cacheable=false)
        public static void abortFileUpload(String repositoryId, String fileId, String uploadId) {
            try{
                ConnectApi.ContentHubFileUploadConnect.abortFileUpload(repositoryId, fileId, uploadId);
                return;
            }
            catch(Exception ex) {
                throw new AuraHandledException('Error in abortFileUpload: ' + ex.getMessage());
            }
        }
    ```


