---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7861b12a218b313156d19285cbb18c95d989c2a48c6a9afbc0f8dc5dff52a48c
title: Complete the Upload
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/uploadfilestoamazons3/psc-custom-lwc-complete-upload.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/psc-custom-lwc-complete-upload.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 100e490c457a30900f7a38775401053133132a552c94af3fdf893de0ce9e2b55
products:
  - Public Sector
---

# Complete the Upload

Once all content is transferred to S3, the LWC invokes the complete upload API in Salesforce.

In this step, the ContentDocument reference is created in your org. See [completeFileUpload(repositoryId, inputRep)](https://developer.salesforce.com/docs/industries/public-sector-dev/apex-reference/ns-publicsectrsltn/contenthubfileuploadconnect/apex-publicsectrsltn-contenthubfileuploadconnect-cmpltfileuploadmethod.md) to learn about the signature and parameters of the method.

