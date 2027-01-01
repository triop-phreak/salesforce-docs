---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7123afda47e521ce726afb5e13be4647ecb1802a27d482c61ed0a913ac46eb1
title: getPictureAsync({Object}cameraSettings, {String}source)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_getpictureasync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_getpictureasync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 185290cd1f1807afb87935e22aea3baff10cee40b5b24c532e8b5a1c933260d8
description: Loads the device's default camera and gets the image URI. It can also read images from the device image gallery.
products:
  - Consumer Goods
release: "264"
---
# getPictureAsync({Object}cameraSettings, {String}source)

Loads the device's default camera and gets the image URI. It can also read images from the device image gallery.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

cameraSettings

Type: JSON Object

Contains two properties:

- `quality`: Defines the quality of the image captured. It must be a number from 0 through 100. Value 100 provides full resolution with no loss from file compression whereas value 0 provides a low-resolution image. Any other value is invalid. The default value as 40.
- `encodingType`: Defines the encoding type of the image returned. The value of the parameter must be a string either 'jpeg' or 'png'. Any other values are considered invalid. The default value is 'jpeg'.

source

Type: String

Determines whether the camera is used or the built-in image library is used. The values of this parameter are CAMERA, IMAGE\_LIBRARY, or null. Both the values CAMERA and IMAGE\_LIBRARY are stored in the IMAGE\_SOURCE. The `getPictureFromLibraryAsync`API calls the `getPictureAsync` API with the parameter IMAGE\_LIBRARY to read images from the device image gallery. If the IMAGE\_LIBRARY parameter is used, then the returned image is copied instead of getting moved to the applications temporary cache folder. The supported types of the copied image are either 'jpeg' or 'png'. Images of type other than 'jpeg' or 'png' are rejected. Also, if the image file is larger than 10 MB, it's rejected.

## Return Value

A promise. If invalid input parameters are provided, the promise is rejected.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

```
Facade.getPictureAsync({quality:20, encodingType:'jpeg'}).then(
function(imageURI) {
// Do something with the image url provided ;
// In Android, example imageURI = file:///storage/emulated/0/Android/data/com.salesforce.industries.offlineapp/cache/1395835803979.jpg
// In ios, example imageURI = file:///var/mobile/Applications/7D13E650-ACE8-43A0-B23B-1825A5231C2D/tmp/cdv_photo_002.jpg
},
function(err) {
console.log(err);
});
```