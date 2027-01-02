---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c733cc1c4ac2257c1f4c2ea7cbee650a76201a1446396a9bc625dbb2d391067
title: FileUploadAndDownloadSecuritySettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-fileuploadanddownloadsecuritysettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-fileuploadanddownloadsecuritysettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50303656f5cc7f156b060212b4348b66eff7c8abf417189d674a010ea72dbc00
products:
  - Salesforce Platform
---

# FileUploadAndDownloadSecuritySettings

Represents the security settings for uploading and downloading files.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

FileUploadAndDownloadSecuritySettings components have the suffix `.settings` and are stored in the `settings` folder.

## Version

Introduced in API version 39.0.

## Fields

### cmsDispositions

- **Type:** [FileTypeDispositionAssignmentBean[]](#filetypedispositionassignmentbean-type)
- **Required:** No

### dispositions

- **Type:** [FileTypeDispositionAssignmentBean[]](#filetypedispositionassignmentbean-type)
- **Required:** No
- **Introduced:** API version 39.0
- **Description:** Represents the metadata used to manage filetype behavior.

### noHtmlUploadAsAttachment

- **Type:** boolean
- **Required:** Yes
- **Introduced:** API version 39.0
- **Description:** Indicates whether to allow HTML uploads as attachments or document records.

## FileTypeDispositionAssignmentBean Type

Represents the metadata used to manage filetype behavior.

### Fields

#### behavior

- **Type:** FileDownloadBehavior (enumeration of type string)
- **Required:** Yes
- **Description:** One of the following values:

- DOWNLOAD
- EXECUTE
- HYBRID

The following filetypes are a security risk and can not have EXECUTE behavior:

- EXE
- FLASH
- HTML
- RFC822
- SVG
- TXML
- UNKNOWN
- WEBVIEW
- XHTML
- XML

#### fileType

- **Type:** FileType (enumeration of type string)
- **Required:** Yes
- **Description:** Although more filetypes exist, these are the only ones supported by FileTypeDispositionAssignmentBean

- AVI
- EXCEL
- EXCEL_X
- EXE
- FLASH
- HTML
- INSIGHT
- MOV
- MP3
- MP4
- MPEG
- PDF
- POWER_POINT
- POWER_POINT_X
- RFC822
- SVG
- TXML
- UNKNOWN
- WAV
- WEBVIEW
- WMA
- WMV
- WORD
- WORD_X
- XHTML
- XML

#### securityRiskFileType

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates filetypes that cannot have behavior set to EXECUTE, due to security risks. This field is read-only.

## Declarative Metadata Sample Definition

The following is an example of a FileUploadAndDownloadSecuritySettings component.

```
<FileUploadAndDownloadSecuritySettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <dispositions>
        <behavior>HYBRID</behavior>
        <fileType>AVI</fileType>
        <securityRiskFileType>false</securityRiskFileType>
    </dispositions>
    <dispositions>
        <behavior>HYBRID</behavior>
        <fileType>WORD</fileType>
        <securityRiskFileType>false</securityRiskFileType>
    </dispositions>
    <dispositions>
        <behavior>HYBRID</behavior>
        <fileType>WORD_X</fileType>
        <securityRiskFileType>false</securityRiskFileType>
    </dispositions>
    <dispositions>
        <behavior>DOWNLOAD</behavior>
        <fileType>EXE</fileType>
        <securityRiskFileType>true</securityRiskFileType>
    </dispositions>
    <dispositions>
        <behavior>DOWNLOAD</behavior>
        <fileType>HTML</fileType>
        <securityRiskFileType>true</securityRiskFileType>
    </dispositions>
    <dispositions>
        <behavior>DOWNLOAD</behavior>
        <fileType>WEBVIEW</fileType>
        <securityRiskFileType>true</securityRiskFileType>
    </dispositions>
    <dispositions>
        <behavior>DOWNLOAD</behavior>
        <fileType>RFC822</fileType>
        <securityRiskFileType>true</securityRiskFileType>
    </dispositions>
    <dispositions>
        <behavior>HYBRID</behavior>
        <fileType>MOV</fileType>
        <securityRiskFileType>false</securityRiskFileType>
    </dispositions>
    <dispositions>
        <behavior>HYBRID</behavior>
        <fileType>MP3</fileType>
        <securityRiskFileType>false</securityRiskFileType>
    </dispositions>
    <dispositions>
        <behavior>HYBRID</behavior>
        <fileType>MP4</fileType>
        <securityRiskFileType>false</securityRiskFileType>
    </dispositions>
    <dispositions>
        <behavior>HYBRID</behavior>
        <fileType>MPEG</fileType>
        <securityRiskFileType>false</securityRiskFileType>
    </dispositions>
    <dispositions>
        <behavior>HYBRID</behavior>
        <fileType>PDF</fileType>
        <securityRiskFileType>false</securityRiskFileType>
    </dispositions>
    <dispositions>
        <behavior>HYBRID</behavior>
        <fileType>POWER_POINT</fileType>
        <securityRiskFileType>false</securityRiskFileType>
    </dispositions>
    <dispositions>
        <behavior>HYBRID</behavior>
        <fileType>POWER_POINT_X</fileType>
        <securityRiskFileType>false</securityRiskFileType>
    </dispositions>
    <dispositions>
        <behavior>DOWNLOAD</behavior>
        <fileType>SVG</fileType>
        <securityRiskFileType>true</securityRiskFileType>
    </dispositions>
    <dispositions>
        <behavior>DOWNLOAD</behavior>
        <fileType>FLASH</fileType>
        <securityRiskFileType>true</securityRiskFileType>
    </dispositions>
    <dispositions>
        <behavior>DOWNLOAD</behavior>
        <fileType>TXML</fileType>
        <securityRiskFileType>true</securityRiskFileType>
    </dispositions>
    <dispositions>
        <behavior>DOWNLOAD</behavior>
        <fileType>UNKNOWN</fileType>
        <securityRiskFileType>true</securityRiskFileType>
    </dispositions>
    <dispositions>
        <behavior>HYBRID</behavior>
        <fileType>WAV</fileType>
        <securityRiskFileType>false</securityRiskFileType>
    </dispositions>
    <dispositions>
        <behavior>HYBRID</behavior>
        <fileType>WMA</fileType>
        <securityRiskFileType>false</securityRiskFileType>
    </dispositions>
    <dispositions>
        <behavior>HYBRID</behavior>
        <fileType>WMV</fileType>
        <securityRiskFileType>false</securityRiskFileType>
    </dispositions>
    <dispositions>
        <behavior>DOWNLOAD</behavior>
        <fileType>XHTML</fileType>
        <securityRiskFileType>true</securityRiskFileType>
    </dispositions>
    <dispositions>
        <behavior>HYBRID</behavior>
        <fileType>EXCEL</fileType>
        <securityRiskFileType>false</securityRiskFileType>
    </dispositions>
    <dispositions>
        <behavior>HYBRID</behavior>
        <fileType>EXCEL_X</fileType>
        <securityRiskFileType>false</securityRiskFileType>
    </dispositions>
    <dispositions>
        <behavior>DOWNLOAD</behavior>
        <fileType>XML</fileType>
        <securityRiskFileType>true</securityRiskFileType>
    </dispositions>
    <noHtmlUploadAsAttachment>false</noHtmlUploadAsAttachment>
</FileUploadAndDownloadSecuritySettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
   <types>
       <members>FileUploadAndDownloadSecurity</members>
       <name>Settings</name>
   </types>
   <version>39.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

