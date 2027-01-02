---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b5211985409676a48026e7b5e0d337dbca15a38c6f3ffa7f1cc110b1fbc93c2
title: ValidationRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-validationrule.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-validationrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c55d414896852bdc99c423ef1a9e2a3d9806c8743365bcd00bcad918b88d2da9
products:
  - Salesforce Platform
---
# ValidationRule

Represents a validation rule, which is used to verify that the data a user enters in a record is valid and can be saved. A validation rule contains a formula or expression that evaluates the data in one or more fields and returns a value of `true` or `false`. Validation rules also include an error message that your client application can display to the user when the rule returns a value of `true` due to invalid data.

As of API version 20.0, validation rules can't have compound fields. Examples of compound fields include addresses, first and last names, dependent picklists, and dependent lookups.

As of API version 40.0, you can use validation rules with custom metadata types.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Version

Validation rules are available in API version 12.0 and later.

## Fields

### active

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether this validation rule is active, (`true`), or not active (`false`).

### description

- **Type:** string
- **Required:** No
- **Description:** A description of the validation rule.

### errorConditionFormula

- **Type:** string
- **Required:** Yes
- **Description:** Required. The formula defined in the validation rule. If the formula returns a value of `true`, an error message is displayed.

### errorDisplayField

- **Type:** string
- **Required:** No
- **Description:** The fully specified name of a field in the application. If a value is supplied, the error message appears next to the specified field. If you do not specify a value or the field isn’t visible on the page layout, the value changes automatically to `Top of Page`.

### errorMessage

- **Type:** string
- **Required:** Yes
- **Description:** Required. The message that appears if the validation rule fails. The message must be 255 characters or less.

### fullName

- **Type:** string
- **Required:** No
- **Description:** The internal name of the object. White spaces and special characters are escaped for validity. The name must:

- Contain characters, letters, or the underscore (_) character
- Must start with a letter
- Can’t end with an underscore
- Can't contain two consecutive underscore characters.

Inherited from the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) component, this field isn’t defined in the WSDL for this component. It must be specified when creating, updating, or deleting. See create() to see an example of this field specified for a call.

## Declarative Metadata Sample Definition

A sample XML definition of a validation rule in a custom object is shown in this code block.

```
<?xml version="1.0" encoding="UTF-8"?>
<CustomObject xmlns="http://soap.sforce.com/2006/04/metadata">
    <deploymentStatus>Deployed</deploymentStatus>
    <fields>
        <fullName>Mommy_Cat__c</fullName>
        <label>Mommy Cat</label>
        <referenceTo>Cat__c</referenceTo>
        <relationshipName>Cats</relationshipName>
        <type>Lookup</type>
    </fields>
    <label>Cat</label>
    <nameField>
        <label>Cat Name</label>
        <type>Text</type>
    </nameField>
    <pluralLabel>Cats</pluralLabel>
    <sharingModel>ReadWrite</sharingModel>
    <validationRules>
        <fullName>CatsRule</fullName>
        <active>true</active>
        <errorConditionFormula>OR(Name = &apos;Milo&apos;,Name = &apos;Moop&apos;)</errorConditionFormula>
        <validationMessage>Name must be that of one of my cats</validationMessage>
    </validationRules>
</CustomObject>
```

## Wildcard Support in the Manifest File

This metadata type doesn’t support the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

