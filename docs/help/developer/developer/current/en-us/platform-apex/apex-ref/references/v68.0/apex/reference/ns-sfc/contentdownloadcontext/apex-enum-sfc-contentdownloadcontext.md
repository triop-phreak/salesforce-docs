---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 541e8572c8a5508303dfc10723e628f58f112d03c080ea75150832c2e3f1d5c6
title: ContentDownloadContext Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-sfc/contentdownloadcontext/apex-enum-sfc-contentdownloadcontext.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-sfc-contentdownloadcontext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9347c9b4d5b2dfd57200ceb972f387602c8005b0516a0951fcdf6de8207d5f41
products:
  - Salesforce Platform
---

# ContentDownloadContext Enum

This enum specifies the download context.

## Usage

If the operationContext is `CONTENT`, `CHATTER`, `DELIVERY`, `S1`, or `MOBILE`, it can be used in a shepherd servlet as a query parameter. It’s possible for a user to change the query parameters. If a user enters a value other than `CONTENT`, `CHATTER`, `DELIVERY`, `S1`, or `MOBILE`, the value is treated as the default value `CONTENT`.

Users can’t set query parameters to `REST_API`, `SOQL`, or `RETRIEVE`, so these values can be assumed to be accurate.

## Enum Values

The Sfc.ContentDownloadContext enum value identifies the content download context. The enum value is provided as a query parameter in the file download servlet. The following are the values of the `Sfc.ContentDownloadContext` enum.

|Value|Description|
|-----|-----------|
|`CHATTER`|Download from Chatter.|
|`CONTENT`|Default value. Downloads from the Salesforce CRM Content product.|
|`DELIVERY`|Download of a content delivery.|
|`REST_API`|Download from the Connect API (`/connect/files/${fileId}/content` endpoint). Used in both Android and iOS apps.|
|`RETRIEVE`|Retrieve VersionData from SObject API.|
|`S1`|Download from Lightning Experience.|
|`SOQL`|Select VersionData from SOQL.|

