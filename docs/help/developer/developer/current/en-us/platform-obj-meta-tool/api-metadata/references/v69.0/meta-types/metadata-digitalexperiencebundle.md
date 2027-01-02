---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67fae6daa198c153029cd4525c94a3a5c665e9390a9e4ff58090e0e920023e29
title: DigitalExperienceBundle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-digitalexperiencebundle.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-digitalexperiencebundle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c89f875474e8eb0d6499b48050c7af4abaa633cc32464fa9697f6b2e431c1adf
products:
  - Salesforce Platform
---

# DigitalExperienceBundle

Represents a text-based code structure of your organization’s workspaces, organized by workspace type, and each workspace’s content items.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

DigitalExperienceBundle components have the suffix `.digitalExperience` and are stored in the `digitalExperiences` folder.

DigitalExperienceBundle uses workspaces and content types to organize your data in a content-focused structure.

- Workspace: For enhanced Lightning Web Runtime (LWR) sites, a collection of related content items that form the site when combined with data from the [DigitalExperienceConfig](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-digitalexperienceconfig.md) metadata type.
  For Salesforce CMS, a collection of related content items contained in a general workspace.
  For Marketing Cloud, a collection of related content items contained in a marketing or general workspace.
  > **Note:** The maximum length for a workspace name is 80 characters.
- Workspace type: A way to categorize different kinds of workspaces. For example, the workspace type for enhanced LWR sites is `site`, and the workspace type for marketing workspaces in Marketing Cloud is `marketing`. The workspace type determines which content types are available in the workspace. In the DigitalExperienceBundle folder structure, all workspaces of a given type are under that workspace type. `site`, `marketing`, and `general` are the supported workspace types.
- Content types: A way to categorize different kinds of content in a workspace. For example, all routes in an enhanced LWR site are stored under a content type folder called `sfdc_cms__route`. Similarly, forms for a marketing workspace are stored under a content type folder called `sfdc_cms__form`.
- Content items: For enhanced LWR sites, the individual settings and site components that make up an enhanced LWR site. For example, each of the routes in an enhanced LWR site is a single content item.
  For marketing workspaces, the content items used in marketing campaigns. For example, each form in a workspace is a single content item.

Here’s an example of the DigitalExperienceBundle structure.

DigitalExperienceBundle folder structure

When retrieved, DigitalExperienceBundle contains workspace type folders (1) under the digitalExperiences folder.

The marketing folder contains one or more workspace folders (2), each representing a marketing workspace in Marketing Cloud. The site folder contains one or more workspace folders (3), each representing the workspace for an individual enhanced LWR site. Each workspace folder contains an `XML` file with information about the workspace, such as the label. For enhanced LWR sites, be sure to keep the label value in sync with the site’s network name.

Each workspace folder also contains several content type folders that represent each of the different content types (4) used in that workspace. For example, marketing workspaces support landing pages, forms, emails, and referenced images and branding.

Finally, each content type folder can contain one or more content subfolders. Each content subfolder can contain additional subfolders and several files that, when combined, represent an individual content item, such as a specific view (5).

- A `_meta.json` file that contains the metadata for the content item. Use the `_meta.json` file to learn the location of a content item within the workspace, or to move the content item to another location, including creating a new location for the content item. You can also use the `_meta.json` file to view a content item’s parent-child relationships, to move the content item from one parent to another, or to remove a parent-child relationship entirely.
- A `content.json` file that contains the primary version of the content item. Each `content.json` file includes values for the content item’s type, title, and content body. Use this file to edit the content’s properties on your local machine or scratch org and then deploy.
- If applicable, additional `JSON` files that represent variants of the content item, such as language translations.

**note:** Before you deploy the DigitalExperienceBundle in a target org, make sure that any translated variants of content in the target org are also in the source org. If the target org contains a `JSON` file for a translated variant that isn’t in the source org, deploying the DigitalExperienceBundle fails.

The `_meta.json` file contains several properties:

| Property | Description |
| --- | --- |
| `apiName` | - **Field Type**: string - **Description**: Required. The name of the associated content item. The `apiName` allows only alphanumeric and underscore characters and must begin with a letter. You can use an `apiName` one time per content type in a given workspace. For example, a single workspace can contain both a view named “home” and a route named “home” but can’t contain two views named “home”. |
| `parent` | - **Field Type**: string - **Description**: The developer name of the content item’s parent. If the content item doesn’t have a parent, then either the parent value is blank or the parent property isn’t displayed at all. |
| `path` | - **Field Type**: string - **Description**: The location of the content item within the workspace’s folder structure. The value is blank for content types at the root level, such as `appPage` and `site`. |
| `type` | - **Field Type**: string - **Description**: Required. The full name of the content type from which the content item was created. The type is prefixed with `sfdc_cms__`. For example, all views in a site workspace have the content type `sfdc_cms__view`. |

