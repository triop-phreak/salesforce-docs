---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2cc6dadc54c240903a158fa47d302619a3150d67a420d1324edc1e415e680b96
title: File Extract
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-file-extract.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-file-extract.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b1c4c6f7fa26e756db9c334d9452ad27f6e1ad1a36ad50184e4ae9ca1a92c9c
products:
  - Public Sector
---

# File Extract

Returns the extraction status, extracted data (if extraction succeeded), and the created DCI record ID (if applicable).

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`dciRecordId`|String|ID of the created Document Checklist Item record. Returned only when the input included a recordId and DCI creation succeeded.|Big, 67.0|67.0|
|`extractedData`|String|Data extracted from the input file, in JSON format. Returned only when extractionStatus is EXTRACTED.|Big, 67.0|67.0|
|`extractionStatus`|String|Always returned. Indicates whether data was extracted from the file. Values are:<br/> <ul><li>`EXTRACTED`—Document AI returned data and created a Document Checklist Item record (if applicable).</li><li>`SKIPPED`—Extraction was skipped because the file didn't meet requirements. When the status is `SKIPPED`, `extractedData` and `dciRecordId` aren't returned. See `skipReason` for details.</li></ul>|Big, 67.0|67.0|
|`skipReason`|String|Returned only when `extractionStatus` is `SKIPPED`. Specifies why extraction was skipped. Values are:<br/> <ul><li>`FILE_TOO_LARGE`—File exceeds the 10 MB size limit.</li><li>`UNSUPPORTED_MIME`—File type isn't supported. Supported types: application/pdf, image/jpeg, and image/png.</li></ul>|Big, 67.0|67.0|

**See Also**  


-   [Intelligent Application Processing Extract (POST)](https://developer.salesforce.com/docs/industries/public-sector-dev/resources/connect-resources-intelligent-application-processing-extract.md)

