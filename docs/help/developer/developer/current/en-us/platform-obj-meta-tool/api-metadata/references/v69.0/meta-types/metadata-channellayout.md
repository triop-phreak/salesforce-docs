---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c80c7fa57fff2ac70425770ac58bad1de8dea2fc3a2e85fc3d21ee5b38f4a98
title: ChannelLayout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-channellayout.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-channellayout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 830d0c470a9be8f2956d330a7590c4b48896d50ba39d9a848b354b364be1ea7b
products:
  - Salesforce Platform
---

# ChannelLayout

Represents the metadata associated with a communication channel layout. Communication channel layouts let admins share article content inline into communication channels (for example, in email publishers, Experience Builder sites, or social media publishers). Admins can create a list of fields for an article type or record type that they want to share for each communication channel. You can customize the order of the fields.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

Channel layout components have the suffix `.channelLayout` and are stored in the ` channelLayouts` folder of the corresponding package directory. The prefix must match with the article type API name. In Lightning Knowledge, the prefix must match the API name for the knowledge object.

## Version

Channel layout components are available in API version 32.0 and later.

## Fields

### doesExcludeFieldLabels

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether field labels are excluded from the field contents in the communication channels where this layout applies (`true`) or not (`false`). The default is `false`, meaning field labels are inserted. Available when Lightning Knowledge is enabled in API version 48.0 and later.

### doesExcludeFiles

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether related files are left off emails (`true`) or attached to emails (`false`). The default is `false`, meaning related files are attached. Available when Lightning Knowledge is enabled in API version 48.0 and later.

### enabledChannels

- **Type:** string[]
- **Required:** No
- **Description:** The communication channels where this layout applies. In API version 32.0 to 46.0, the only valid value is `Email`. When Lightning Knowledge is enabled in API version 47.0 and later, `Chat`, `Messaging`, and `Social` are added valid values.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label for this configuration.

### layoutItems

- **Type:** [ChannelLayoutItem[]](#channellayoutitem-type)
- **Required:** No
- **Description:** The article fields contained in the layout. The order here determines the field order.

### recordType

- **Type:** string
- **Required:** No
- **Introduced:** API version 41.0
- **Description:** The name of the record type that the channel layout applies to. The default is the primary record type.

## ChannelLayoutItem Type

### Fields

#### field

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the field. The format is `ArticleTypeName`.`FieldName` or, in Lightning Knowledge, `KnowledgeBaseName`.`FieldName`.

## Declarative Metadata Sample Definition

The following is an example of a ChannelLayout component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ChannelLayout xmlns="http://soap.sforce.com/2006/04/metadata">
    <label>Layout for Email</label>
    <layoutItems>
        <field>Knowledge.Question</field>
    </layoutItems>
    <layoutItems>
        <field>Knowledge.Answer</field>
    </layoutItems>
    <enabledChannels>Email</enabledChannels>
    <enabledChannels>Social</enabledChannels>
    <enabledChannels>Chat</enabledChannels>
    <doesExcludeFiles>false</doesExcludeFiles>
    <doesExcludeFieldLabels>true</doesExcludeFieldLabels>
</ChannelLayout>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ChannelLayout</name>
    </types>
    <version>41.0</version>
</Package>
```

