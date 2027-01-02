---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed4a176f2048f0493295a46eceb3288b93cf3dbad102b732f5e2d8676d311cf9
title: External Storage Search Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-external-storage-search-result.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-external-storage-search-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: abdce7e94c310b854bf912a595703ea2eb08864b5b96275f042cb943e0bf22d0
products:
  - Public Sector
---

# External Storage Search Result

Describes a single document that matched an external storage search, including where the content lives, why it matched, and how it maps back to a Salesforce record.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`contentDocumentIds`|String[]|Salesforce `ContentDocument` IDs associated with this result. A single external file can map to more than one `ContentDocument` when multiple orgs stamp the same S3 object.|Big, 68.0|68.0|
|`contentType`|String|MIME content type of the matched document, such as `application/pdf`.|Big, 68.0|68.0|
|`endTimeMs`|Long|End of the matching segment for audio or video content, in milliseconds from the start of the file. Null for non-media content.|Big, 68.0|68.0|
|`excerpt`|String|Snippet of text from the document that shows the matched content in context.|Big, 68.0|68.0|
|`externalDocumentInfo2`|String|S3 URI that maps to `ContentVersion.ExternalDocumentInfo2`. Use this value to find the Salesforce record that corresponds to the external document.|Big, 68.0|68.0|
|`pageNumber`|Integer|One-based page or slide number where the match was found. Populated for paged formats such as PDF and presentations; null for non-paged content.|Big, 68.0|68.0|
|`relevanceScore`|Double|Relevance of the match on a scale from 0.0 to 1.0, where 1.0 is the most relevant.|Big, 68.0|68.0|
|`sourceUrl`|String|Full source URL for the matched document.|Big, 68.0|68.0|
|`startTimeMs`|Long|Start of the matching segment for audio or video content, in milliseconds from the start of the file. Null for non-media content.|Big, 68.0|68.0|
|`title`|String|Document title as returned by the search provider.|Big, 68.0|68.0|

