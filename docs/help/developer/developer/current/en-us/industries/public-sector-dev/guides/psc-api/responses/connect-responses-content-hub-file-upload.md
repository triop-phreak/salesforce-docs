---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb15ca8c5cdd39f5f0c4a5d025a1a2ec834642224593c70b30517a05a90bb2dd
title: Content Hub File Upload Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-content-hub-file-upload.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-content-hub-file-upload.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ebbccadc3525898c73e64727ea40ef351fdc17e6126df8076870ca861151df5c
products:
  - Public Sector
---

# Content Hub File Upload Output

Output representation for Content Hub File Upload.

## JSON Example


```nolang
{
    "code": 201,
    "contentDocumentId": "069xx0000004CH6",
    "contentDocumentLinkId": null,
    "contentVersionId": "068xx0000004CH6AAM",
    "isSuccess": true,
    "message": "The file null has been uploaded at 00Dxx0000006Gnj-sfdcroot/onlyCases/simple/sf_agent_1741704735043.png"
}
```

## Properties

|Property Name|Description|
|-------------|-----------|
|isSuccess|Indicates whether the request succeeded (true) or failed (false).|
|contentVersionId|The content version ID generated at the server side for the file being uploaded.|
|contentDocumentId|The content document ID generated at the server side for the file being uploaded.|
|contentDocumentLinkId|The content document link ID, which maintains the link between contextId and Content Document ID.|
|code|The status code that represents the status of the request.|
|message|The message that explains why the request failed or a related message.|

