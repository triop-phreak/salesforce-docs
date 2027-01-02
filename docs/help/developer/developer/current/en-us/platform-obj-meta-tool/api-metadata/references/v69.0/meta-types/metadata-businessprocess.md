---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 676450c948df872f11fbb710b4f8ab424c0aabee95fd645cc79fbbc1eb8794c5
title: BusinessProcess
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-businessprocess.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-businessprocess.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6dcf3c9ba2d0afd1f4e63662037ca0a492396650acda4c9ce7bce6d338dc06e7
products:
  - Salesforce Platform
---

# BusinessProcess

The BusinessProcess metadata type enables you to display different picklist values for users based on their profile.

Multiple business processes allow you to track separate sales, support, and lead lifecycles. A sales, support, lead, or solution process is assigned to a record type. The record type determines the user profiles that are associated with the business process.

**important:** Don’t use business processes as an access control mechanism. Profile assignment governs create and edit access for business process but doesn’t govern read access. For example, a user assigned to a profile that isn't enabled for a particular business process can't create or edit it, but they can read the business process record.

Users with access to a business process can read all information it stores. Don’t store sensitive information in the business process description, name, or picklist values. Instead, store sensitive information in a separate object or fields to which you’ve applied appropriate access controls.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

Business processes are defined as part of the custom object or standard object definition. See [CustomObject](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customobject.md) for more information.

## Version

[BusinessProcess](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-businessprocess.md) components are available in API version 17.0 and later.

## Special Access Rules

Access to this object requires the View Setup and Configuration permission.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** Description for the business process.

### fullName

- **Type:** string
- **Required:** No
- **Description:** Required. The name used as a unique identifier for API access. This field is inherited from the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) component, but the string it contains is created differently than the `fullName` strings for other types. For a `fullName` string [BusinessProcess](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-businessprocess.md), the `fullName` is created combining the Entity Name and Business Process Name. For example, for a business process called “Bulk Orders” for opportunities, the `fullName` would be `Opportunity.Bulk Orders`. Use the object-qualified form (Opportunity. Bulk Orders) for API addressing, such as in a package.xml member in metadata retrieve results. When creating a business process in a CustomObject definition, use the bare process name (Bulk Orders) for the nested `<businessProcesses><fullName> ` value. The enclosing object already supplies the entity context.

### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates if the business process is active (`true`) or not (`false`).

### namespacePrefix

- **Type:** string
- **Required:** No
- **Description:** The namespace of the developer organization where the package was created.

### values

- **Type:** [PicklistValue[]](#picklistvalue-type)
- **Required:** No
- **Description:** A list of picklist values associated with this business process.

## PicklistValue Type

### Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

### Fields

#### allowEmail

- **Type:** boolean
- **Required:** No

#### closed

- **Type:** boolean
- **Required:** No

#### color

- **Type:** string
- **Required:** No

#### controllingFieldValues

- **Type:** string[]
- **Required:** No

#### converted

- **Type:** boolean
- **Required:** No

#### cssExposed

- **Type:** boolean
- **Required:** No

#### default

- **Type:** boolean
- **Required:** Yes

#### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

#### forecastCategory

- **Type:** ForecastCategories (enumeration of type string)
- **Required:** No

#### highPriority

- **Type:** boolean
- **Required:** No

#### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

#### probability

- **Type:** int
- **Required:** No

#### reverseRole

- **Type:** string
- **Required:** No

#### reviewed

- **Type:** boolean
- **Required:** No

#### won

- **Type:** boolean
- **Required:** No

## Declarative Metadata Sample Definition

The following is a sample XML definition of a lead business process.

```
<?xml version="1.0" encoding="UTF-8"?>
<CustomObject xmlns="http://soap.sforce.com/2006/04/metadata">
....
    <businessProcesses>
        <fullName>HardwareLeadProcess</fullName>
        <description>Lead Process for hardware division</description>
        <isActive>true</isActive>
        <values>
            <fullName>Closed - Converted</fullName>
            <default>false</default>
        </values>
        <values>
            <fullName>CustomLeadStep1</fullName>
            <default>false</default>
        </values>
        <values>
            <fullName>CustomLeadStep2</fullName>
            <default>false</default>
        </values>
        <values>
            <fullName>Open - Not Contacted</fullName>
            <default>false</default>
        </values>
        <values>
            <fullName>Working - Contacted</fullName>
            <default>true</default>
        </values>
    </businessProcesses>
....
</CustomObject>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file only when a [RecordType](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-recordtype.md) is specified. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

