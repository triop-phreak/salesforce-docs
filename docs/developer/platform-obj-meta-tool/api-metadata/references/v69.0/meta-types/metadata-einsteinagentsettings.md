---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3f7e887928de7e128ba2ce18dee0c2be54fbfe1766482de84d804c9947e22bb
title: EinsteinAgentSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-einsteinagentsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-einsteinagentsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77756f3b755068ad476ebd4ed088b7041b9a6b192d77d13a2a4f77b9f9d7bbd5
products:
  - Salesforce Platform
---

# EinsteinAgentSettings

Represents settings for Einstein classification apps, Einstein Case Classification and Einstein Case Wrap-Up, in an org.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

EinsteinAgentSettings values are stored in the `EinsteinAgent.settings` file in the `settings` folder. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 52.0.

In API version 52.0, we renamed CaseClassificationSettings components to EinsteinAgentSettings components to reflect how we consolidated settings for Einstein Case Classification and Einstein Case Wrap-Up. CaseClassificationSettings components are available in API version 47.0 through 51.0.

## Fields

### einsteinAgentRecommendations

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Einstein classification apps are enabled in your org. The default value is `false`.

### realTimeClassificationEnabled

- **Type:** boolean
- **Required:** No

### reRunAttributeBasedRules

- **Type:** boolean
- **Required:** No
- **Description:** If `true`, skills-based routing rules are run after Einstein Case Classification automatically updates field values. The default value is `false`.

### runAssignmentRules

- **Type:** boolean
- **Required:** No
- **Description:** If `true`, assignment rules are run after Einstein Case Classification automatically updates field values. The default value is `false`.

### summariesUserLanguage

- **Type:** boolean
- **Required:** No

### summarizationCopilot

- **Type:** boolean
- **Required:** No

### summarizationRecs

- **Type:** boolean
- **Required:** No

### unifiedSummarization

- **Type:** boolean
- **Required:** No

### voiceWrapUpRecs

- **Type:** boolean
- **Required:** No

## Declarative Metadata Sample Definition

The following is an example of a EinsteinAgentSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<EinsteinAgentSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <einsteinAgentRecommendations>true</einsteinAgentRecommendations>
    <reRunAttributeBasedRules>true</reRunAttributeBasedRules>
    <runAssignmentRules>true</runAssignmentRules>
</EinsteinAgentSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>EinsteinAgent</members>
        <name>Settings</name>
    </types>
    <version>52.0</version>
</Package>
```

