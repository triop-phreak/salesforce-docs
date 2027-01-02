---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c2c038d6049d450add832130fa3f445f17866ba00bf822370a8bc636631de2d
title: MilestoneType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-milestonetype.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-milestonetype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f632d01e5b24d14308b90508d8f96b70b0d0869b6c9e9f0d1566a689edbd1385
products:
  - Salesforce Platform
---
# MilestoneType

Represents the name and description of a milestone, which you can use in an entitlement process to track important steps in cases.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

Milestone types are stored in the `milestoneTypes` directory of the corresponding package directory. The extension is `.milestoneType`.

## Version

[MilestoneType](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-milestonetype.md) is available in API version 27.0 and later.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** The description of the milestone.

### recurrenceType

- **Type:** MilestoneTypeRecurrenceType (enumeration of type string)
- **Required:** No
- **Introduced:** API version 29.0
- **Description:** The type of recurrence for the milestone.
- **Possible values:**
  - **none** — Specifies no recurrence for the milestone. The milestone occurs only one time until the entitlement process exits.
  - **recursIndependently** — Specifies independent recurrence for the milestone.
  - **recursChained** — Specifies sequential recurrence for the milestone.

## Declarative Metadata Sample Definition

Here’s a sample milestone type.

```
<?xml version="1.0" encoding="UTF-8"?>
<MilestoneType xmlns="http://soap.sforce.com/2006/04/metadata">
    <description>First Response Time</description>
</MilestoneType>
```

And, here’s the sample `package.xml` file that references the MilestoneType component definition:

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>* or a valid name of a milestone type</members>
        <name>MilestoneType</name>
    </types>
    <version>29.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

