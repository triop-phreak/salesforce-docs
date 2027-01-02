---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c6454a474e9a286aabe68243d8dea9e2562561d429f56601fad635743d0f128
title: MailMergeSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-mailmergesettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-mailmergesettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ffd3938810a5e96d42c6670e968386c80538e22111bb87fb0fee6b4e37a15fc9
products:
  - Salesforce Platform
---
# MailMergeSettings

Represents the settings for Extended Mail Merge functionality.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

A MailMerge component file has the suffix `MailMerge.settings` and is stored in the `settings` directory.

## Version

Introduced in API version 51.0.

Before API version 51.0, fields from MailMergeSettings were found within OrgSettings components.

## Fields

### enableExtendedMailMerge

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Salesforce Classic product, Extended Mail Merge, is enabled (`true`) or not (`false`). Use Extended Mail Merge to generate Microsoft Word documents — such as form letters or address labels — from Salesforce records using Word document templates. Default value is `false`.

### saveMailMergeDocsAsSalesforceDocs

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether mail-merged documents are saved to the My Personal Documents folder of the user who generated the mail merge. (`true`) or not (`false`). If (`false`), only documents over 3 MB are saved to the user’s documents folder. Smaller documents are emailed to the user. Default value is (`false`).

## Declarative Metadata Sample Definition

The following is an example of a MailMergeSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<MailMergeSettings xmlns="http://soap.sforce.com/2006/04/metadata" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
    <enableExtendedMailMerge>true</enableExtendedMailMerge>
</MailMergeSettings>
```

## Example Package Manifest

The following is an example package manifest used to deploy or retrieve mail merge settings metadata for an organization:

```
<?xml version="1.0" encoding="UTF-8"?> 
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
 <types>
 <members>MailMerge</members>
 <name>Settings</name>
 </types>
 <version>62.0</version> 
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see Settings. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

