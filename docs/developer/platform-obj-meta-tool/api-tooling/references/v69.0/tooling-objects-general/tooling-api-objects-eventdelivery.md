---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71edc963c36c6eaba4d5719f904e3acd0daa42e1bba8f73660f085908659785b
title: EventDelivery
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects-general/tooling-api-objects-eventdelivery.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects-ref/tooling-api-objects-eventdelivery.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09b0a6c90ac569bf4ac551b8e56947476f8645e603ba94f695280e2e443b68e6
products:
  - Salesforce Platform
---

# EventDelivery

Represents how an event instant maps to a target payload. Removed in API version 46.0. Available in API version 41.0 to 45.0.

## Supported SOAP Calls

`create()`, `delete()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST HTTP Methods

`GET`, `POST`, `PUT`, `PATCH`, `HEAD`

## Fields

### DeveloperName

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: The developer’s internal name for the event delivery used in the API.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### EventSubscriptionId

- **Type**: reference
- **Properties**: Filter, Group, Sort
- **Description**: Required. The ID of the subscription to deliver the data to.

### FullName

- **Type**: string
- **Properties**: Create, GroupGroup, Nillable
- **Description**: The unique name used as the event delivery identifier for API access. The `fullName` can contain only underscores and alphanumeric characters. It must be unique, begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

### Language

- **Type**: picklist
- **Properties**: Defaulted on create, Filter, GroupGroup, Nillable, Restricted picklist, Sort,
- **Description**: The language of the `MasterLabel`.

### ManageableState

- **Type**: ManageableState enumerated list
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Indicates the manageable state of the specified component that is contained in a package:

  - `beta`
  - `deleted`
  - `deprecated`
  - `deprecatedEditable`
  - `installed`
  - `installedEditable`
  - `released`
  - `unmanaged`

### MasterLabel

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: Master label for the event delivery. This internal label doesn’t get translated.

### Metadata

- **Type**: mns:EventDelivery
- **Properties**: Create, Nillable, Update
- **Description**: The event delivery’s metadata. Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### NamespacePrefix

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `NAMESPACE_PREFIX__COMPONENT_NAME` notation. The namespace prefix can have one of the following values.

  - In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
  - In orgs that are not Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### ReferenceData

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: User-defined non-unique identifier.

### Type

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: Required. Determines what action occurs when the event is delivered to the listeners on behalf of the subscribers.
- **Possible values**:

  - `StartFlow`—When the event occurs, it’s delivered to a flow of type CustomEvent. Those flows are built through Process Builder.
  - `ResumeFlow`—Reserved for future use.
