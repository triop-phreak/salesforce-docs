---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bdc88c83359e8b9ee5653bd715464c256bc7f8d246dadd61f8cf0067ffebe3e1
title: Initialize the Upload
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/uploadfilestoamazons3/psc-custom-lwc-initialize-upload.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/psc-custom-lwc-initialize-upload.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 700a9afac56c1ca053bd01653181e7ae4ef377cfb93ed7f0ee922b29bf23ca24
products:
  - Public Sector
---

# Initialize the Upload

When a user selects a file, the LWC first retrieves the S3 upload parameters using the Salesforce Connect API.

This retrieval is done through an Apex class (ConnectApiHelper) that calls the initializeFileUpload method. See [initializeFileUpload(inputRep)](https://developer.salesforce.com/docs/industries/public-sector-dev/apex-reference/ns-publicsectrsltn/contenthubfileuploadconnect/apex-publicsectrsltn-contenthubfileuploadconnect-intilzefileuploadmethod.md) to learn about the signature and parameters of the method.

## Single-Part Upload Response

Used for files less than or equal to 100 MB. The response contains a single fileUploadUrl.


```nolang
{
"code": 200,
"contentHubUploadUrlRepresentations": [],
"fileId": "__sfdcroot__/Case/500SG000010DywSYAS/filename.txt",
"fileName": "filename.txt",
"fileUploadUrl": "https://<aws-bucket>.s3.us-east-2.amazonaws.com/...",
"message": "Initiate request for External file upload has been successfully completed for fileName: filename.txt",
"isMultiPartUpload": false,
"partSize": 0,
"repositoryId": "0XCSG0000002jfN",
"uploadId": null
}

```

## Multi-Part Upload Response

Used for files greater than 100 MB. The file is split into 100 MB chunks and the response provides an array of partUrl entries and an uploadId.


```nolang
{
//upload urls for each chunk
"code": 200,
"contentHubUploadUrlRepresentations": [
{ "partNumber": 1, "partUrl": "https://<aws-bucket>.s3.us-east-2.amazonaws.com/..." },
{ "partNumber": 2, "partUrl": "https://<aws-bucket>.s3.us-east-2.amazonaws.com/..." }
// ...
],
"fileId": "__sfdcroot__/Case/500SG000010DywSYAS/filename.mov",
"fileName": "filename.mov",
"fileUploadUrl": null,
"isMultiPartUpload": true,
"message": "Initiate request for External file upload has been successfully completed for fileName: filename.mov",
"partSize": 104857600,
"repositoryId": "0XCSG0000002jfN",
"uploadId": "7WOBJuX30tzKY9fVBWdH9vaoQM0GDzFlI3o4ZPCjI7U4byCSdgMBjUhYGBx7..."
}

```

