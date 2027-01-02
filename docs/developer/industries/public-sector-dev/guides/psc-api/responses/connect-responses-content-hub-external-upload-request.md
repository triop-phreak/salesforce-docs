---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b18e8faf801fec7b46956445a924230da6f1ac3d168320df3f95ea008a73d308
title: Content Hub External Upload Request Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-content-hub-external-upload-request.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-content-hub-external-upload-request.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12894808991b5aa5618908315babc4aad0acb053930dc19b2a2a8b7c0e6fbe05
products:
  - Public Sector
---

# Content Hub External Upload Request Output

Output representation for Content Hub External Upload Request.

## Json Example For Multi-Part Response (Content Size > 100 Mb)


```nolang
{
  "code":200,
  "contentHubUploadUrlRepresentations": [
    {
      "partNumber": 1,
      "partUrl": "abc.com"
    },
    {
      "partNumber": 2,
      "partUrl": "xyz.com"
    }
  ],
  "fileId": "__sfdcroot__/Case/500xx000000bnZwAAI/1",
  "fileName": "1",
  "partSize": 1024,
  "uploadId": "abc",
  "repositoryId": "0XCxx0000000001",
  "isMultiPartUpload": true,
  "fileUploadUrl": null,
  "message":"Initiate request for External file upload has been successfully completed for fileName: 1"
}
```

## Json Example For Single Part Response


```nolang
{
    "code":200,
    "contentHubUploadUrlRepresentations": [],
    "fileId": "__sfdcroot__/users/005xx000001X7vV/sf_agent_1744636900341.png",
    "fileName": "sf_agent.png",
    "fileUploadUrl": "<upload url>",
    "isMultiPartUpload": false,
    "message": "Initiate request for External file upload has been successfully completed for fileName: sf_agent.png",
    "partSize": 0,
    "repositoryId": "0XCxx0000000001",
    "uploadId":null
}
```

## Properties

|Property Name|Description|
|-------------|-----------|
|contentHubUploadUrlRepresentations|This represents an array of parts information which has presigned URL and part number.|
|fileName|The name of the file associated with the upload, including its extension.|
|partSize|Size of each part being uploaded.|
|fileId|The ID of the file in external repository.|
|uploadId|This attribute holds the uploadId if the file being uploaded in multi parts.|
|isMultiPartUpload|Indicates if this request is the candidate for the multi part upload or not.|
|fileUploadUrl|The URL for the file upload in case of single part upload.|
|repositoryId|The ID of the repository to which the file needs to be uploaded.|
|code|The status code that represents the status of the request.|
|message|The message that explains why the request failed or a related message.|

