---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c387da8fe721c387bf3b8386aa879eba7d7e30e1cb7ade468306764305fce92b
title: ContentHubUploadItemInputRepresentation()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/apex-reference/ns-publicsectrsltn/contenthubfileuploadconnect/apex-publicsectrsltn-contenthubfileuploadconnect-inptrepmethod.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/apex-publicsectrsltn-contenthubfileuploadconnect-inptrepmethod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79b912a21236be4484e8cff8608bc429921331bf5257830fea0948a89512fb7b
products:
  - Public Sector
---

# ContentHubUploadItemInputRepresentation()

Used to create an contentHubUploadItemInputRepresentation instance with the following parameters.

## Signature

`ConnectApi.ContentHubUploadItemInputRepresentation();`

## Parameters

-   **_contextId_**:

    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    The Salesforce record ID associated with the file.

-   **_fileName_**:

    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    The name of the file to be uploaded.

-   **_contentType_**:

    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    The Multipurpose Internet Mail Extensions (MIME) type of the file. For example, `image/png` or `application/pdf`.


-   **_contentSize_**:

    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    The size of the file in bytes.


