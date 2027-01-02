---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5487862decd95b1869709d8290eced5e5e76c23be6aab8f10f0a53aa53c9d72c
title: KeywordList
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-keywordlist.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-keywordlist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5c6630f38e56b3ae07e4444b5a82795af945bf67825bb936ef10777c795383c
products:
  - Salesforce Platform
---

# KeywordList

Represents a list of keywords used in Experience Cloud site moderation. This keyword list is a type of moderation criteria that defines offensive language or inappropriate content that you don’t want in your site.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

Keep the following things in mind when creating keyword list criteria:

- Your org can have up to 30 keyword list criteria. This limit is per org, not per Experience Cloud site.
- A keyword list can have up to 2,000 keywords.
- Capitalization and trailing punctuation are ignored when matching your keywords to user-generated content. For example, if your criteria includes `BadWord`, it’s matched when a user types `BADWORD` or `badword.`

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

KeywordList components have the suffix `.keywords` and are stored in the `moderation` directory of the corresponding package directory. The file name format follows `site_name.keyword_list_developer_name.keywords`.

## Version

Introduced in API version 36.0.

## Special Access Rules

To view, create, edit, and delete a keyword list, you need the Manage Experiences or Create and Set Up Experiences permission. As of Spring ’20 and later, only users with permission to edit moderation rules can access this object.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** A description of the keyword list.

### keywords

- **Type:** [Keyword[]](#keyword-type)
- **Required:** No
- **Description:** The keywords you want moderate in your Experience Cloud site.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. Label for the keyword list.

## Keyword Type

Keywords in the keyword list.

### Fields

#### keyword

- **Type:** string
- **Required:** Yes
- **Description:** Required. Keywords you want to moderate.

- Keywords can only be up to 100 characters and can include letters, numbers, spaces, and special characters.
- Wildcard characters aren’t supported.

## Declarative Metadata Sample Definition

The following is an example of a KeywordList component.

```
<?xml version="1.0" encoding="UTF-8"?>
<KeywordList xmlns="http://soap.sforce.com/2006/04/metadata">
   <masterLabel>Bad Word List</masterLabel>
   <description>List of bad words updated by Joe in Nov 2015.</description>
   <keywords>
     <keyword>bad-word</keyword>
   </keywords>
   <keywords>
     <keyword>b a d w o r d</keyword>
   </keywords>
   <keywords>
     <keyword>b@dword</keyword>
   </keywords>
</KeywordList>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
   <types>
     <name>KeywordList</name>
     <members>site1.badword_list</members>
   </types>
   <version>36.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

