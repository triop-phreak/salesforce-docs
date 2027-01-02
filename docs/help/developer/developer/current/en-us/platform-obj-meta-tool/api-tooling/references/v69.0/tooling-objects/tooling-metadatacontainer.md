---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 624c946ae8c3eb6291962476b192781ab5c9bf6c897f9cfd88bd31a256d6d811
title: MetadataContainer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-metadatacontainer.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-metadatacontainer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd4201e1985df6ca49c75a0c8939546ceac86ad6ae276732ec374700378415d5
products:
  - Salesforce Platform
---

# MetadataContainer

Manages working copies of ApexClassMember, ApexTriggerMember, ApexPageMember, and ApexComponentMember objects, including collections of objects to be deployed together.

## Version

Introduced in API version 26.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Special Access Rules
- As of the Spring '20 release, to access MetadataContainer you must have the View All Data user permission and either the Author Apex user permission or the Customize Application user permission.

## Fields

### Name

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the MetadataContainer. If a container with the same name already exists, an error is reported on `create()` or `POST`.

This field is required.

## Usage

Use a MetadataContainer as a package for your tool’s workspace. As a user works in the tool, update the [ApexClassMember](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apexclassmember.md), [ApexTriggerMember](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apextriggermember.md), [ApexPageMember](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apexpagemember.md), and [ApexComponentMember](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apexcomponentmember.md) objects in the MetadataContainer and use a [ContainerAsyncRequest](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-containerasyncrequest.md) object to save and deploy changes to the current organization.

A MetadataContainer can be reused, but container members can’t.

- When a ContainerAsyncRequest completes successfully, the `MetadataContainerId` field on all container members is changed from the ID of the MetadataContainer to the ID of the ContainerAsyncRequest. At this point, container members can no longer be modified or deployed, and can’t be queried via the MetadataContainer; you have to query the ContainerAsyncRequest to see what was deployed.
- If the deployment fails, container members remain on the MetadataContainer and can still be modified until they are successfully deployed on another ContainerAsyncRequest. The `MetadataContainerId` field on the completed (failed deployment) ContainerAsyncRequest is set to the ID of the MetadataContainer, so you can have multiple completed ContainerAsyncRequests on a single MetadataContainer.

**note:** Deleting a MetadataContainer deletes all objects that reference it.

