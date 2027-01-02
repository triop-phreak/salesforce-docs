---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bbf54774bd36bdc5c6580ef03a1c1aea43e5154e337435106e4a446e54b58d32
title: Connect REST API Release Notes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/guides/connect-rest-api/intro_release_notes.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_release_notes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05c8e227575b9f800d042a49b1e7d604d5f8466092fed9a31a6205d54d4e92fa
products:
  - Salesforce Platform
---
# Connect REST API Release Notes

Use the Salesforce Release Notes to learn about the most recent updates and changes to Connect REST API.

## Spring ’27 (v69.0)

### Core Changed Response Schemas

These Core response schemas are changed.

#### Custom Domain Pending Configuration Detail

This response schema has this new property.

- `pendingConfigurationOption`—Pending configuration option. Values are: `CdnPartner`, `ExternalHttps`, `NoHttps`, and `SitesRuntime`

#### Notification

This response schema has this new property.

- `tier`—Tier identifying delivery priority and presentation urgency for push notifications.

### CMS Changed Endpoints

These CMS endpoints are changed.

#### Get folder items, filtering by original authoring platforms

Make a GET request to the existing `/connect/cms/folders/{folderId}/folder-items` with the new `sourceContexts` parameter.

### CMS Changed Response Schemas

These CMS response schemas are changed.

#### Managed Content Space Folder Item Content Summary

This response schema has this new property.

- `sourceContext`—Original authoring platform for the content.

### Experience Cloud Sites New and Changed Endpoints

These Experience Cloud Sites endpoints are new or changed.

#### Delete an Experience Cloud Builder site

Make a POST request to the new `/connect/communities/{communityId}/delete` endpoint.

#### Get a list of Experience Cloud sites, filtered by experience framework type

Make a GET request to the existing `/connect/communities` endpoint with the new `frameworkType` query parameter.

### Experience Cloud Sites Changed Response Schemas

These Experience Cloud Sites schemas are changed.

#### Community

This response schema has these new properties.

- `createdBy`—ID of the user who created the site.
- `createdDate`—Date when the site was created.
- `frameworkType`—Type of framework that the site was built on.

## Winter ’27 (v68.0)

### Core New and Changed Endpoints

These Core endpoints are new and changed.

#### Validate the input parameters used to initiate an org sign-up in the Environment Hub

Make a GET request to the existing `/connect/environment-hub/signup-member-validation/{username}` endpoint with the new `orgType` query parameter.



### Core Changed Response Schemas

These Core response schemas are changed.

#### Environment Hub Sign-up Member Validation

This response schema has this new property.

- `ldvOrgTemplateId`—Template ID for `ldv` org types. Otherwise, null.

#### NotificationAction

This response schema has this new property.

- `pushEnabled`—Specifies if the action is enabled for push notification (`true`) or not (`false`).

### CMS New and Changed Endpoints

These CMS endpoints are new and changed.

#### Create a folder

Make a POST request to the new `/connect/cms/folders` endpoint.

#### Get collection metadata for a channel

Make a GET request to the new `/connect/cms/delivery/channels/{channelId}/collections/{collectionKeyOrId}/metadata` endpoint.

#### Get collection metadata for a site

Make a GET request to the new `/connect/sites/{siteId}/cms/delivery/channels/{channelId}/collections/{collectionKeyOrId}/metadata` endpoint.

#### Get folder items

Make a GET request to the new `/connect/cms/folders/{folderId}/folder-items` endpoint.

#### Get information about an import or export job

Make a GET request to the new `/connect/cms/content/jobs/{jobId}` endpoint.

#### Asynchronously bulk delete managed content folders and items for a managed content space

Make a POST request to the new `/connect/cms/spaces/{contentSpaceId}/items/delete` endpoint.

#### Expose managed content as metadata so it can be accessed through Metadata API

Make a POST request to the new `/connect/cms/contents/metadata` endpoint.

#### Get a single managed content item for a managed content space

Make a GET request to the new `/connect/cms/spaces/{contentSpaceId}/contents/single-item/{contentTypeFQN}` endpoint.

#### Update a managed content folder

Make a PATCH request to the existing `/connect/cms/folders/{folderId}` endpoint.

#### Delete a managed content folder

Make a DELETE request to the existing `/connect/cms/folders/{folderId}` endpoint.

#### Get a managed content rendition for a channel

Make a GET request to the new `/connect/cms/delivery/channels/{channelId}/contents/{contentKeyOrId}/renditions/{renditionType}` endpoint.

#### Delete a managed content space asynchronously

Make a DELETE request to the existing `/connect/cms/spaces/{contentSpaceId}` endpoint.

### CMS Changed Request Schemas

These CMS request schemas are changed.

#### Managed Content Input

This request schema has these new properties.

- `externalSource`—External source of the content.
- `folderPath`—Workspace-relative path of an existing folder where content is created.

#### Managed Content Variant Update Input

This request schema has this new property.

- `externalSource`—External source of the content.

### CMS Changed Response Schemas

These CMS response schemas are changed.

#### Managed Content Document

This response schema has this new property.

- `source`—Source of the managed content.

#### Managed Content Folder Summary

This response schema has these new properties.

- `name`—Name of the managed content folder. Returned only in the response to creating managed content.
- `path`—Path of the managed content folder relative to the workspace root. Returned only in the response to creating managed content.

#### Managed Content Variant

This response schema has these new properties.

- `deliveryUrls`—Delivery channels that produce a public delivery URL for the media (image) content, each paired with its absolute URL. Empty for non-media content types or when no delivery channel can be resolved.
- `source`—Source of the managed content.

### Files and Folders New and Changed Endpoints

These Files and Folders endpoints are new and changed.

#### Create a content body

Make a POST request to the new `/connect/files/content-body` resource.

#### Upload a chunk of binary Data

Make a POST request to the new `/connect/files/content-body/{contentBodyId}/chunked` endpoint.

#### Archive or unarchive a file

Make a PATCH request to the existing `/connect/files/{fileId}` endpoint with the new `isArchived` query parameter.

### Files and Folders Changed Request Schemas

These Files and Folders request schemas are changed.

#### File Input

This request schema has this new property.

- `isArchived`—Specifies whether the file is archive (`true`) or not (`false`). Only supported for PATCH.

### Files and Folders Changed Response Schemas

These Files and Folders response schemas are changed.

#### Abstract File

This response schema has this new property.

- `isArchived`—Specifies whether the file is archive (`true`) or not (`false`).
