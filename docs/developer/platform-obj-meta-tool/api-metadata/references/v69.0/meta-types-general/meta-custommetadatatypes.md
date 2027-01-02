---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d352992e195d65be530bccba5a14ce1c70e0eb764c9fd2dfa12f060940f5353
title: Custom Metadata Types (CustomObject)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types-general/meta-custommetadatatypes.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/meta-custommetadatatypes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1e8850a3d9a845b29d683722e43b343f99155582a6e61cb3b926cd4daddafd6
products:
  - Salesforce Platform
---

# Custom Metadata Types (CustomObject)

Represents the metadata associated with a custom metadata type.

For more information, see [Custom Metadata Types](https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_overview.htm).

## File Suffix and Directory Location

A custom metadata type is defined as a custom object and is stored in the objects folder. Custom metadata types have a suffix of `__mdt` (instead of `__c` for custom objects). Custom metadata type field names have a suffix of `__c`, like other custom fields. Custom metadata type field names must be dot-qualified with the name of the custom metadata type to which they belong.

Names of custom metadata types must be unique within their namespace. All custom metadata types belong to the `CustomMetadata` namespace and can optionally belong to a second namespace. In your organization, you can use custom metadata types with your namespace and also other organizations’ namespaces.

## Version

Custom metadata type components are available in API version 31.0 and later.

## Special Access Rules

To create custom metadata types, you must have the “Author Apex” permission. Apex code can create, read, and update (but not delete) custom metadata records, as long as the metadata is subscriber-controlled and visible from within the code's namespace. You can edit records in memory but not upsert or delete them. Apex code can deploy custom metadata records, but not via a DML operation. Moreover, DML operations aren’t allowed on custom metadata in the Partner or Enterprise APIs. Customers who install a managed custom metadata type can’t add new custom fields to it. With unpackaged metadata, both developer-controlled and subscriber-controlled access behave the same: like subscriber-controlled access. Refer to [Trust, but Verify: Apex Metadata API and Security](https://developer.salesforce.com/blogs/engineering/2017/06/apex-metadata-api-security) to learn more.

**note:** Audit fields (`CreatedDate`, `CreatedBy`, `LastModifiedDate`, `LastModifiedBy`, `SystemModStamp`) remain uneditable.

## Fields

Custom metadata types can contain the following CustomObject fields.

To make the fields on your custom metadata types unique and indexable, mark your fields as `Unique` and `ExternalId`.

### description

- **Field Type**: string
- **Description**: A description of the custom metadata type. This field can contain a maximum of 1,000 characters.

### fields

- **Field Type**: [CustomField[]](../meta-types/metadata-customfield.md)
- **Description**: Represents one or more custom fields in the custom metadata type.

### gender

- **Field Type**: Gender
- **Description**: Indicates the gender of the noun that represents the object. This field is used for languages where words need different treatment depending on their gender.

### label

- **Field Type**: string
- **Description**: A label that represents the object throughout the Salesforce Setup user interface. Custom metadata types are visible only through the recently used objects list on the Lightning Platform Home Page and in the packaging user interface.

### pluralLabel

- **Field Type**: string
- **Description**: The plural version of the label value.

### startsWith

- **Field Type**: StartsWith ([enumeration](https://developer.salesforce.com/docs/platform/guides/introduction/meta-objects-intro.md#enumeration-fields) of type string)
- **Description**: Indicates whether the noun starts with a vowel, a consonant, or a special character. This field is used for languages where words need different treatment depending on their first character.

### visibility

- **Field Type**: SetupObjectVisibility (enumeration of type string)
- **Description**: This field returns the visibility of a custom metadata type. The following values are valid:

  - `Public`—If the custom setting or custom metadata type is packaged, it’s accessible to all subscribing organizations.
  - `Protected`—If the custom object, custom setting, or custom metadata type is in a managed package, it’s accessible only to the developer org. Subscribing orgs can’t access it.
  - `PackageProtected`—If the custom metadata type is `PackageProtected`, it’s only accessible by the custom Apex code in the package. Use this value to secure secrets such as API access keys and security tokens. Available in API version 47.0 and later.

- **Default value**: `Public`

## Declarative Metadata Sample Definition

In this example, Picklists R Us creates its Reusable Picklist custom metadata type by deploying a file in the objects folder, named `ReusablePicklistOption__mdt.object`, with these contents.



```xml
<?xml version="1.0" encoding="UTF-8"?>
<CustomObject xmlns="http://soap.sforce.com/2006/04/metadata">
   <fields>
      <fullName>AlphaSort__c</fullName>
      <defaultValue>false</defaultValue>
      <externalId>false</externalId>
      <label>Sorted Alphabetically</label>
      <type>Checkbox</type>
   </fields>
   <label>Reusable Picklist</label>
   <pluralLabel>Reusable Picklist</pluralLabel>
   <visibility>Public</visibility>
</CustomObject>

```

This excerpt from a `package.xml` file shows the use of dot notation and the `__mdt` suffix. If you’re using a namespace, for example `picklist1234`,​ the full name of `ReusablePicklistOption__mdt` would be `picklist1234​__ReusablePicklistOption__mdt`.



```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
...
   <types>
      <members>PicklistTest__c.PicklistTestField__c</members>
      <members>ReusablePicklistOption__mdt.Picklist__c</members>
      <members>ReusablePicklistOption__mdt.SortOrder__c</members>
      <members>PicklistUsage__mdt.Field__c</members>
      <members>PicklistUsage__mdt.Picklist__c</members>
      <members>PicklistUsage__mdt.SObjectType__c</members>
      <members>ReusablePicklist__mdt.AlphaSort__c</members>
      <name>CustomField</name>
   </types>
...
   <types>
      <members>PicklistTest__c</members>
      <members>ReusablePicklistOption__mdt</members>
      <members>PicklistUsage__mdt</members>
      <members>ReusablePicklist__mdt</members>
      <name>CustomObject</name>
   </types>
...
   <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/platform/guides/using/file-based-zip-file.md).
