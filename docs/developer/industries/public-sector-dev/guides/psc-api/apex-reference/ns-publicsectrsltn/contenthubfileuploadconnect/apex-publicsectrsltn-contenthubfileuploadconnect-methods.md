---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: daa5764b555a722128f0aed41c13ea636b1f37a85c772b89bedc248d354689ee
title: ContentHubFileUploadConnect Methods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/apex-reference/ns-publicsectrsltn/contenthubfileuploadconnect/apex-publicsectrsltn-contenthubfileuploadconnect-methods.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/apex-publicsectrsltn-contenthubfileuploadconnect-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6416813e6f600a8d1bf40a44dd59787727370c1df28ac06b25b434d4e21bfd3d
products:
  - Public Sector
---

# ContentHubFileUploadConnect Methods

ContentHubFileUploadConnect includes multiple methods.

The methods for `ContentHubFileUploadConnect` are:

-   **[ContentHubUploadItemInputRepresentation()](https://developer.salesforce.com/docs/industries/ns-publicsectrsltn/contenthubfileuploadconnect/apex-publicsectrsltn-contenthubfileuploadconnect-inptrepmethod.md)**  


    Used to create an contentHubUploadItemInputRepresentation instance with the following parameters.

-   **[initializeFileUpload(inputRep)](https://developer.salesforce.com/docs/industries/ns-publicsectrsltn/contenthubfileuploadconnect/apex-publicsectrsltn-contenthubfileuploadconnect-intilzefileuploadmethod.md)**  


    Used to create an outputRep instance with the below parameters.

-   **[ContentHubCompleteUploadInputRepresentation()](https://developer.salesforce.com/docs/industries/ns-publicsectrsltn/contenthubfileuploadconnect/apex-publicsectrsltn-contenthubfileuploadconnect-cmpltuploadinptrepmethod.md)**  


    Used to create an inputRep instance with the below parameters.

-   **[completeFileUpload(repositoryId, inputRep)](https://developer.salesforce.com/docs/industries/ns-publicsectrsltn/contenthubfileuploadconnect/apex-publicsectrsltn-contenthubfileuploadconnect-cmpltfileuploadmethod.md)**  


    Once all parts are uploaded successfully, the process is finalized in Salesforce by invoking the completeFileUpload method. It returns an outputRep instance that indicates the completion status of the file.

-   **[abortFileUpload(repositoryId, fileId, uploadId)](https://developer.salesforce.com/docs/industries/ns-publicsectrsltn/contenthubfileuploadconnect/apex-publicsectrsltn-contenthubfileuploadconnect-abortfileuploadmethod.md)**  


    To cancel a file upload, the abortFileUpload method is invoked. This method is specifically used for aborting multi-part uploads to an external storage.


