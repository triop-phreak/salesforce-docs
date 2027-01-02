---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e0674337ffc449abf4f879438c993413e916f399606ace2bbf306b166240df8
title: initializeFileUpload(inputRep)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/apex-reference/ns-publicsectrsltn/contenthubfileuploadconnect/apex-publicsectrsltn-contenthubfileuploadconnect-intilzefileuploadmethod.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/apex-publicsectrsltn-contenthubfileuploadconnect-intilzefileuploadmethod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f4cde398708e65d558675236c089a621d3101d1174c7d329b80dac6b0076c27
products:
  - Public Sector
---

# initializeFileUpload(inputRep)

Used to create an outputRep instance with the below parameters.

## Signature

`ConnectApi.ContentHubFileUploadConnect.initializeFileUpload(inputRep)`

## Parameters

-   **_inputRep_**:

    Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm),ANY\>

    Enter the input Representation instance created with `ConnectApi.ContentHubUploadItemInputRepresentation();`


-   **Sample Code Snippet**:

    
    ```apex
    public with sharing class ConnectApiHelper {
        @AuraEnabled(cacheable=false)
    
        public static ConnectApi.ContentHubUploadItemRepresentation getS3UploadUrl(String contextId, String fileName, String contentType, Long contentSize) {
            try{
                ConnectApi.ContentHubUploadItemInputRepresentation inputRep = new ConnectApi.ContentHubUploadItemInputRepresentation();
                inputRep.contentSize = contentSize;
                inputRep.contentType = contentType;
                inputRep.contextId = contextId;
                inputRep.fileName = fileName;
                final ConnectApi.ContentHubUploadItemRepresentation outputRep = ConnectApi.ContentHubFileUploadConnect.initializeFileUpload(inputRep);
                System.debug('File Upload URL:' + outputRep.fileUploadUrl);
    
                return outputRep;
            }
            catch(Exception ex) {
                throw new AuraHandledException('Error in getUploadUrl: ' + ex.getMessage());
            }
        }
    }
    ```


