---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 930aa0f81a6089d60cf7790e126228e8c68e00385768e5facad054dc525b437f
title: ContainerAsyncRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-containerasyncrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-containerasyncrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d78410793e9b295fdfd1e6620cad9b31479e761e3dd352a462d753791f92448
products:
  - Salesforce Platform
---
# ContainerAsyncRequest

Allows you to compile and asynchronously deploy a MetadataContainer object to your organization.

## Version

Introduced in API version 26.0.

## Supported SOAP API Calls

`create()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Special Access Rules
- As of the Spring '20 release, to access ContainerAsyncRequest you must have both the View All Data and Customize Application user permissions.

## Fields

### DeployDetails

- **Type:** complexvalue
- **Required:** No
- **Properties:** Nillable
- **Introduced:** API version 31.0
- **Description:** Provides detailed XML for any compile errors reported during an asynchronous request. Includes `componentFailures`. Replaces the JSON field `CompilerErrors` in Tooling API version 31.0 and later.

### ErrorMsg

- **Type:** textarea
- **Required:** No
- **Properties:** Nillable
- **Description:** Errors reported during an asynchronous request.

### IsCheckOnly

- **Type:** boolean
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the asynchronous request compiles the code without making any changes to the organization (`true`) or compiles and saves the code (`false`).

This field is required.

You can compile without saving but you can’t save without compiling.
- **Default value:** false

### IsRunTests

- **Type:** boolean
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Sort
- **Description:** Reserved for future use.
- **Default value:** false

### MetadataContainerId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of a [MetadataContainer](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-metadatacontainer.md) object.

Specify a `MetadataContainerId` or a `MetadataContainerMemberId`, but not both.
- **Relationship name:** MetadataContainer
- **Relationship type:** relationship
- **Refers to:** [MetadataContainer](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-metadatacontainer.html)

### MetadataContainerMemberId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of an [ApexClassMember](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apexclassmember.md), [ApexTriggerMember](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apextriggermember.md), [ApexPageMember](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apexpagemember.md) or [ApexComponentMember](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apexcomponentmember.md) object.

Specify a `MetadataContainerId` or a `MetadataContainerMemberId`, but not both.
- **Relationship name:** MetadataContainerMember
- **Relationship type:** polymorphic
- **Refers to:** MetadataContainerMember, WorkflowAlertMember, WorkflowApexMember, WorkflowFieldUpdateMember, WorkflowOutboundMessageMember, WorkflowRuleMember, WorkflowTaskMember, ValidationRuleMember, AuraDefinitionChange, FtestDeclMd1Member, FtestDeclMd2Member, FtestDeclMd3Member, [ApexClassMember](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apexclassmember.html), [ApexTriggerMember](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apextriggermember.html), [CustomFieldMember](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-customfieldmember.html), [ApexComponentMember](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apexcomponentmember.html), [ApexPageMember](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apexpagemember.html)

### State

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Restricted picklist, Sort, Update
- **Description:** The state of the request.

This field is required.
- **Possible values:**
  - **Queued** — Queued — the job is in the queue.
  - **Invalidated** — Invalidated — Salesforce canceled the job because the results might not be valid. This state occurs if someone changes the container members while `IsCheckOnly=true`, or if a newer compile request is added to the queue.
  - **Completed** — Completed — the compilation or deployment finished. The `SymbolTable` fields for the specified object(s) were successfully updated. If `IsCheckOnly` is `false`, the `Body` for each object was saved and the `MetadataContainerId` field for each object was reset from the ID of the deployed [MetadataContainer](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-metadatacontainer.md) to the ID of the corresponding [ContainerAsyncRequest](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-containerasyncrequest.md) object.
  - **Failed** — Failed — the compilation or deployment failed for the reasons stated in the `CompilerError` field.
  - **Error** — Error — an unexpected error occurred. The messages in the `ErrorMsg` field can be provided to Salesforce support if the issue persists.
  - **Aborted** — Aborted — use this value to delete a queued deployment.

## Usage

When you deploy a ContainerAsyncRequest, you must specify whether to save the compiled entities:

- To compile entities without saving, set the request to `IsCheckOnly=true`. This option is only supported if a `MetadataContainerMember` is specified. A single `MetadataContainerMemberId` can’t be compiled without saving.
- To compile and save entities to your organization, set the request to `IsCheckOnly=false`.

If the compile succeeds, the `SymbolTable` field is updated on each object in the specified MetadataContainer. If the save or compile fails and a `SymbolTable` field cannot be updated, the field is cleared. If there is an outstanding save request, all updates, inserts, and deployments fail.

To terminate a queued deployment, set the `State` field to `Aborted`.

