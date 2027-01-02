---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a19180ce9484b25d0c08138508bd1e4528777835214f52794351e642dc1f3782
title: EnhancedNotesSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-enhancednotessettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-enhancednotessettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25ab80dc3f5977d767cbda0ba37489942a6645a944d8a277055ec77bd8ff14d7
products:
  - Salesforce Platform
---

# EnhancedNotesSettings

Represents an org’s enhanced note settings, such as enabling enhanced notes and enabling tasks in enhanced notes.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

EnhancedNotesSettings values are stored in the `EnhancedNotes.settings` file in the `settings` directory.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Version

Introduced in API version 47.0.

## Fields

### enableEnhancedNotes

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether enhanced notes are enabled `(true)` or not `(false)`. With enhanced notes, users can relate a note to multiple records, access version history, and enjoy enhanced format options. Users must have the Use New Notes permission to use enhanced notes.

Default value is `true`.

### enableTasksOnEnhancedNotes

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users can create tasks from notes `(true)` or not `(false)`. In the Salesforce app, users can create a task from a note by swiping a line on the note. Alternatively, they can tap in the toolbar to add or update the status of an action item. Users must have the Use New Notes permission to use enhanced notes.

Default value is `true`.

## Declarative Metadata Sample Definition

The following is an example of the `EnhancedNotesSettings.settings` file:

```
<?xml version="1.0" encoding="UTF-8"?>
<EnhancedNotesSettings xmlns="http://soap.sforce.com/2006/04/metadata">
	<enableEnhancedNotes>true</enableEnhancedNotes>
	<enableTasksOnEnhancedNotes>true</enableTasksOnEnhancedNotes>
</EnhancedNotesSettings>
```

## Example Package Manifest

The following is an example package manifest used to deploy or retrieve the EnhancedNotesSettings metadata:

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
	<types>
 <members>EnhancedNotes</members>
 <name>Settings</name>
	</types>
	<version>47.0</version>
</Package>
```

