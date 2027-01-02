---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 37b193ee2215301af9b66399dcc26c04c3527f35f6c25fff6230d12d0c722454
title: SvcCatalogItemDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-svccatalogitemdef.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-svccatalogitemdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2bc41c8491f9b01c1a4857d84c34acdc58780064f337efd9b6e91b7613dc49b2
products:
  - Salesforce Platform
---
# SvcCatalogItemDef

Represents the entity associated with a specific, individual service available in the Service Catalog.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

`SvcCatalogItemDef` components have the suffix `catalogItem` and are stored in the `svcCatalogItems` folder.

## Version

Introduced in API version 53.0.

## Fields

### apiVersion

- **Type:** double
- **Required:** No
- **Description:** The API version in which this catalog item was created. The value for this field updates based on the value of `fulfillmentFlow`. For catalog items created before version 57.0, the value for this field is `null`. Available in version 57.0 and later.

### catalogFilterCriteria

- **Type:** [SvcCatalogItemDefFiltrCrit[]](#svccatalogitemdeffiltrcrit-type)
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** The eligibility rule associated with a catalog item. Eligibility rules customize access to catalog items for different audiences, based on the User object.

### categories

- **Type:** [SvcCatalogCategoryItem[]](#svccatalogcategoryitem-type)
- **Required:** No
- **Description:** A list of catalog categories that contain this catalog item.

### dataCategories

- **Type:** [SvcCatalogItemDefDataCategorySelection[]](#svccatalogitemdefdatacategoryselection-type)
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** A list of data categories for this catalog item.

### description

- **Type:** string
- **Required:** No
- **Description:** Description of the catalog item.

### flow

- **Type:** string
- **Required:** No
- **Version:** Available in API version 53.0 to 58.0.
- **Description:** The screen flow associated with the catalog item.

### fulfillmentFlow

- **Type:** string
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** Name of the related [`SvcCatalogFulfillmentFlow`](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-svccatalogfulfillmentflow.md), which represents the flow associated with a specific catalog item in the Service Catalog.

### image

- **Type:** string
- **Required:** No
- **Description:** The developer name of a content document to be displayed in the Service Catalog for this item.

### inputs

- **Type:** [SvcCatalogItemAttribute[]](#svccatalogitemattribute-type)
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** Represents attributes of a catalog item version.

### internalNotes

- **Type:** string
- **Required:** No
- **Description:** Intended to describe what the catalog item does and its implementation. That value is meant for other catalog builders.

### isAvailableToAllCustomers

- **Type:** boolean
- **Required:** Yes
- **Introduced:** API version 61.0
- **Description:** Required. Controls catalog item access for internal users. To share with all internal users, set the value to `True`. This value corresponds to the **Allow Access for All Users** option for Internal Access in the Catalog Item Builder.

### isFeatured

- **Type:** boolean
- **Required:** No
- **Description:** Determines if the catalog item is part of the featured catalog items.

### isGuestAccessible

- **Type:** boolean
- **Required:** Yes
- **Introduced:** API version 61.0
- **Description:** Required. Controls catalog item access for guest users. To share with guests, set the value to `True`. This value corresponds to **Guest Visibility** option for External Access in the Catalog Item Builder.

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** An auto-generated value. This value has no impact.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The primary label for the catalog item record.

### sharedTo

- **Type:** [SharedTo](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharedto.md)
- **Required:** No
- **Description:** Describes how the catalog item is shared across multiple catalog categories. SvcCatalogItemDef only supports sharing with groups.

### status

- **Type:** PublishStatusType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Displays the publishing status of a catalog item.

Values are:
- **Possible values:**
  - **Deprecated**
  - **Draft**
  - **PendingChanges**
  - **Published**

## SvcCatalogCategoryItem Type

Represents the assignment of this service to a category within the Service Catalog.

### Fields

#### isPrimaryCategory

- **Type:** boolean
- **Required:** No
- **Description:** Determines if the catalog category (`svcCatalogCategory`) is the primary category for this catalog item. Exactly one category per SvcCatalogItemDef component must set this attribute to true.

#### sortOrder

- **Type:** int
- **Required:** No
- **Description:** The position of the catalog item relative to other catalog items in the catalog category.

#### svcCatalogCategory

- **Type:** string
- **Required:** Yes
- **Description:** Required. The catalog category the catalog item is assigned to.

## SvcCatalogItemAttrDetail Type

Represents the details for an attribute of an item version. Used for options displayed in picklist or checkbox groups.

### Fields

#### isDefault

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Marks the attribute detail as the default. Applicable when the input display type is picklist or checkbox.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Picklist option label when the input type is picklist or checkbox.

#### value

- **Type:** string
- **Required:** Yes
- **Description:** Attribute value defined by the catalog builder.

## SvcCatalogItemAttribute Type

Represents an attribute of a catalog item version. It can be a static input filled by the catalog builder user or additional questions that end users answer at runtime.

### Version

Introduced in API version 57.0.

### Fields

#### field

- **Type:** string
- **Required:** No
- **Description:** Applicable when the display type is Lookup/Reference.

#### inputType

- **Type:** SvcCatalogItemAttrDataType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

Values are:
- **Possible values:**
  - **Attachment**
  - **Checkbox**
  - **Currency**
  - **Date**
  - **Datetime**
  - **DisplayText**
  - **Email**
  - **IPAddress**
  - **Integer**
  - **ListOfAttachment** — (available in API version 65.0 and later)
  - **ListOfBoolean**
  - **ListOfDouble**
  - **ListOfInteger**
  - **ListOfMaps**
  - **ListOfString**
  - **Lookup**
  - **Map**
  - **MultilineText**
  - **MultiSelectPicklist** — (available in API version 65.0 and later)
  - **Number**
  - **NumericScale**
  - **Password** — (available in API version 65.0 and later)
  - **Percentage**
  - **Picklist**
  - **Queue**
  - **RadioButton** — (available in API version 65.0 and later)
  - **SingleCheckbox** — (available in API version 59.0 and later)
  - **SinglelineText**
  - **Text**
  - **Toggle** — (available in API version 59.0 and later)
  - **Url**

#### inputVariable

- **Type:** string
- **Required:** No
- **Description:** References the input variable to which the attribute value is forwarded.

#### isRequired

- **Type:** boolean
- **Required:** Yes
- **Description:** Determines if an answer is required for this question.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** A translatable label for rendering the attribute to users.

#### maxValue

- **Type:** double
- **Required:** No
- **Description:** Applicable when the display type is slider.

#### minValue

- **Type:** double
- **Required:** No
- **Description:** Applicable when the display type is slider.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Applicable when the display type is Lookup/Reference.

#### object

- **Type:** string
- **Required:** No
- **Description:** A picklist object’s custom API Name. Applies when `inputType` is set to `Picklist`.

#### options

- **Type:** [SvcCatalogItemAttrDetail[]](#svccatalogitemattrdetail-type)
- **Required:** No
- **Description:** The values attached to an attribute of an item version.

#### type

- **Type:** SvcCatalogItemAttrType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Type of the attribute; used to determine if it's a pre-filled input or questions to ask users.

Values are:
- **Possible values:**
  - **FulfillmentInput**
  - **UserQuestion**

#### value

- **Type:** string
- **Required:** No
- **Description:** Attribute value defined by the catalog builder.

## SvcCatalogItemDefDataCategorySelection Type

Represents a list of data categories for this catalog item. This subtype is available in API version 59.0 and later.

### Fields

#### category

- **Type:** string
- **Required:** Yes
- **Description:** API name of a data category.

#### categoryGroup

- **Type:** string
- **Required:** Yes
- **Description:** API Name of a data category group.

## SvcCatalogItemDefFiltrCrit Type

Represents the association of an eligibility rule with a catalog item. Eligibility rules customize access to catalog items for different audiences, based on the User object. Available in version 59.0 and later.

### Fields

#### svcCatalogFilterCriteria

- **Type:** string
- **Required:** Yes
- **Description:** The name of the associated `catalogFilerCriteria` eligibility filter.

## Declarative Metadata Sample Definition

The following is an example of a SvcCatalogItemDef component.

```
<SvcCatalogItemDef xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>57.0</apiVersion>
    <categories>
        <isPrimaryCategory>true</isPrimaryCategory>
        <sortOrder>3</sortOrder>
        <svcCatalogCategory>Category1</svcCatalogCategory>
    </categories>
    <dataCategories>
        <category>France</category>
        <categoryGroup>World</categoryGroup>
    </dataCategories>
    <masterLabel>Item Draft Update</masterLabel>
    <description>Item with a Draft state</description>
    <fulfillmentFlow>TestQuestions</fulfillmentFlow>
    <isFeatured>false</isFeatured>
    <isProtected>false</isProtected>
    <status>Published</status>
    <inputs>
        <name>Input1</name>
        <type>FulfillmentInput</type>
        <inputVariable>input1</inputVariable>
        <label>Input Static</label>
        <inputType>Text</inputType>
        <isRequired>false</isRequired>
    </inputs>
    <inputs>
        <type>UserQuestion</type>
        <inputType>Picklist</inputType>
        <isRequired>false</isRequired>
        <label>My First Question</label>
        <name>first_question</name>
        <options>
            <label>Option 1</label>
            <value>option_1</value>
            <isDefault>true</isDefault>
        </options>
        <options>
            <label>Option 2</label>
            <value>option_2</value>
            <isDefault>false</isDefault>
        </options>
        <options>
            <label>Option 3</label>
            <value>option_3</value>
            <isDefault>false</isDefault>
        </options>
    </inputs>
</SvcCatalogItemDef>        
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

