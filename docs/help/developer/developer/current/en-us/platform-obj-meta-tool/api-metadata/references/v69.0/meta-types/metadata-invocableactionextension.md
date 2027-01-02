---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f99ae6e55ffc6d9f2fd7ddeefd0aa50af56f7e7dd588fee4b61d134b1bf2dca
title: InvocableActionExtension
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-invocableactionextension.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-invocableactionextension.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fec7a416eb8728d61cf6eee48b73873589a40cb43e5a6bbb52fb502d21f93f47
products:
  - Salesforce Platform
---

# InvocableActionExtension

Represents the configuration that defines how an action's inputs are presented in a user interface.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

InvocableActionExtension components have the suffix `.invocableactionextension` and are stored in the `invocableactionextensions` folder.

## Version

Introduced in API version 65.0.

## Fields

### targets

- **Type:** [InvocableActionExtensionTarget[]](#invocableactionextensiontarget-type)
- **Required:** No
- **Description:** The target of this invocable action extension.

## InvocableActionExtensionTarget Type

Represents an extension that can contain attributes for an action's definition, parameters, and types. Use InvocableActionExtensionTarget as the parent element for a given target, such as an ActionParameter. Each assigned attribute is a child of this element.

### Fields

#### attributes

- **Type:** [InvocableActionExtensionTargetAttribute[]](#invocableactionextensiontargetattribute-type)
- **Required:** No
- **Description:** The list of attributes.

#### targetName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of the target for the attributes.

#### targetType

- **Type:** InvocableActionExtTargetType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

Specifies the type of component within the invocable action.

Values are:
- **Possible values:**
  - **ActionDefinition** — Targets the action class.
  - **ActionParameter** — Targets the specific input/output parameters.
  - **TypeDefinition** — Targets the custom Apex types used by the action.
  - **TypeProperty** — Targets the individual properties within those custom types.

## InvocableActionExtensionTargetAttribute Type

Represents the individual configuration attributes within an extension target. Use InvocableActionExtensionTargetAttribute as the child element of [InvocableActionExtensionTarget](#invocableactionextensiontarget-type) to define specific behaviors, dependencies, and properties. Each attribute consists of a key-value pair with an associated data type. This configuration determines how the target action parameter, type property, or action definition behaves.

### Fields

#### dataType

- **Type:** InvocableActionExtAttributeDataType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The data type of the value stored in the value field.

Values are:
- **Possible values:**
  - **Boolean**
  - **Date**
  - **Double**
  - **Integer**
  - **Long**
  - **String**

#### key

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The key field that specifies which standard attribute to provide a value for, or provides a custom key. The available standard keys are:

For a custom key, enter any value that contains letters, numbers, or single underscores, starts with a letter, and ends with `__c`.
- **Possible values:**
  - **CpeName** — Assigns a Lightning web component as a partial custom property editor for a primary input parameter in the action's property panel in Flow Builder.
  - **ConfiguredBy** — Links an input parameter to be controlled by another parameter's custom property editor in the action's property panel in Flow Builder.
  - **ControllingField** — Controls the visibility of an input parameter based on another input parameter's existence in the action's property panel in Flow Builder.
  - **CustomHeaderLwcName** — Adds a custom header at the top of the action's property panel in Flow Builder.
  - **GroupName** — Organizes input parameters into collapsible sections in the action's property panel in Flow Builder.
  - **Order** — Controls the vertical display sequence of input parameters in the action's property panel in Flow Builder.
  - **ProvidedValueList** — Defines picklist values for an input parameter in the action's property panel in Flow Builder.

#### value

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The value of the associated key. An Invocable Action Extension can have multiple attributes, each with its own value.

## Declarative Metadata Sample Definition

The following example shows an InvocableActionExtension component definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<InvocableActionExt xmlns="http://soap.sforce.com/2006/04/metadata">
    <targets>
        <targetType>ActionParameter</targetType>
        <targetName>Example.Request.inputOne</targetName>
        <attributes>
            <key>Order</key>
            <dataType>Integer</dataType>
            <value>1</value>
        </attributes>
        <attributes>
            <key>Group</key>
            <dataType>String</dataType>
            <value>Group A</value>
        </attributes>
    </targets>
    <targets>
        <targetType>ActionParameter</targetType>
        <targetName>Example.Request.inputTwo</targetName>
        <attributes>
            <key>Order</key>
            <dataType>Integer</dataType>
            <value>2</value>
        </attributes>
        <attributes>
            <key>Group</key>
            <dataType>String</dataType>
            <value>Group A</value>
        </attributes>
    </targets>
    <targets>
        <targetType>ActionParameter</targetType>
        <targetName>Example.Request.inputThree</targetName>
        <attributes>
            <key>Order</key>
            <dataType>Integer</dataType>
            <value>3</value>
        </attributes>
        <attributes>
            <key>Group</key>
            <dataType>String</dataType>
            <value>Group B</value>
        </attributes>
    </targets>
</InvocableActionExt>
```

The following example shows how to define static picklist values for an input parameter.

```
<?xml version="1.0" encoding="UTF-8"?>
<InvocableActionExtension xmlns="http://soap.sforce.com/2006/04/metadata">
    <targets>
        <targetType>ActionParameter</targetType>
        <targetName>Example.Request.inputOne</targetName>
        <attributes>
            <key>ProvidedValueList</key>
            <dataType>String</dataType>
            <value>option1|Option 1, option2|Option 2, option3|Option 3</value>
        </attributes>
    </targets>
</InvocableActionExtension>
```

The following example shows how to reference a dynamic picklist class for an input parameter.

```
<?xml version="1.0" encoding="UTF-8"?>
<InvocableActionExtension xmlns="http://soap.sforce.com/2006/04/metadata">
    <targets>
        <targetType>ActionParameter</targetType>
        <targetName>Example.Request.inputOne</targetName>
        <attributes>
            <key>ProvidedValueList</key>
            <dataType>String</dataType>
            <value>apex://MyDynamicPicklistClass</value>
        </attributes>
    </targets>
</InvocableActionExtension>
```

The following example shows how to assign a partial custom property editor to a primary parameter and link a related parameter.

```
<?xml version="1.0" encoding="UTF-8"?>
<InvocableActionExtension xmlns="http://soap.sforce.com/2006/04/metadata">
    <targets>
        <targetType>ActionParameter</targetType>
        <targetName>Example.Request.inputOne</targetName>
        <attributes>
            <key>CpeName</key>
            <dataType>String</dataType>
            <value>c:myCustomEditor</value>
        </attributes>
    </targets>
    <targets>
        <targetType>ActionParameter</targetType>
        <targetName>Example.Request.inputTwo</targetName>
        <attributes>
            <key>ConfiguredBy</key>
            <dataType>String</dataType>
            <value>inputOne</value>
        </attributes>
    </targets>
</InvocableActionExtension>
```

The following example shows how to add a custom header to an action.

```
<?xml version="1.0" encoding="UTF-8"?>
<InvocableActionExtension xmlns="http://soap.sforce.com/2006/04/metadata">
    <targets>
        <targetType>ActionDefinition</targetType>
        <targetName>Example</targetName>
        <attributes>
            <key>CustomHeaderLwcName</key>
            <dataType>String</dataType>
            <value>c:myCustomHeader</value>
        </attributes>
    </targets>
</InvocableActionExtension>
```

The following example shows a `package.xml` file that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Example</members>
        <name>InvocableActionExtension</name>
    </types>
    <version>65.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

