---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3fe95110f5f1df7b483dc895d94dd204272da7cc88d61cb988748618903f9c75
title: File Upload
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/fileUpload/aura-file-upload.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-file-upload.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0bee0c9bf2930adffe1a337ccda3752cca80e669a93357e9e20cdd21c006fc05
products:
  - Salesforce Platform
---
# File Upload

**`lightning:fileUpload`**

A file uploader for uploading and attaching files to records.

For Aura components only. For LWC development, use [`lightning-file-upload`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-file-upload.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App


**Develop**


A `lightning:fileUpload` component provides an integrated way for users to upload multiple files. The file uploader includes drag-and-drop functionality and filtering by file types.

This component implements styling from [file selector](https://v1.lightningdesignsystem.com/components/file-selector) in the Lightning Design System.

To associate an uploaded file to a record, specify the `recordId` attribute. Uploaded files are available in Files Home under the Owned by Me filter and on the record's Attachments related list on the record detail page. If you don't specify the `recordId` attribute, the file is private to the uploading user.

Although all file formats that are supported by Salesforce are allowed, you can restrict the file formats using the `accept` attribute.

This example creates a file uploader that allows multiple PDF and PNG files to be uploaded. Make the component available to record pages by implementing `flexipage:availableForRecordHome` and `force:hasRecordId`. The `recordId` is inherited from the record page where the component is used, where the file is uploaded to.

Provide a comma-separated list of file extensions using `filetype`. Note that setting a value without square brackets is deprecated and can lead to unexpected behavior.

```html
<aura:component implements="flexipage:availableForRecordHome,force:hasRecordId">
  <aura:attribute name="filetype" type="List" default="['.png', '.jpg', '.jpeg']" />
  <aura:attribute name="multiple" type="Boolean" default="true" />
  <aura:attribute name="disabled" type="Boolean" default="true" />
  <aura:attribute name="recordId" type="String" />
  <lightning:fileUpload
    label="Attach receipt"
    name="fileUploader"
    multiple="true"
    accept="{!v.filetype}"
    recordId="{!v.recordId}"
    onuploadfinished="{!c.handleUploadFinished}"
  />
</aura:component>
```

You must handle the `onuploadfinished` event, which is fired when the upload is finished.

```javascript
({
  handleUploadFinished: function (cmp, event) {
    // Get the list of uploaded files
    var uploadedFiles = event.getParam("files");
    alert("Files uploaded : " + uploadedFiles.length);

    // Get the file name
    uploadedFiles.forEach((file) => console.log(file.name));
  },
});
```

`event.getParam("files")` returns a list of uploaded files with the properties `name` and `documentId`.

- `name`: The file name in the format `filename.extension`, for example, account.jpg.
- `documentId`: The ContentDocument Id in the format `069XXXXXXXXXXXX`.

When a guest user uploads files, the returned list includes only the names of the files and does not return `documentId`.

After you select the files to upload, the Upload Files dialog displays the upload progress. You can dismiss it by clicking the x icon or the Done button. Use the `onuploadfinished` event handler to customize what happens after your files upload successfully and the Upload Files dialog is dismissed, such as displaying a toast using `lightning:notificationsLibrary`. If your record page displays the Notes & Attachments panel, your uploaded files automatically appear there after the page is refreshed.

## File Upload Limits

By default, you can upload up to 10 files simultaneously unless your Salesforce admin has changed that limit. The org limit for the number of files simultaneously uploaded is a minimum of 1 file and a maximum of 25 files. The maximum file size that you can upload is 10 GB.

In Experience Builder sites, the file size limits are lower than the default 10 GB, and they depend on your site’s URL configuration. If you use the `my.site.com` URL provided by Salesforce, the size limit per file is 128 MB. If you create a custom domain, the size limit is 500 MB. For more information, see [Configure a Custom Domain and CDN in Salesforce Help](https://help.salesforce.com/s/articleView?id=commerce.comm_configure_cdn_and_custom_domains.htm). The allowed file size limits and types also follow the settings determined by site file moderation.

## Enable Guest Users to Upload Files

By default, guest users can’t upload files and don’t have access to objects and their associated records.

To enable guest users to upload files, enable the org preference Allow site guest users to upload files. From Setup, in the Quick Find box, enter `Salesforce Files`, and select General Settings. Select Allow site guest users to upload files. However, even if you enable this setting, guest users can’t upload files to a record unless guest user sharing rules are in place.

To use `lightning:fileUpload` for LWR sites with LWR and guest enabled sites, you must also select Use the File Upload Lightning web component for LWR sites.

The Secure guest user record access org preference prevents access to records by guest users. As a result, if you specify the `recordId` in the `lightning:fileUpload` component, the file fails to upload because the guest user doesn't have access to the record.

To enable guest users to upload files to a record, the org admin can create a custom field on the ContentVersion object. The field type can be text or picklist. The API name of the custom field must end with `fileupload__c`. For example, you can use the API name `Guest_Record_fileupload__c` for the custom field.

Specify the `fileFieldName` and `fileFieldValue` attributes in `lightning:fileUpload` to store a value in the custom field in the ContentVersion object. For example, set `fileFieldName` to `Guest_Record_fileupload__c`. Set `fileFieldValue` to a value that can be used in Apex to associate the file to the record.

You can omit the `recordId` attribute when specifying `fileFieldName` and `fileFieldValue` attributes. However, if you provide the `recordId`, `fileFieldName` and `fileFieldValue` attributes, the record ID is ignored if the uploading user is a guest user.

If you don't provide the `recordId` or `fileFieldName` and `fileFieldValue` attributes, the uploaded file is private to an authenticated user.

This example specifies `recordId`, `fileFieldName`, and `fileFieldValue` for behavior that supports authenticated users and guest users for uploading files to records.

```html
<aura:component implements="flexipage:availableForRecordHome,force:hasRecordId">
  <aura:attribute name="filetype" type="List" default="['.png', '.jpg', '.jpeg']" />
  <aura:attribute name="multiple" type="Boolean" default="true" />
  <aura:attribute name="disabled" type="Boolean" default="true" />
  <aura:attribute name="recordId" type="String" />
  <aura:attribute name="encryptedToken" type="String" />
  <lightning:fileUpload
    label="Attach receipt"
    name="fileUploader"
    multiple="true"
    accept="{!v.filetype}"
    recordId="{!v.recordId}"
    fileFieldName="Guest_Record_fileupload__c"
    fileFieldValue="{!v.encryptedToken}"
    onuploadfinished="{!c.handleUploadFinished}"
  />
</aura:component>
```

Use Apex in your client-side controller to get the value of the custom field.

When guest users upload files, the component returns `ContentVersionId` and not `ContentDocumentId`.

For more information, see [Files Best Practices and Considerations for Guest Users](https://help.salesforce.com/articleView?id=networks_files_best_practices.htm) in Salesforce Help.

## Usage Considerations

`lightning:fileUpload` doesn't support uploading multiple files at once on Android devices.

This component isn't supported in Lightning Out or standalone apps, and displays as a disabled input. Additionally, if the `Don't allow HTML uploads as attachments or document records` security setting is enabled for your organization, the file uploader can't be used to upload files with the following file extensions: .htm, .html, .htt, .htx, .mhtm, .mhtml, .shtm, .shtml, .acgi, .svg. For more information, see [Configure File Upload and Download Security Settings](https://help.salesforce.com/s/articleView?id=experience.admin_files_type_security.htm) in Salesforce Help.

If an error is detected on the client side, the file upload dialog shows an informative error message. For example, the message informs you if you try to upload a file type that isn't on the `accept` list. If an error is detected on the server side, you see a generic "Can't upload file" error. For example, you get this error if you don't provide a valid record ID or the upload violates a validation rule.

We recommend that you add one or more record types to the ContentVersion object in your org. When record types are present, the file uploader enables you to provide details about the file and shows any error messages from the server. This feature is useful if your org uses Apex triggers or validation rules for file uploads, or has required custom fields in the ContentVersion object. You can fix errors or provide required information to complete the upload without reuploading the file.

On mobile devices, file upload doesn't work correctly when there's a required custom field in the ContentVersion object. To avoid this limitation, try one of these workarounds.

- Make the custom field optional
- Set a default value for the custom field
- Use code to populate the field after file upload

For external users, the component doesn't follow an object's org-wide default (OWD) settings and instead relies on the sharing hierarchy. Even when an object's OWD is set to Public Read/Write, external users can't add files to the object. To provide access for external users, [create a sharing set](https://help.salesforce.com/s/articleView?id=platform.networks_setting_light_users.htm).

## See Also

[_Salesforce Help_: Configure File Upload and Download Security Settings](https://help.salesforce.com/s/articleView?id=experience.admin_files_type_security.htm)

[_Salesforce Help_: Files Best Practices and Considerations for Guest Users](https://help.salesforce.com/articleView?id=platform.networks_files_best_practices.htm)

[_Salesforce Help_: Sharing Rule Types](https://help.salesforce.com/articleView?id=platform.security_sharing_rule_types.htm)

[Guest User Record Access Development Best Practices](https://www.learnexperiencecloud.com/s/article/Guest-User-Record-Access-Development-Best-Practices)



**Specifications**



