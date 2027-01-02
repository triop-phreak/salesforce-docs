---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6489584097917b739a4178fc1cb3ae42e9506291f05f398fb866bec43a202e86
title: ConversationMessageDefinitionTranslation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-conversationmessagedefinitiontranslation.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-conversationmessagedefinitiontranslation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4b7010a939e05ee6979908f4e3e0b251e73b2f223e87322c1972f9ba69e0208
products:
  - Salesforce Platform
---

# ConversationMessageDefinitionTranslation

Represents translated labels and constant values for conversation message definitions in Enhanced Messaging and Messaging for In-App and Web.

**note:** This complex type is used as a nested element within the Translations metadata type and is not deployed as a standalone metadata component. It enables multilingual support by allowing constant values and labels to be translated into different languages for customer-facing messaging.

## Version

Introduced in API version 61.0.

## Fields

### constantValueTranslations

- **Type:** [ConversationMessageConstantValueTranslation[]](#conversationmessageconstantvaluetranslation-type)
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** Optional. An array of constant value translations that define translated versions of constants within the messaging component. Each element provides translations for specific constant values that customers see in the messaging interface.

### label

- **Type:** string
- **Required:** Yes
- **Introduced:** API version 61.0
- **Description:** Required. The translated label or display name for the conversation message definition. This represents the name that agents see when selecting messaging components in their preferred language.

### name

- **Type:** string
- **Required:** Yes
- **Introduced:** API version 61.0
- **Description:** Required. The unique identifier or name of the conversation message definition being translated. This must match the name of the base ConversationMessageDefinition for which this translation is created.

## ConversationMessageConstantValueTranslation Type

Represents a translated constant value for conversation message definitions.

### Version

Introduced in API version 61.0.

### Fields

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the constant value being translated.

#### value

- **Type:** string
- **Required:** Yes
- **Description:** Required. The translated value for this constant.

## Usage Example

This complex type is used within ConversationMessageDefinition to provide translations. Here's an example context:

```
<?xml version="1.0" encoding="UTF-8"?>
<Translations xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>Welcome_Message</fullName>
    <label>Welcome Message</label>
    <conversationMessageDefinitionTranslations>
        <constantValueTranslations>
            <name>greeting_text</name>
            <value>Bienvenido</value>
        </constantValueTranslations>
        <label>Mensaje de Bienvenida</label>
        <name>Welcome_Message</name>
    </conversationMessageDefinitionTranslations>
</Translations>
```

