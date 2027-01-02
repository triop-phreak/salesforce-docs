---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42b7cfc11d9a65052f79ed651792d936a1d99ca5e5c5c001ebae9391910632cb
title: SfdcPartnerTenant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-sfdcpartnertenant.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sfdcpartnertenant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ba32efab23bebcd9220eb2d3460be5fc1776f16b44ffc3af64fca4c667bfa1e
products:
  - Salesforce Platform
---
# SfdcPartnerTenant

Represents a Salesforce org that contains information about a partner's customer's tenants and is stored in a Partner Business Org (PBO).

## Version

Introduced in API version 65.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Fields

### CustomerId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the customer associated with this tenant.

This field is a relationship field.
- **Relationship name:** Customer
- **Relationship type:** relationship
- **Refers to:** [SfdcCustomerForPartner](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sfdccustomerforpartner.html)

### IsSandbox

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 65.0
- **Description:** Derived field. Describes whether this tenant is a sandbox org.

The default value is `false`.
- **Default value:** false

### LastUsageReportingAttempt

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort

### LastUsageReportingReceived

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Required. The name of the tenant record.

### Tenant

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Introduced:** API version 65.0
- **Description:** Required. The core org 18 character ID. This field is unique within your organization.

### TenantStatus

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0
- **Description:** Derived field. The current status of the tenant.

### TimeZoneSidKey

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 65.0
- **Description:** Derived field. The timezone of the tenant org.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SfdcPartnerTenantHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

