---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0db5f616ac3058a03c2c41015a288941d255aa2dfa904e6a1075a3dc190082a1
title: Territory2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-territory2.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-territory2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 115724b131677fc6dd500f4e6dd9c4537d490d497a4ddf31338a18e6170ad80b
products:
  - Salesforce Platform
---
# Territory2

Represents the metadata associated with a sales territory. Available if Sales Territories has been enabled.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

Territory2 components have the suffix `territory2` and are stored in the `territories` folder under the folder for the corresponding Territory2Model.

## Version

Introduced in API version 32.0.

## Special Access Rules

The Territory2Model object has a `State` field in the SOAP API. States include `Planning`, `Active`, `Archived`, and several other states, such as `Cloning`, that indicate that a process is underway. Users who do not have the Manage Territories permission can access territories that belong to the model in `Active` state. The Manage Territories permission is required for `deploy()` calls for all territory management entities. Using `retrieve()` without the Manage Territories permission returns only entities that belong to a Territory2Model in `Active` state. We recommend against retrieving without the Manage Territories permission because the call retrieves only partial data.

## Fields

### accountAccessLevel

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** Specifies whether users in this territory can access accounts that are assigned to this territory and are otherwise inaccessible. If your organization’s sharing model for accounts is Public Read/Write, valid values are only `Edit` and `All`. If no value is set for this field, this field value uses the default access level that is specified in Territory2Settings as permitted by the organization’s sharing settings.
- **Possible values:**
  - **Read**
  - **Edit**
  - **All**

### caseAccessLevel

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** Specifies whether users in this territory can access cases that are assigned to this territory and are otherwise inaccessible. Specify no value if your organization’s sharing model for cases/opportunities is Public Read/Write. If no value is set for this field, this field value uses the default access level that is specified in Territory2Settings as permitted by the organization’s sharing settings.
- **Possible values:**
  - **None**
  - **Read**
  - **Edit**

### contactAccessLevel

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** Specifies whether users in this territory can access contacts that are assigned to this territory and are otherwise inaccessible. Specify no value if your organization’s sharing model for contacts is Public Read/Write or Controlled By Parent.
- **Possible values:**
  - **None**
  - **Read**
  - **Edit**

### customFields

