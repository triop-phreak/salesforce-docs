---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d604fb30a4106a0c680559c03b0e9c3b8ba1eebf2a4ad5da6dd4b30013f96d69
title: NetworkAffinity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-networkaffinity.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-networkaffinity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 266fdfbba8948f4a4397ff3d7832a9073931e13b56f821c34f8eee49e8bd20f4
products:
  - Salesforce Platform
---
# NetworkAffinity

Represents a junction object that associates a user profile with a Network object, that is, with an Experience Cloud site. Use NetworkAffinity to assign a default Experience Cloud site to a user profile.

## Version

Introduced in API version 41.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To work with the NetworkAffinity object, you must have View Setup or Customize Application permission.

## Fields

### NetworkId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the default Experience Cloud site associated with a user profile.
- **Relationship name:** Network
- **Relationship type:** masterdetail
- **Refers to:** [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html)

### ProfileId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the user profile the default Experience Cloud site is assigned to.
- **Relationship name:** Profile
- **Relationship type:** relationship
- **Refers to:** [Profile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-profile.html)

## Usage

The default Experience Cloud site allows you to stamp site-agnostic email notifications to all users with that profile with the selected site's branding. The default Experience Cloud site also becomes the target destination for email notification links. Site-agnostic email notifications include notifications about records, such as cases, accounts, and opportunities.

The `NetworkId` field is not updatable through the Apex, REST API, or SOAP API. If you want to change the value for `NetworkId`, you must delete the record and create one with the right value.

