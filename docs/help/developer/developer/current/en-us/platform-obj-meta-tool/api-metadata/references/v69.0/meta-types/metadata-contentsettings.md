---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 299fbb52210c9ea53e5b2eb4d99b540697ee6bfc42e577ac5743d34da8550319
title: ContentSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-contentsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-contentsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9123c063d3a39cefeb9d824d912da8af6b99099ac61818790c2661546d19587c
products:
  - Salesforce Platform
---

# ContentSettings

Represents content settings for an org.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

`ContentSettings` values are stored in the `contentsettings.settings` file in the `settings` folder. The `.settings` files are different from other named components, because there’s only one settings file for each settings component.

## Version

Introduced in API version 48.0.

## Fields

### enableChatterFileLink

- **Type:** boolean
- **Required:** No
- **Description:** When `true`, allows users to share files via links. When set to `false`, users can’t use file sharing. Default is `true`.

### enableCMSC2CConnections

- **Type:** boolean
- **Required:** No
- **Description:** When `true`, allows org to enable Salesforce CMS Cloud to Cloud Connections.

### enableCMSSfRoleHierarchyPref

- **Type:** boolean
- **Required:** No

### enableContent

- **Type:** boolean
- **Required:** No
- **Description:** When `true`, allows org to enable Content.

### enableContentAutoAssign

- **Type:** boolean
- **Required:** No
- **Description:** When `true`, allows org to auto assign Content feature licenses to users.

### enableContentDistForPortalUsers

- **Type:** boolean
- **Required:** No
- **Description:** When `true`, allows portal users to create Content Deliveries for managed files in a library.

### enableContentDistPwOptionsBit1

- **Type:** boolean
- **Required:** No
- **Description:** When `true`, allow using with `ContentDistPasswordOptionsBit2` to set up one of three possible delivery security options.

### enableContentDistPwOptionsBit2

- **Type:** boolean
- **Required:** No
- **Description:** When `true`, allow using with `ContentDistPasswordOptionsBit1` to set up one of three possible delivery security options.

### enableContentDistribution

- **Type:** boolean
- **Required:** No
- **Description:** When `true`, allows the Content Delivery user permission to be enabled for users. Content deliveries let users create links to share files externally, with optional security settings.

### enableContentHubAWSS3Pref

- **Type:** boolean
- **Required:** No

### enableContentHubSearchPref

- **Type:** boolean
- **Required:** No

### enableContentHubUploadAWSS3Pref

- **Type:** boolean
- **Required:** No

### enableContentSupportMultiLanguage

- **Type:** boolean
- **Required:** No
- **Description:** When `true`, enables content to support multiple languages.

### enableContentWorkspaceAccess

- **Type:** boolean
- **Required:** No
- **Description:** When `true`, content libraries are visible in the API and UI for users who have read access to libraries, even if they don't have access to the original Salesforce CRM Content app.

### enableDeleteFileInContentPacks

- **Type:** boolean
- **Required:** No
- **Description:** When `true`, enables an org preference that allows a file's owner to delete the file, which is included in one or more content packs. The default setting is based on the org.

### enableFileIngestToDataCloud

- **Type:** boolean
- **Required:** No

### enableFileShareSetByRecord

- **Type:** boolean
- **Required:** No
- **Description:** When `true`, files shared to records default to Set by Record.

### enableFilesUsrShareNetRestricted

- **Type:** boolean
- **Required:** No
- **Description:** When `true`, files respect user sharing settings. Files shared with users with **SharedUsers** visibility are only accessible to users who are members of the Experience Cloud site the file was created in.

### enableJPGPreviews

- **Type:** boolean
- **Required:** No
- **Description:** When `true`, attempts to use other SVG alternative formats such as JPG as preview images.

### enableLibraryManagedFiles

- **Type:** boolean
- **Required:** No
- **Description:** When `true`, controls the ability to publish files created in Chatter with a Content Library (ContentWorkspace). The library can manage the file.

### enableLWCFileUpload

- **Type:** boolean
- **Required:** No

### enableLWCFileUploadInFlows

- **Type:** boolean
- **Required:** No

### enableMaliciousFileNotifications

- **Type:** boolean
- **Required:** No

### enableMContentManagedDomainPref

- **Type:** boolean
- **Required:** No

### enableSecureSalesforceFiles

- **Type:** boolean
- **Required:** No

### enableShowChatterFilesInContent

- **Type:** boolean
- **Required:** No
- **Description:** When `true`, allows users to search for Chatter files in content.

### enableSiteGuestUserToUploadFiles

- **Type:** boolean
- **Required:** No
- **Description:** When `true`, site guest users can upload files.

### enableUploadFilesOnAttachments

- **Type:** boolean
- **Required:** No
- **Description:** When `true`, shows the **New File** button on the Attachments related lists to upload files, rather than legacy Attachments.

### setValidContentTypeForAtchDocDownload

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 50.0
- **Description:** When `true`, enables an org preference that controls whether the Content-Type HTTP response header is set to a valid content type during file and attachment downloads. If `false` the response header is set to the value that the user provided during file upload. Values provided by the user can be invalid. If the content type provided by the user isn’t a valid content type, the system tries to determine a valid content type based on the file name extension.

### skipContentAssetTriggers

- **Type:** boolean
- **Required:** No
- **Description:** When `true`, disables content trigger execution and custom validation on content assets.

### skipContentAssetTriggersOnDeploy

- **Type:** boolean
- **Required:** No
- **Description:** When `true`, disables content trigger execution when deploying content assets.

## Declarative Metadata Sample Definition

The following is an example of a Content.settings file.

```
<ContentSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableChatterFileLink>true</enableChatterFileLink>
    <enableCMSC2CConnections>true</enableCMSC2CConnections>
    <enableContent>true</enableContent>
    <enableContentAutoAssign>true</enableContentAutoAssign>
    <enableContentDistForPortalUsers>true</enableContentDistForPortalUsers>
    <enableContentDistribution>true</enableContentDistribution>
    <enableContentSupportMultiLanguage>false</enableContentSupportMultiLanguage>
    <enableContentWorkspaceAccess>true</enableContentWorkspaceAccess>
    <enableFileShareSetByRecord>true</enableFileShareSetByRecord>
    <enableFilesUsrShareNetRestricted>true</enableFilesUsrShareNetRestricted>
    <enableJPGPreviews>true</enableJPGPreviews>
    <enableLibraryManagedFiles>true</enableLibraryManagedFiles>
    <enableShowChatterFilesInContent>true</enableShowChatterFilesInContent>
    <enableSiteGuestUserToUploadFiles>true</enableSiteGuestUserToUploadFiles>
    <enableUploadFilesOnAttachments>true</enableUploadFilesOnAttachments>
    <skipContentAssetTriggers>true</skipContentAssetTriggers>
    <skipContentAssetTriggersOnDeploy>true</skipContentAssetTriggersOnDeploy>
</ContentSettings>
```

The following is an example `ContentSettings.xml` manifest that references the ContentSettings definitions:

```
<?xml version="1.0" encoding="UTF-8"?>
<ContentSettings xmlns=
    <types>
        <members>Content</members>
        <name>Settings</name>
    </types>
    <version>48.0</version>
</ContentSettings>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

