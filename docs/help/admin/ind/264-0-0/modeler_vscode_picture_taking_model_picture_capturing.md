---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d3ad2e6a65791259fb6609807c7ed985eb21349e10c352fd14434c50c1887b4
title: Model Picture Capturing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_picture_taking_model_picture_capturing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_picture_taking_model_picture_capturing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2dfed38fdd7d5c1890e51a101134d111813f96733e0a49599faba4ad0f2f5f0f
description: The images captured with the Consumer Goods offline mobile app are stored in the same structure as attachment files and a thumbnail is created. The database stores only the path where the image is stored as a BLOB string. The images are deleted if you delete or discard the record that contains the BLOB string with the path.
products:
  - Consumer Goods
release: "264"
---
# Model Picture Capturing

The images captured with the Consumer Goods offline mobile app are stored in the same structure as attachment files and a thumbnail is created. The database stores only the path where the image is stored as a BLOB string. The images are deleted if you delete or discard the record that contains the BLOB string with the path.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21888e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21888e54 ">To model picture capturing</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21888e54 ">Customizer, Admin</td>

          </tr>
        </tbody>
      </table>

1. Add an attachment list item with simple properties to the attachment List Object. The blobtable attribute in SimpleProperty element is required at run time to determine the correct path structure in the file system.
    
    When you take a picture, the Framework API Facade.getPictureAsync() loads the device's default camera and fetches the image URI. An object is passed as the parameter to the API with the quality and encodingType properties.
    
    To define the quality of the captured image, specify a number between 0 and 100. Default is 20. 100 provides full resolution with no loss from file compression and 0 renders a low-resolution image. If no value is specified, it takes the default value. To define the encoding type of the returned image, specify JPEG or PNG. Default is JPEG.
    
    The API returns a promise. If you specify invalid input parameters, the promise is rejected. The result will be the path of the image taken.
2. Assign the path value to the simple property of type DomBlob (mediaPath, for example).
    
    When you tap Save, the list item is stored and the image is copied to the appropriate attachment path. If you tap Discard, the app removes the picture.
3. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example LoCallAttachments list object sample code:

```
<ListObject name="LoCallAttachments" generateLoadMethod="true" schemaVersion="1.1">
  <DataSource name="DsLoCallAttachments" />
  <Item objectClass="LiCallAttachments" />
  <Methods>
    <Method name="beforeSaveAsync" />
    <Method name="afterSaveAsync" />
    <Method name="afterLoadAsync" />
    <Method name="beforeLoadAsync" />
    <Method name="afterDoValidateAsync" />
    <Method name="beforeDoValidateAsync" />
    <Method name="loadAsync" />
    <Method name="saveAsync" />
    <Method name="calculateDistance" />
    <Method name="getCameraSettings" />
    <Method name="capturePicture" />
<!–-details skipped for brevity-->
  </Methods>
</ListObject>
```

LiCallAttachments list item sample code:

```
<ListItem name="LiCallAttachments">
  <SimpleProperties>
<!–-details skipped for brevity-->
    <SimpleProperty name="attachmentTextPKey" type="DomPKey" dataSourceProperty="attachmentTextPKey" />
    <SimpleProperty name="attachmentText" type="DomText" dataSourceProperty="attachmentText" />
    <SimpleProperty name="attachmentBlobPKey" type="DomPKey" dataSourceProperty="attachmentBlobPKey" />
    <SimpleProperty name="attachmentBlob" type="DomBlob" dataSourceProperty="attachmentBlob" blobTable="ClbAttachmentBlob" blobPKeyField="attachmentBlobPKey" />
  </SimpleProperties>
</ListItem>
```

This code example shows how you can add an attachment item to the list of attachments. The method takes the current customer and path from getPictureAsync() as its parameters.

```
* @function capturePicture
 * @this LoCallAttachments
 * @kind TODO_ADD_BUSINESS_OBJECT_TYPE
 * @async
 * @namespace CORE
 * @param {Object} cameraSettings
 * @param {DomBool} openGallery
 * @returns promise
 */
function capturePicture(cameraSettings, openGallery){
    var me = this;
    ///////////////////////////////////////////////////////////////////////////////////////////////
    //                                                                                           //
    //               Add your customizing javaScript code below.                                 //
    //                                                                                           //
    ///////////////////////////////////////////////////////////////////////////////////////////////
    
var promise;

if(openGallery == "1"){
  promise = Facade.getPictureFromLibraryAsync(cameraSettings);
}
else{
  promise = Facade.getPictureAsync(cameraSettings);
}

// Do something with the image url provided
// In Android, example imageURI = file:///storage/emulated/0/Android/data/cgcloud.ngm.com/cache/1395835803979.jpg
// In ios, example imageURI = file:///var/mobile/Applications/7D13E650-ACE8-43A0-B23B-1825A5231C2D/tmp/cdv_photo_002.jpg 
// JSON will be in this formart {"width":1024,"height":768,"path":"BpaAttachmentBlob/0020000000002jot.jpg"}

    ///////////////////////////////////////////////////////////////////////////////////////////////
    //                                                                                           //
    //               Add your customizing javaScript code above.                                 //
    //                                                                                           //
    ///////////////////////////////////////////////////////////////////////////////////////////////

    return promise;
}
```