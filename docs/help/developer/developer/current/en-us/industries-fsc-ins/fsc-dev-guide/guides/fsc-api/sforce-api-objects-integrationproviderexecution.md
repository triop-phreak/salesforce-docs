---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e47434047bc200058dbc33b9d8e0db97471ef28435aaedc2c362de15a27fb68
title: IntegrationProviderExecution
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-integrationproviderexecution.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-integrationproviderexecution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ceb12b117da318a20207a9411115151e6485572447d0c1107f730ad4823891fb
products:
  - Financial Services
---

# IntegrationProviderExecution

Represents the execution instance of an integration provider. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ErrorCode

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The error code returned from the integration execution.

### ExecutionDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Sort, Update
- **Description**: The date and time an integration is executed.

### ExecutionStepInstanceId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The instance of the integration execution.

  This field is a relationship field.

- **Relationship Name**: ExecutionStepInstance
- **Refers To**: FulfillmentStep

### IntegrationProviderDefId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The integration definition associated with the integration execution.

  This field is a relationship field.

- **Relationship Name**: IntegrationProviderDef
- **Refers To**: IntegrationProviderDef

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the integration provider execution record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the record owner.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### ReferenceObjectIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The object referenced to execute an integration.

### RequestPayloadId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The content document that stores the request payload associated with the integration execution.

  This field is a relationship field.

- **Relationship Name**: RequestPayload
- **Refers To**: ContentDocument

### ResponsePayloadId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The content document that stores the response payload associated with the integration execution.

  This field is a relationship field.

- **Relationship Name**: ResponsePayload
- **Refers To**: ContentDocument

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the status of the integration execution.
- **Possible values**:

  - `Failed`
  - `In Progress`
  - `Not Started`—Pending
  - `Success`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [IntegrationProviderExecutionChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [IntegrationProviderExecutionFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [IntegrationProviderExecutionHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [IntegrationProviderExecutionOwnerSharingRule](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [IntegrationProviderExecutionShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
