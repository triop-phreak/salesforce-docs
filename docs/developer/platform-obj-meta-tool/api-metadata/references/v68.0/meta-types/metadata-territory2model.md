---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ae44f4c6b43b06c031542ecaa29753f5ad695fac7012d643003a47c25214017
title: Territory2Model
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-territory2model.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-territory2model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 638403d7da55b548fd572dbc3138e52bc0a672e73e6dbc8d738541d3ee54d3ad
products:
  - Salesforce Platform
---
# Territory2Model

Represents the metadata associated with a territory model in Sales Territories. Available if Sales Territories has been enabled.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

Territory2Model components have the suffix `territory2Model` and are stored in the `territory2Models` folder.

## Version

Introduced in API version 32.0.

## Special Access Rules

The Territory2Model object has a `State` field in the SOAP API. States include `Planning`, `Active`, `Archived`, and several other states, such as `Cloning`, that indicate that a process is underway. Users who do not have the Manage Territories permission can access models in `Active` state. The Manage Territories permission is required for `deploy()` calls for all territory management entities. Using `retrieve()` without the Manage Territories permission returns only entities that belong to a Territory2Model in `Active` state. We recommend against retrieving without the Manage Territories permission because the call retrieves only partial data.

## Fields

### customFields

- **Type:** [FieldValue[]](./metadata-territory2.md#fieldvalue-type)
- **Required:** No
- **Description:** Custom fields defined on the Territory2Model object and used by this model. Their metadata is captured separately.

- Territory2 and Territory2Model objects do not handle values for Text Area (Long), Text Area (Rich), and text-encrypted custom fields.
- Fields are referenced using their API names. Compound field types like Location appear as their constituent column fields. For example, `nnn_Latitude__s`, `nnn_Longitude__s` where “nnn” is the field name and the suffixes are the geolocation components.
- Values of required custom fields are enforced during the `deploy()` operation.

### description

- **Type:** string
- **Required:** No
- **Description:** A description for the territory model.

### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The user interface label for the territory model.

### recordVisibility

- **Type:** string
- **Required:** No
- **Description:** Specifies the visibility setting that controls which records are visible to users within this territory model.

### userRecordAccess

- **Type:** string
- **Required:** No
- **Description:** Specifies the level of access that users assigned to territories in this model have to records associated with those territories.

## Declarative Metadata Sample Definition

The following example shows the definition of a Territory2Model component.

```
<?xml version="1.0" encoding="UTF-8"?>
    <Territory2Model xmlns="http://soap.sforce.com/2006/04/metadata" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema">
    <name>FY13</name>
    <description>Geographic allocation</description>
    <customFields>
        <name>Activation_DateTime__c</name>
        <value xsi:type="xsd:dateTime">2014-07-16T05:05:00.000Z</value>
    </customFields>
    <customFields>
        <name>AutoNumber__c</name>
        <value xsi:type="xsd:string">M# 000001</value>
    </customFields>
    <customFields>
        <name>DeactivationDate__c</name>
        <value xsi:type="xsd:date">2016-07-12</value>
    </customFields>
    <customFields>
        <name>External_Id__c</name>
        <value xsi:nil="true"/>
    </customFields>
</Territory2Model>
```

## Usage

- The `retrieve()` call *does not* return models in these four states: `Cloning`, `Cloning Failed`, `Deleting`, and `Deletion Failed`.
- Whenever a model is created, its initial state is `Planning`. You can only do a `deploy()` operation for models in `Planning` or `Active` state. The same requirement applies to territories and rules associated with those models. For example, sometimes you can have a model in `Planning` state on a sandbox org, and a model with the same developer name in `Archived` state on your production org. The `deploy()` operation on production fails because that model’s state is `Archived` and that state prevents changes to the model.
- Because of the state restrictions, if you have territory models in different orgs with identical developer names and you attempt a `deploy()` operation, Metadata API attempts to create new models. However, that operation fails because of the developer name conflict. For example, sometimes you can have a model in `Planning` state on a sandbox org, and a model with the same developer name in `Archived` state on your production org. The` deploy()` operation on production fails because that model’s state is `Archived` and that state prevents changes to the model.
- If you try to delete a model that has territories, then the `delete()` call changes the model’s state to `Deleting` and cascade deletes all territories, rules, and user associations in the model. Deleting can take some time depending on the number of territories in the model.
- Whenever a model is created, its initial state is `Planning`. If a model with the same developer name already exists, it already has a state, so we do not include the `State` field in Territory2.
- Sales Territories components don’t support packaging or change sets and aren’t supported in CRUD calls.
- Namespaces aren’t supported for unlocked packages.

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

