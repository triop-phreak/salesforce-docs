---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63da0c3f9187ff34ed4ee6ef48fc591475f3fe7ff354dd6f0f611faacf3af244
title: Error Handling and Best Practices
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/uploadfilestoamazons3/psc-custom-lwc-error-handling.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/psc-custom-lwc-error-handling.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0baf4690a71194747f9e40c43b7675fc39c2f5c8794bc534a7cd9b5b206067a8
products:
  - Public Sector
---

# Error Handling and Best Practices

If a user cancels the upload or an error occurs during the process, the LWC should call the abort file upload API to clean up any partially uploaded data in S3.

See [abortFileUpload(repositoryId, fileId, uploadId)](https://developer.salesforce.com/docs/industries/public-sector-dev/apex-reference/ns-publicsectrsltn/contenthubfileuploadconnect/apex-publicsectrsltn-contenthubfileuploadconnect-abortfileuploadmethod.md) to learn about the signature and parameters of the method.

## Best Practices

-   Parallel Uploads: For multi-part uploads, use Promise.all() in JavaScript to upload multiple chunks in parallel to improve performance.
-   E-tags: Ensure the ETag list is correctly stored and ordered by partNumber before sending it to the completion API.