- **Type:** [FieldValue[]](#fieldvalue-type)
- **Required:** No
- **Description:** Values for custom fields defined on the Territory2 object and used by this territory. Their metadata is captured separately in CustomObject. Note the following:

- Territory2 and Territory2Model objects do not handle values for Text Area (Long), Text Area (Rich), and text-encrypted custom fields.
- Fields are referenced using their API names. Compound field types like Location appear as their constituent column fields. For example, `nnn_Latitude__s`, `nnn_Longitude__s` where “nnn” is the field name and the suffixes are the geolocation components.
- Values of required custom fields are enforced during the `deploy()` operation.

### description

- **Type:** string
- **Required:** No
- **Description:** A description of the territory.

### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The user interface label for the territory.

### objectAccessLevels

- **Type:** [Territory2AccessLevel[]](#territory2accesslevel-type)
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** Represents the user access levels of an object associated to a territory.

### opportunityAccessLevel

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** Specifies whether users in this territory can access opportunities that are assigned to this territory and are otherwise inaccessible. Specify no value if your organization’s sharing model for cases/opportunities is Public Read/Write. If no value is set for this field, this field value uses the default access level that is specified in Territory2Settings as permitted by the organization’s sharing settings.
- **Possible values:**
  - **None**
  - **Read**
  - **Edit**

### parentTerritory

- **Type:** string
- **Required:** No
- **Description:** The name of the territory’s parent. When you specify the parent territory, use the developer name. Do not use the “fully qualified” name. Custom fields with no values are retrieved with values of type: ` <value xsi:nil="true"/>`. You can also use ` <value xsi:nil="true"/>` syntax to remove existing values in custom fields.

### ruleAssociations

- **Type:** [Territory2RuleAssociation[]](#territory2ruleassociation-type)
- **Required:** No
- **Description:** Represents an object assignment rule and its association to a territory. Use the developer name of the rule.

### territory2Type

- **Type:** string
- **Required:** Yes
- **Description:** Required. The territory type that the territory belongs to.

## FieldValue Type

Represents the values of custom fields on the Territory2 object.

### Version

Introduced in API version 32.0.

### Fields

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The user interface label for the territory.

#### value

- **Type:** anyType
- **Required:** Yes
- **Description:** The value of the field, which can also be `null`. The field type is specified in the XML and depends on the field value.

## Territory2AccessLevel Type

Represents the association of an object access level to a territory.

### Version

Introduced in API version 57.0.

### Fields

#### accessLevel

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Required. If your organization’s sharing model for accounts is Public Read/Write, valid values are only `Edit` and `All`. If no value is set for this field, this field value uses the default access level that is specified in Territory2Settings as permitted by the organization’s sharing settings.
- **Possible values:**
  - **Read**
  - **Edit**
  - **Transfer**
  - **All**

#### objectType

- **Type:** string
- **Required:** Yes
- **Description:** Required. The type of object associated to the territory. For example, Lead.

## Territory2RuleAssociation Type

Represents the association of an object assignment rule to a territory.

### Version

Introduced in API version 32.0.

### Fields

#### inherited

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the rule is inherited from a parent territory (`true`) or local to the current territory (`false`).

Rule inheritance flows from the parent territory where the rule is created to the rule’s descendent territories, if any, in the territory model hierarchy. A local rule is created within a single territory and affects that territory only.

#### ruleName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of a rule associated with the territory. It isn’t necessary to fully qualify `ruleName` because Metadata API assumes that the rule belongs to the same model as the territory.

## Declarative Metadata Sample Definition

The following example shows the definition of a Territory2 component.

```
<?xml version="1.0" encoding="UTF-8"?>
<Territory2 xmlns="http://soap.sforce.com/2006/04/metadata" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema">
    <name>USA</name>
    <description>United States sales</description>
    <accountAccessLevel>Edit</accountAccessLevel>
    <opportunityAccessLevel>Read</opportunityAccessLevel>
    <caseAccessLevel>Edit</caseAccessLevel>
    <contactAccessLevel>Edit</contactAccessLevel>
    <parentTerritory>Worldwide_Sales</parentTerritory>
    <territory2Type>Geo</territory2Type>
    <objectAccessLevels>
        <accessLevel>All</accessLevel>
        <objectType>Lead</objectType>
    </objectAccessLevels>
    <ruleAssociations>
        <ruleName>AccRule1</name>
        <inherited>True</inherited>
     </ruleAssociations>
     <ruleAssociations>
        <ruleName>AccRule2</name>
        <inherited>False</inherited>
     </ruleAssociations>
     <customFields>
        <name>Activation_DateTime__c</name>
        <value xsi:type="xsd:dateTime">2014-07-16T05:05:00.000Z</value>
     </customFields>
     <customFields>
        <name>AutoNumber__c</name>
        <value xsi:type="xsd:string">T# 000001</value>
     </customFields>
     <customFields>
        <name>DeactivationDate__c</name>
        <value xsi:type="xsd:date">2016-07-12</value>
     </customFields>
     <customFields>
        <name>External_Id__c</name>
        <value xsi:type="xsd:string">AB2345</value>
     </customFields>
     <customFields>
        <name>ManagersPhone__c</name>
        <value xsi:nil="true"/>
     </customFields>
</Territory2>
```

The following is a `package.xml` sample. `FY13` and `FY14` represent the names of territory models and demonstrate that rules can have identical developer names within different models. A wildcard character (*) in place of the model name can be used to retrieve all rules in all models in an organization.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">    
    <types>
        <members>FY13</members>
        <members>FY14</members>
        <name>Territory2Model</name>
    </types>    

    <types>
        <members>FY13.USA</members>
        <members>FY13.Worldwide_Sales</members>
        <members>FY14.APAC</members>
        <members>FY14.USA</members>
        <name>Territory2</name>
    </types>
        
    <version>68.0</version>
</Package>
```

## Usage

- Triggers defined on Territory2 do *not* fire during a `deploy()` operation unless there is a deployment failure. For example, when a child territory references a parent and deploys before the parent territory, the failed components try to deploy again one at a time, allowing triggers to run.
- Sales Territories components don’t support packaging or change sets and aren’t supported in CRUD calls.
- For unlocked packaging, `Territory2` requires packages without a namespace.

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

