---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d33418afe4f8fa3697f2aa951b49de3aaf73191b1c7e7844f1f33f467802c00f
title: Picture Taking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_picture_taking.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_picture_taking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bbbcdee0b0b99fc9c5c30d9001dd253a7d07c37a749a84c7880a97c349fe4253
description: Model a picture taking process that allows picture taking, saving, deletion, and replication of pictures.
products:
  - Consumer Goods
release: "264"
---
# Picture Taking

Model a picture taking process that allows picture taking, saving, deletion, and replication of pictures.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

You can take pictures from the Consumer Goods Cloud offline mobile app and save them as attachments in the app. You can also delete or view the image in full screen mode by using the context menu options that are available with a long tap of the MediaControlList element.

The picture capturing feature is implemented by using the generic Cordova camera API. The following image shows the image capture workflow in the Consumer Goods Cloud offline mobile app and the simulator app.

![image capturing workflow on CG Cloud offline mobile app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/cg_mobile_picture_capture_workflow.png)

## PictureCapturing in Simulator App

Hardware emulation and storage access (HESA) provides emulation for picture capturing for each workspace. You can specify the relative path to the image specified for a workspace in the referenceImagePath attribute in appl/config/config.json in your Modeler workspace and the Framework Facade API.

When you call Facade.getPictureAsync() on the simulator app of an event, it returns the relative path of the configured picture as the default picture. In the relative path <timestamp> is the exact time when getPictureAsync() is called. This means, every time you call getPictureAsync(), the timestamp is updated.

After the path of the picture is returned, the picture can be stored or deleted.

## Sketches on Attached Images in Simulator App

After you attach a picture from the image gallery or a picture captured by using your device camera, to a visit in the simulator app, when you draw or sketch on the attached image, the simulator app doesn’t save the sketches. To save the sketches on attached images in the simulator app, perform a sync before you sketch on the attached image.

- **[Model Picture Capturing](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_picture_taking_model_picture_capturing.htm&release=264.0.0&type=5)**  
    The images captured with the Consumer Goods offline mobile app are stored in the same structure as attachment files and a thumbnail is created. The database stores only the path where the image is stored as a BLOB string. The images are deleted if you delete or discard the record that contains the BLOB string with the path.