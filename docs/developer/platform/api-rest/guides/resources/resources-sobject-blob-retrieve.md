---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 267c7ebf1bbbe6e4dd88ca0e8b2f1ca0db0503b74684277b8de74aa018bccd34
title: sObject Blob Get
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-sobject-blob-retrieve.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-blob-retrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f477e12bd300020f926c379ba58fa3bb07057d484c99224462e001e401aae126
products:
  - Salesforce Platform
---

# sObject Blob Get

Gets the specified blob field from an individual record and returns it as binary data. Only certain standard objects have blob fields, such as Attachment, ContentNote, ContentVersion, Document, Folder, and Note.

**note:** The sObject Blob Get resource isn’t compatible with Composite API requests, because it returns binary data instead of data in JSON or XML formats. Instead, make individual sObject Blob Get requests to retrieve blob data.

## Syntax

**URI:** `/services/data/vXX.X/sobjects/sObject/id/blobField`

**Formats:** Binary data

**HTTP Method:** GET

**Authentication:** `Authorization: Bearer token`

**Parameters:** none required

## Example

For an example of retrieving blob data from a Document, see [Get Blob Data](https://developer.salesforce.com/docs/platform/api-rest/do-me/dome-sobject-blob-retrieve.md).

**See Also**  


-   [Object Reference for the Salesforce Platform](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/)

