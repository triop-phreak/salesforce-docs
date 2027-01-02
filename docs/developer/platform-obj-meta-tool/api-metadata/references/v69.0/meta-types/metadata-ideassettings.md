---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9b1d2d8da7910f7a6c1fc3c275378ef3d18a8ee8954a785528ccc7699f59294
title: IdeasSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-ideassettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-ideassettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51a11c317eec3e59070f7cd75eb09a6ac287b767eea28355c4108693b027c82a
products:
  - Salesforce Platform
---

# IdeasSettings

Represents the metadata used to manage settings for Ideas.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

`IdeasSettingsIdeas.settings` in the `settings` folder of the corresponding package directory. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

IdeasSettings

## Ideas

Represents settings for Ideas and Idea Themes.

## Fields

### enableChatterProfile

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 29.0
- **Description:** Indicates that the Chatter user profile is used for Ideas user profiles. If `enableChatterProfile` is `true`, the `ideasProfilePage` value must not be specified. If `enableChatterProfile` is `false`, then specify a `ideasProfilePage` value, otherwise the Ideas zone profile is used.

### enableHtmlIdea

- **Type:** boolean
- **Required:** No

### enableIdeaMultipleCategory

- **Type:** boolean
- **Required:** No

### enableIdeas

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Ideas is enabled (`true`) or not (`false`).

### enableIdeasControllerExtensions

- **Type:** boolean
- **Required:** No

### enableIdeasReputation

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 28.0
- **Description:** Indicates whether Reputation is enabled (`true`) or not (`false`). You can’t enable IdeasReputation without enabling the Ideas Reputation permission in your organization.

### enableIdeaThemes

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Idea Themes is enabled (`true`) or not (`false`).

### halfLife

- **Type:** double
- **Required:** No
- **Description:** Indicates how quickly old ideas drop in ranking on the Popular Ideas subtab. The half-life setting determines how the number of days after which old ideas drop in ranking on the Popular Ideas subtab, to make room for ideas with more recent votes. A shorter half-life moves older ideas down the page faster than a longer half-life.

### ideasProfilePage

- **Type:** string
- **Required:** No
- **Introduced:** API version 29.0
- **Description:** The name of the Visualforce page to use for a custom Ideas user profile, if `enableChatterProfile` is `false`. If `enableChatterProfile` is `false`, then specify a `ideasProfilePage` value, otherwise the Ideas zone profile is used.

## Declarative Metadata Sample Definition

The following is an example `ideas.settings` metadata file:

```
<?xml version="1.0" encoding="UTF-8"?>
<IdeasSettings xmlns="http://soap.sforce.com/2006/04/metadata">
   <enableIdeaThemes>true</enableIdeaThemes>
   <enableIdeas>true</enableIdeas>
   <enableIdeasReputation>true</enableIdeasReputation>
   <enableChatterProfile>false</enableChatterProfile>
   <ideasProfilePage>name of Visualforce page</ideasProfilePage>
   <halfLife>2.6</halfLife>
</IdeasSettings>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

