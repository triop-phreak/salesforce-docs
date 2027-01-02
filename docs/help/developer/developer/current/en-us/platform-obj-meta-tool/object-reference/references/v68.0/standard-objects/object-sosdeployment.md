---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a14892e786211ee0b655a98f2d64de9a74b99e387d8b64be8e8fa3eb9f579a7a
title: SOSDeployment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-sosdeployment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sosdeployment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: afc1202dd147f790fb7447f5fc62db4d70e8932e4d01ac404f6c914b938bfb90
products:
  - Salesforce Platform
---
# SOSDeployment

Represents the general settings for deploying SOS video call capability in a native mobile application.

## Version

Introduced in API version 34.0.

## Supported Calls

`create()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization.

When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance slows down while Salesforce generates one for each record.

**note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the deployment.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The name of the deployment.

### OptionsIsBackwardFacingCameraEnabled

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Determines whether customers can use the backwards-facing camera on their mobile devices to talk to SOS agents.

### OptionsIsEnabled

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Determines whether the deployment is enabled for customers to request new SOS video calls.

### OptionsIsVoiceOnlyMode

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Determines whether video functionality is disabled for customers, making it so customers can only talk to SOS agents using only audio.

### QueueId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the queue that’s associated with the SOS deployment.

## Usage

Use this object to query and manage SOS deployments.

