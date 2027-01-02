---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 844c775e9f918e14ea1bc31584e048250be7339eca484a8343cddfa72bea15f0
title: SfdcPartnerTenantPackage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-sfdcpartnertenantpackage.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sfdcpartnertenantpackage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff4aa618b3183f4ed8b57f74a368ef6c401e7a32c0a4308c9f6b98d64630e7ed
products:
  - Salesforce Platform
---
# SfdcPartnerTenantPackage

Represents a package installed in a tenant org and tracked in a Partner Business Org (PBO).

## Version

Introduced in API version 66.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### InstalledDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time when the package was initially installed.

### LastInstalledDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time when the package was last installed.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The auto-generated name of the tenant package, in the format: PTP-{00000000}.

### PartnerPackageId

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the package that is installed in the tenant org.

This field is a relationship field.

### PartnerPackageVersionId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### PartnerTenantId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the Salesforce org that installed the package.

This field is a relationship field.
- **Relationship name:** PartnerTenant
- **Relationship type:** relationship
- **Refers to:** [SfdcPartnerTenant](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sfdcpartnertenant.html)

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The install status of the package in the tenant org.
- **Possible values:**
  - **i** — i — Installed
  - **u** — u — Uninstalled

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SfdcPartnerTenantPackageHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

