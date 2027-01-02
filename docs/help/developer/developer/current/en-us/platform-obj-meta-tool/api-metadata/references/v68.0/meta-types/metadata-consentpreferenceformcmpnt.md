---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d0c5f38bf6e3a4261fcafb2c261bba9338abc6144910347ee81c516504459ab
title: ConsentPreferenceFormCmpnt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-consentpreferenceformcmpnt.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-consentpreferenceformcmpnt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a89facb501405c12cc1562003bc9cfa9418cbe2bc26731a586a96be8d4fc282b
products:
  - Salesforce Platform
---
# ConsentPreferenceFormCmpnt

Represents a component of a consent preference form, including its type, title, index, read-only status, attributes, and JSON configuration.

## Fields

### attributes

- **Type:** [ConsentPrefFormCmpntAttr[]](#consentprefformcmpntattr-type)
- **Required:** No
- **Description:** One or more ConsentPrefFormCmpntAttr entries that define the attributes of this form component.

### configJson

- **Type:** string
- **Required:** No
- **Description:** A JSON-formatted string that contains configuration settings for this form component.

### formIdentifier

- **Type:** string
- **Required:** No
- **Description:** The identifier of the consent preference form that this component belongs to.

### index

- **Type:** int
- **Required:** Yes
- **Description:** The position of this component in the form, used to determine display order.

### readOnly

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this form component is read-only. When read-only, users can't change its value.

### title

- **Type:** string
- **Required:** No
- **Description:** The display title of this form component.

### type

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

This is an example of this component stored in the `MyConsentPreferenceFormCmpnt.xml` file.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<ConsentPreferenceFormCmpnt xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>MyConsentPreferenceFormCmpnt</fullName>
    <!-- <configJson>ConfigJson</configJson> -->
    <!-- <formIdentifier>FormIdentifier</formIdentifier> -->
    <index>0</index>
</ConsentPreferenceFormCmpnt>
```

This is a package.xml manifest example of this component.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ConsentPreferenceFormCmpnt</name>
    </types>
    <version>XX.0</version>
</Package>
```

