---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cfd78aed4441ea811db997a296caff11252e8e3c29baaeaaacc9c8d108ece90d
title: ContentHubCompleteUploadInputRepresentation()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/apex-reference/ns-publicsectrsltn/contenthubfileuploadconnect/apex-publicsectrsltn-contenthubfileuploadconnect-cmpltuploadinptrepmethod.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/apex-publicsectrsltn-contenthubfileuploadconnect-cmpltuploadinptrepmethod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6893b62dbf59c3a21bd56feaaa362453b9e5f4db309a877e4c7f47eb17b2a2fc
products:
  - Public Sector
---

# ContentHubCompleteUploadInputRepresentation()

Used to create an inputRep instance with the below parameters.

## Signature

`ConnectApi.ContentHubCompleteUploadInputRepresentation();`

## Parameters

-   **_fileId_**:

    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    The ID of the file to be uploaded.

-   **_fileName_**:

    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    The name of the file to be uploaded.

-   **_contextId_**:

    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    The Salesforce record ID associated with the file.

-   **_contentType_**:

    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    The Multipurpose Internet Mail Extensions (MIME) type of the file. For example, `image/png` or `application/pdf`.

-   **_uploadParts_**:

    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

-   **_uploadId_**:

    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    The ID of the upload task.


