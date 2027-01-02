---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6223c37ac381cabbcf4ed67435c27ddb6709068e434c1c785ce0dd1b4870c887
title: ConnectApi.BannerPhotoInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-banner-photo.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-banner-photo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ccb813990951d036832d87dac47412c8819169bc9ad0c199a0393e7f58b7f25a
products:
  - Salesforce Platform
---

# ConnectApi.BannerPhotoInput

A banner photo.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`cropHeight`|Integer|Height of the crop rectangle in pixels.|Optional|36.0|
|`cropWidth`|Integer|Width of the crop rectangle in pixels.|Optional|36.0|
|`cropX`|Integer|X position of the crop rectangle from the left edge of the image in pixels. Top left is position (0,0).|Optional|36.0|
|`cropY`|Integer|Y position of the crop rectangle from the top edge of the image in pixels. Top left is position (0,0).|Optional|36.0|
|`fileId`|String|18 character ID of an existing file. The key prefix must be 069 and the file must be an image and be smaller than 2 GB. Images uploaded on the Group page and on the User page don’t have file IDs and therefore can’t be used.|Required|36.0|
|`versionNumber`|Integer|Version number of an existing file. If not provided, the latest version is used.|Optional|36.0|