## Version

Introduced in API version 56.0.

## Special Access Rules

In Experience Cloud, you can use DigitalExperienceBundle for enhanced LWR sites created in Winter ’23 or later. For Aura sites and other LWR sites, use the [ExperienceBundle](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-experiencebundle.md) (recommended) or the [SiteDotCom](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sitedotcom.md) metadata types. Packaging is unsupported for enhanced LWR sites.

In Salesforce CMS and in Marketing Cloud, you must have a contributor role in a workspace to retrieve it. For Marketing Cloud, you can package the content of general and marketing workspaces, including landing pages, forms, and emails (and their associated images and branding).

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** Contains the description of the workspace.

### digitalExperienceFolderShares

- **Type:** [DigitalExperienceFolderShares](#digitalexperiencefoldershares-type)
- **Required:** No
- **Description:** The list of folders in the source marketing workspace that are shared with target marketing workspaces.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required.

### modules

- **Type:** [DigitalExperienceModuleCollection](#digitalexperiencemodulecollection-type)
- **Required:** No

### spaceResources

- **Type:** [DigitalExperience[]](#digitalexperience-type)
- **Required:** No
- **Description:** The list of resources in this DigitalExperienceBundle. Each resource represents a content type, such as views, routes, themes, and languageSettings.

## DigitalExperience Type

Represents content in the bundle. When retrieved as part of DigitalExperienceBundle, DigitalExperience represents all content for the requested workspace or workspaces. When retrieved on its own, DigitalExperience represents only the content types you specify.

This subtype 

When you retrieve DigitalExperience, the folder structure matches that of DigitalExperienceBundle, with only the specified content returned.

### Parent Type

This type extends [MetadataWithContent](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadatawithcontent.md) and inherits its fields.

### Fields

#### fileName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

#### filePath

- **Type:** string
- **Required:** No
- **Description:** Path to the file within the artifact folder.

#### format

- **Type:** string
- **Required:** Yes
- **Description:** Required.

## DigitalExperienceFolderShare Type

Represents a folder in a source marketing workspace that’s shared with other target marketing workspaces.

### Version

Introduced in API version 61.0.

### Fields

#### folderPath

- **Type:** string
- **Required:** Yes
- **Description:** The root folder of the shared workspace. The allowed value is `_root`.

#### sharedWith

- **Type:** [SharedWith[]](#sharedwith-type)
- **Required:** No
- **Description:** The list of target workspaces that the source workspace is shared with.

## DigitalExperienceFolderShares Type

### Fields

#### digitalExperienceFolderShare

- **Type:** [DigitalExperienceFolderShare[]](#digitalexperiencefoldershare-type)
- **Required:** No

## DigitalExperienceModule Type

### Fields

#### fullyQualifiedName

- **Type:** string
- **Required:** Yes

#### moduleConfig

- **Type:** string
- **Required:** No

#### status

- **Type:** ManagedContentSpaceModuleStatusEnum (enumeration of type string)
- **Required:** Yes

## DigitalExperienceModuleCollection Type

### Fields

#### module

- **Type:** [DigitalExperienceModule[]](#digitalexperiencemodule-type)
- **Required:** No

## SharedWith Type

Represents a target marketing workspace that the source marketing workspace is shared with.

### Version

Introduced in API version 61.0.

### Fields

#### fullyQualifiedName

- **Type:** string
- **Required:** Yes
- **Description:** The target workspace that the source workspace is shared with. It uses the format `workspace_type`/`target_workspace_name`. For example, `marketing/Workspace2`.

## Declarative Metadata Sample Definition

The following is an example of a DigitalExperienceBundle component.

```
<?xml version="1.0" encoding="UTF-8"?>
<DigitalExperienceBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <description>content</description>
    <label>isv1</label>
</DigitalExperienceBundle>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>site/isv1</members>
        <name>DigitalExperienceBundle</name>
    </types>
    <version>56.0</version>
</Package>
```

## Usage

**tip:** Before you update the `JSON` files of an Experience Builder site, we recommend making a copy of the site’s folder as a backup.

To retrieve and deploy DigitalExperienceBundle, use legacy sfdx commands.

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

