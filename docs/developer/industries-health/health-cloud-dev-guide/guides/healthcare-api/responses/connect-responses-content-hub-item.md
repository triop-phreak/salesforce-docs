---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef0922a4b176bd3ba6e9efefbef29d87e999c937a65c00c8900cb086423b2a05
title: Content Hub Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-content-hub-item.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-content-hub-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ea91ee3b5aaf063ef13c749a6adb8c44aeeb32b540461ed449a6c2f591bedc6
products:
  - Health
---

# Content Hub Item

Represents an individual item, such as a folder or file, inside a Content Hub repository.

## Properties

|Property Name|Type|Description|
|-------------|----|-----------|
|`contentSize`|Long|Size of the item content in bytes. Null or zero for folders.|
|`externalId`|String|Durable identifier of the item in its external data source.|
|`fileExtension`|String|File extension without a leading dot.|
|`fileType`|String|Classifier for the file type.|
|`isFolder`|Boolean|Specifies whether the item is a folder (`true`) or a file (`false`).|
|`modifiedDate`|String|Timestamp when the content was last modified, in RFC 822 timezone format.|
|`name`|String|Name of the item.|
|`title`|String|Title of the item.|

