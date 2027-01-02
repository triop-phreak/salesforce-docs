---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03a9485f41524a3a719b07182b3c85f238bbe4d4e7a07777fd98208abc51c107
title: CaseSubjectParticle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-casesubjectparticle.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-casesubjectparticle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9108c5ac582f9e287767db38a749f1014d975dcf77e30a00309019c24764e15
products:
  - Salesforce Platform
---

# CaseSubjectParticle

Represents the Social Business Rules custom format for the **Case Subject** field on cases created from inbound social posts.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

CaseSubjectParticle components have the suffix `.CaseSubjectParticle` and are stored in the `CaseSubjectParticles` folder.

## Version

Introduced in API version 41.0.

## Fields

### index

- **Type:** int
- **Required:** Yes
- **Description:** Required. The order in which the custom **Case Subject** is generated, meaning if the social network is 0 and the social message is 1, then the subject generates as `Twitter | Tweet`.

### textField

- **Type:** string
- **Required:** No
- **Description:** Specifies inbound social content added to **Case Subject** in case records.

### type

- **Type:** CaseSubjectParticleType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Specifies the custom **Case Subject** format from which inbound social content appears in case records.
- **Possible values:**
  - **ProvidedString**
  - **Source**
  - **MessageType**
  - **SocialHandle**
  - **SocialNetwork**
  - **Sentiment**
  - **RealName**
  - **Content**
  - **PipeSeparator**
  - **ColonSeparator**
  - **HyphenSeparator**

## Declarative Metadata Sample Definition

This is a sample of a `.CaseSubjectParticle` file.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns=http://soap.sforce.com/2006/04/metadata"">
    <types>
        <members>*</members> 
        <name>CaseSubjectParticle</name>
    </types>
    <version>41.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type doesn’t support the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

