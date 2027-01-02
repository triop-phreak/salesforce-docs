---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2fe253a6a059ee2c85b6eb1ad93f9ac3d86ae4cb7892d1efc03557f6f8f9493
title: Upload File Content to Amazon S3
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/uploadfilestoamazons3/psc-custom-lwc-upload-file-content-to-amazon-s3.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/psc-custom-lwc-upload-file-content-to-amazon-s3.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ac9dd6fed6418c27b10599da837699ba8f8ceea7770eb8db6da36f64837f399
products:
  - Public Sector
---

# Upload File Content to Amazon S3

Use the code snippet below to create an LWC component to upload the file and add it to a Lightning page.

Here, uploadParams is the output from the getS3UploadUrl function in the ConnectApiHelper Apex class. The LWC uses the URLs from the response of Initialize Upload to upload the files to the Amazon S3 bucket.

## Single-Part Upload


```nolang
export default class SinglePartUploader {
async upload() {
const uploadUrl = this.uploadParams.fileUploadUrl.replaceAll('&amp;', '&');
const response = await fetch(uploadUrl, {
method: 'PUT',
body: this.file,
headers: {
'Content-Type': this.file.type
}
});

if (response.status !== 200) {
// Handle the error
}

// The upload completion process will be discussed in the next step
this.onComplete();
}
}

```

## Multi-Part Upload

For large files, the LWC splits the file into chunks of 100 MB and uploads them.

**note:** Capture the E-tag returned by Amazon S3 for every successfully uploaded chunk.


```nolang
export default class MultiPartUploader {
async upload() {
const promises = this.uploadParams.contentHubUploadUrlRepresentations
.map(uploadUrlRep => this.uploadFileInParts(uploadUrlRep));
await Promise.all(promises);
// The upload completion process will be discussed in the next step
this.onComplete(this.uploadParts);
}

uploadFileInParts(uploadUrlRep) {
// Get the chunk for the part
const start = (uploadUrlRep.partNumber - 1) * this.uploadParams.partSize;
const end = Math.min(start + this.uploadParams.partSize, this.file.size);
const chunk = this.file.slice(start, end);

// Upload the chunk using fetch
const uploadUrl = uploadUrlRep.partUrl.replaceAll('&amp;', '&');
const response = await fetch(uploadUrl, {
method: 'PUT',
body: chunk,
headers: {
'Content-Type': this.file.type
}
});

if (response.status === 200) {
// The upload completion process will be discussed in the next step
this.uploadParts.push({
partNumber: uploadUrlRep.partNumber,
eTag: response.headers.get('ETag'),
});
}
else{
//Handle the error here
reject();
}

resolve();
}
}

```

