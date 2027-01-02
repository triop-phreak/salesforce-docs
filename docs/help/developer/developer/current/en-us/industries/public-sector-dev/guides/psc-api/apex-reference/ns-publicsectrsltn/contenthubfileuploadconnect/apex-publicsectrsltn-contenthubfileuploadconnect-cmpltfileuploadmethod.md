---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2abeff5f17c5ab3b6750e27158fbe6499bd26e149ca048e4f8640a2c74fb3cc
title: completeFileUpload(repositoryId, inputRep)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/apex-reference/ns-publicsectrsltn/contenthubfileuploadconnect/apex-publicsectrsltn-contenthubfileuploadconnect-cmpltfileuploadmethod.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/apex-publicsectrsltn-contenthubfileuploadconnect-cmpltfileuploadmethod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b460c9738b65cd46972e5ed15967930d0dd7838be55794d8c700988e22e8d8aa
products:
  - Public Sector
---

# completeFileUpload(repositoryId, inputRep)

Once all parts are uploaded successfully, the process is finalized in Salesforce by invoking the completeFileUpload method. It returns an outputRep instance that indicates the completion status of the file.

## Signature


```apex
ConnectApi.ContentHubFileUploadConnect.completeFileUpload(repositoryId,
      inputRep)
```

## Parameters

-   **_repositoryId_**:

    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    The ID of the repository.

-   **_inputRep_**:

    Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm),ANY\>

    Enter the input Representation instance created with `ConnectApi.ContentHubUploadItemInputRepresentation();`


-   **Sample Code Snippet**:

    
    ```apex
    @AuraEnabled(cacheable=false)
        public static ConnectApi.ContentHubCompleteUploadRepresentation completeFileUpload(String fileId, String fileName, String contextId, String contentType, String uploadId, List<ConnectApi.ContentHubUploadPartsInputRepresentation> uploadParts, String repositoryId) {
            try{
                ConnectApi.ContentHubCompleteUploadInputRepresentation inputRep = new ConnectApi.ContentHubCompleteUploadInputRepresentation();
                inputRep.fileId = fileId;
                inputRep.fileName = fileName;
                inputRep.contextId = contextId;
                inputRep.contentType = contentType;
                inputRep.uploadParts = uploadParts;
                inputRep.uploadId = uploadId;
                final ConnectApi.ContentHubCompleteUploadRepresentation outputRep = ConnectApi.ContentHubFileUploadConnect.completeFileUpload(repositoryId, inputRep);
                System.debug('Content Version Id: ' + outputRep.contentVersionId);
                
                return outputRep;
            }
            catch(Exception ex) {
                throw new AuraHandledException('Error in completeFileUpload: ' + ex.getMessage());
            }
        }
    ```


