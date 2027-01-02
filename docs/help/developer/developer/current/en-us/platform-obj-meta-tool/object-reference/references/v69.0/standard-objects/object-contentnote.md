---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e97bb2d2f082156899cdc6d5389d36ef6c77f91ad349fb6d59570d519ac441fe
title: ContentNote
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-contentnote.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentnote.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c33986b4efd57bbcd8a4b4f269258d89b3df2995c217a27b46884f19bd18e137
products:
  - Salesforce Platform
---

# ContentNote

Represents a note created with the enhanced note-taking tool, released in Winter ’16.

## Version

Introduced in API version 32.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `search()`, `update()`

## Special Access Rules
- - Notes must be enabled.

## Fields

### Content

- **Type:** base64
- **Properties:** Create, Nillable, Update
- **Description:** The content or body of the note, which can include properly formatted HTML or plain text. When a document is uploaded or downloaded via the API, it must be base64 encoded (for upload) or decoded (for download). Any special characters within plain text in the `Content` field must be escaped. You can escape special characters by calling `content.escapeHtml4()`. If the input contains unsafe HTML characters or new lines, we automatically strip them out before saving the content.

### ContentModifiedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 48.0
- **Description:** The date the document was modified. ContentModifiedDate updates when, for example, the document is renamed or a new document version is uploaded.

### ContentSize

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The size of the note in bytes for notes smaller than 2 GB. In API version 66.0 and later, use the `ContentSizeLong` field.

### ContentSizeLong

- **Type:** long
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0
- **Description:** The size of the note in bytes, up to 10 GB.

### FileExtension

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** File extension of the note.

### FileType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Type of file for the note. All notes have a file type of `SNOTE`.

### IsReadOnly

- **Type:** boolean
- **Properties:** Defaulted on create, Group, Sort
- **Introduced:** API version 34.0
- **Description:** Indicates whether the note is read only.
- **Default value:** false

### LatestContentId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 52.0
- **Description:** Lookup to the note's ContentBody.

This is a relationship field.
- **Relationship name:** LatestContent
- **Relationship type:** relationship
- **Refers to:** ContentBody

### LatestPublishedVersionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the ContentVersion for the latest published version of the note.
- **Relationship name:** LatestPublishedVersion
- **Relationship type:** relationship
- **Refers to:** [ContentVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentversion.html)

### SharingPrivacy

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 41.0
- **Description:** Controls sharing privacy for a file. Only Salesforce admins and file owners with Collaborator access to the file can modify this field. Default is `Visible to Anyone With Record Access`. When set to `Private on Records`, the file is private on records but can be shared selectively with others.

### TextPreview

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 35.0
- **Description:** A preview of the note’s content.

### Title

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Title of the note.

## Usage

- Use ContentNote to create, query, retrieve, search, edit, and update notes.
- ContentNote is built on ContentVersion, and so it has many of the same usages.
- Not all fields can be set for notes. Only the `Content` and `Title` fields can be updated.
- The maximum file size that you can upload via the SOAP API is 50 MB. When a document is uploaded or downloaded via the API, it’s converted to base64. This conversion increases the document size by approximately 37%. Account for the base64 conversion increase so that the file you plan to upload is less than 50 MB after conversion.
- You can convert old Note records to Lightning Experience, so users can view and edit notes from the Notes & Attachments related list in Lightning Experience. Users can edit their converted notes, which are accessible from the Notes related list and Notes tab. Copy old Note records to newly created ContentNote records. Users assigned the Set Audit Fields Upon Creation permission can set the owner, created date, and last modified date on ContentNote records.
- SOQL and SOSL queries on the ContentNote return only the most recent version of the note.
- To relate a note to a record, use [`ContentDocumentLink`](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentdocumentlink.md). Review the `LinkedEntityID` field in [`ContentDocumentLink`](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentdocumentlink.md) for a list of objects that notes can relate to.

For example, the following Apex code creates a note and escapes any special characters so they’re converted to their HTML equivalents.

**note:** Apex code doesn’t need to be encoded to base64 before it’s uploaded and downloaded.

```
ContentNote cn = new ContentNote();
cn.Title = 'test1';
String body = 'Hello World. Before insert/update, escape special characters such as ", ', &, and other standard escape characters.';
cn.Content = Blob.valueOf(body.escapeHTML4());
insert(cn);
```

In this example, the following code creates a note using text that is already formatted as HTML, so it doesn’t need to be escaped.

```
ContentNote cn = new ContentNote();
cn.Title = 'test2';
String body = '<b>Hello World. Because this text is already formatted as HTML, it does not need to be escaped. 
Special characters such as &quot;, etc. must already use their HTML equivalents.</b>';
cn.Content = body;
insert(cn);
```

