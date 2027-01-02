---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 869487c638f77416fea8905a86cc4b2961ba51ceda3ee56bb75413080794b35d
title: DocumentGenerationSetting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-documentgenerationsetting.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-documentgenerationsetting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 574ab0d7ce7bbfba65d939dfd301ed1a382e1d99b78f1e72164591b339545396
products:
  - Salesforce Platform
---

# DocumentGenerationSetting

Represents an org's settings for automatic document generation from templates.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

DocumentGenerationSetting components have the suffix `documentGenerationSetting` and are stored in the `documentGenerationSettings` folder. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 52.0.

## Special Access Rules

DocumentGenerationSetting is available if your org has the DocGen platform license and related addon and user licenses.

Server-side document generation isn't enabled by default, and selecting `isServerSideDocGenEnabled` isn't sufficient. To enable this feature, see the [Request Access to Server-Side Document Generation](https://help.salesforce.com/apex/HTViewSolution?urlname=Request-Access-to-Server-Side-Document-Generation&language=en_US) knowledge article.

## Fields

### batchDocGnrnPctLimitPerHour

- **Type:** double
- **Required:** No

### documentTemplateLibraryName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the library that stores the document templates to which this setting applies.

### generationMechanism

- **Type:** GenerationMechanism (enumeration of type string)
- **Required:** No
- **Description:** Specifies how and where a document is generated.

The default is `ClientSide`.
- **Possible values:**
  - **ClientSide** — Generates documents in the browser with an optional preview.
  - **ServerSide** — Generates documents on the server and attaches them to the objects for which they're generated.

### guestAccessNamedCredential

- **Type:** string
- **Required:** No
- **Description:** Specifies the named credential that lets guest users generate documents.

### inProgDocGenRqstTmot

- **Type:** int
- **Required:** No
- **Description:** The time interval (in hours) after which InProgress`DocumentGenerationProcess` records (single point or batch request) are terminated and the request status is updated to Failed. Specify a valid whole number between 1 and 24. The default value is set to 6.

### isBatchDocGnrnEnabled

- **Type:** boolean
- **Required:** No

### isInProgRqstTmotEnab

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the InProgress DocGen Request Time Out (hrs) is enabled (`true`) or not (`false`).

### isServerSideDocGenEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Enables server-side document generation if the prerequisite license is present in the org.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. Specifies a name for the setting, such as `DocGen`.

### previewType

- **Type:** PreviewType (enumeration of type string)
- **Required:** No
- **Description:** Specifies the format of previews of generated documents.

The default is `PDF`.
- **Possible values:**
  - **PDF** — Displays how the generated document looks in PDF format.
  - **Thumbnail** — Displays a miniature representation of the generated document.

## Declarative Metadata Sample Definition

The following is an example of a DocumentGenerationSetting component.

```
<?xml version="1.0" encoding="UTF-8"?>
<DocumentGenerationSetting xmlns="http://soap.sforce.com/2021/10/metadata">
   <documentTemplateLibraryName>DocgenDocumentTemplateLibrary</documentTemplateLibraryName>
   <masterLabel>DocGen</masterLabel>
</DocumentGenerationSetting>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2021/10/metadata">
    <types>
        <members>DocumentGeneration</members>
        <name>Settings</name>
    </types>
    <version>53.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type doesn’t support the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

