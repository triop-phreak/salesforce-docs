---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 247a72c0946c298b61b56270a569789d7c2e6ae081ce2eb8188de51e2a8928a5
title: ConsentPreferenceFormSect
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-consentpreferenceformsect.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-consentpreferenceformsect.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c658b191ac296325f3d524796b3867195449cbc100d48fd1c2bb394f92b01aa1
products:
  - Salesforce Platform
---
# ConsentPreferenceFormSect

Represents a section of a consent preference form, including its display text, index, components, and attributes.

## Fields

### attributes

- **Type:** [ConsentPrefFormCmpntAttr[]](#consentprefformcmpntattr-type)
- **Required:** No
- **Description:** One or more ConsentPrefFormCmpntAttr entries that define the attributes of this form section.

### components

- **Type:** [ConsentPreferenceFormCmpnt[]](#consentpreferenceformcmpnt-type)
- **Required:** No
- **Description:** One or more ConsentPreferenceFormCmpnt entries that define the components of this form section.

### displayText

- **Type:** string
- **Required:** Yes
- **Description:** The text displayed for this section of the consent preference form.

### index

- **Type:** int
- **Required:** Yes
- **Description:** The position of this section in the form, used to determine display order.

## ConsentPreferenceFormCmpnt Type

Represents a component of a consent preference form, including its type, title, index, read-only status, attributes, and JSON configuration.

### Fields

#### attributes

- **Type:** [ConsentPrefFormCmpntAttr[]](#consentprefformcmpntattr-type)
- **Required:** No
- **Description:** One or more ConsentPrefFormCmpntAttr entries that define the attributes of this form component.

#### configJson

- **Type:** string
- **Required:** No
- **Description:** A JSON-formatted string that contains configuration settings for this form component.

#### formIdentifier

- **Type:** string
- **Required:** No
- **Description:** The identifier of the consent preference form that this component belongs to.

#### index

- **Type:** int
- **Required:** Yes
- **Description:** The position of this component in the form, used to determine display order.

#### readOnly

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this form component is read-only. When read-only, users can't change its value.

#### title

- **Type:** string
- **Required:** No
- **Description:** The display title of this form component.

#### type

- **Type:** ConsentPrefFormCmpntType (enumeration of type string)
- **Required:** Yes
- **Description:** The type of this form component, represented by a ConsentPrefFormCmpntType value.

## ConsentPrefFormCmpntAttr Type

Represents a key-value attribute of a consent preference form component.

### Fields

#### attributeKey

- **Type:** string
- **Required:** Yes
- **Description:** The name of the attribute for the consent preference form component.

#### attributeValue

- **Type:** string
- **Required:** Yes
- **Description:** The value of the attribute for the consent preference form component.

## ConsentPrefFormCmpntType Type

The type of a consent preference form component.

## Declarative Metadata Sample Definition

This is an example of this component stored in the `MyConsentPreferenceFormSect.xml` file.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<ConsentPreferenceFormSect xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>MyConsentPreferenceFormSect</fullName>
    <displayText>DisplayText</displayText>
    <index>0</index>
</ConsentPreferenceFormSect>
```

This is a package.xml manifest example of this component.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ConsentPreferenceFormSect</name>
    </types>
    <version>XX.0</version>
</Package>
```

