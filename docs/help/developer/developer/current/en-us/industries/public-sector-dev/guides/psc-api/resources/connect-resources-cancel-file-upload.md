---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3896e2879db9a68a83a09f91348541f623e9be6cd396def558a9e98ea3ee7a97
title: Cancel File Upload
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/resources/connect-resources-cancel-file-upload.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-resources-cancel-file-upload.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67c7341188c7fb26966f3f3bf68b791dabb0945c91912cbde428bc3110cdfb26
products:
  - Public Sector
---

# Cancel File Upload

This API sends a request to cancel the file upload process.

## Resource

`/services/data/vXX.X/connect/content-hub-upload/repositories/{repositoryId}/files/{fileId}/uploads/{uploadId}`

-   _repositoryId_: It refers to the external repository.
-   _fileId_: The ID of the file.
-   _uploadId_: A unique identifier for the file being uploaded.

## Available Version

65.0 and later

## HTTP Methods

DELETE

## Response Body for DELETE

`Staus Code: 200` is displayed if the API request is successful.

