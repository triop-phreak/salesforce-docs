---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7a092f10411dc628964535c2e6895ebeb6b1e6b81b32f5efe13453c3c8ab846
title: GenAiPromptTemplateActv
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-genaiprompttemplateactv.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-genaiprompttemplateactv.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13161a39f5243a505363acfed8b755125fe2102107ec0edd79d069bbcce56e62
products:
  - Salesforce Platform
---

# GenAiPromptTemplateActv

Represents the activation status of a Salesforce-provided prompt template.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

`GenAiPromptTemplateActv` components have the suffix `.genAiPromptTemplateActivation` and are stored in the `genAiPromptTemplateActivations` folder.

## Version

Introduced in API version 60.0.

## Special Access Rules

GenAiPromptTemplate is available only if Prompt Builder is enabled in your org and you have the Prompt Template Manager permission.

## Fields

### accessLevel

- **Type:** GenAiPromptTemplateActvAccessLevel (enumeration of type string)
- **Required:** Yes
- **Description:** Indicates which users can access the Salesforce-provided prompt template.
- **Possible values:**
  - **Allowed** — Users with access to Prompt Builder can see the prompt template.
  - **Blocked** — Only admin users with access to Prompt Builder can see the prompt template.

### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Name of the activation record. This name can contain only underscores and alphanumeric characters. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

### masterLabel

- **Type:** string
- **Required:** No
- **Description:** A user-friendly name for GenAiPromptTemplateActv, which is defined when the GenAiPromptTemplateActv is created.

### templateDeveloperName

- **Type:** string
- **Required:** Yes
- **Description:** Name of the Salesforce-provided prompt template that the activation record is associated with.

## Declarative Metadata Sample Definition

The following is an example of a GenAiPromptTemplateActv component.

```
<?xml version="1.0" encoding="UTF-8"?>
<GenAiPromptTemplateActv xmlns="http://soap.sforce.com/2006/04/metadata">
    <MasterLabel> Activation Record for Prompt Template </MasterLabel>
    <PromptTemplateDeveloperName>einstein_gpt__introductionLeadEmail
    </PromptTemplateDeveloperName>
    <DeveloperName>HideIntroductionLeadEmail</DeveloperName>
    <Description>Status of template </Description>
    <AccessLevel>BLOCKED</AccessLevel>
</GenAiPromptTemplateActv>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <name>GenAiPromptTemplateActv</name>
        <members>HideIntroductionLeadEmail.genAiPromptTemplateActivation</members>
    </types>
    <version>60.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

