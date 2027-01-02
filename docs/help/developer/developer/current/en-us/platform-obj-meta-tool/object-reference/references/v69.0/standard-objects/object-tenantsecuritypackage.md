---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a0b61f9ffae2b66be53db6461bd01b253c303eb8d2e8fc5602f073c0300055e
title: TenantSecurityPackage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-tenantsecuritypackage.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecuritypackage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10471e5e7b8c26856506a98290eb2e5c66ea509c9923dab046c8b01978099804
products:
  - Salesforce Platform
---
# TenantSecurityPackage

Stores details about managed and unmanaged packages that are added, updated, or removed from a tenant in Security Center. Use this object to identify whether new packages are installed, upgraded, or uninstalled from your connected tenants. This object is available to Security Center subscribers in API version 53.0 and later.

## Version

Introduced in API version 50.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object can only be read and queried.

## Fields

### Action

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The action taken on a package within a tenant. The options are:

- `Added`
- `Removed`

### ActionDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date the action was taken.

### AppExchangeReady

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Indicates whether the package has passed AppExchange review.

### DetailIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The ID of the individual detail record. This field is unique within your org.

### InstalledBy

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Introduced:** API version 56.0
- **Description:** The user that installed the package.

### MetricIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the type of metric that was counted.

### MetricsType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of data being collected.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the metric for which data is being collected.

### NamespacePrefix

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The namespace prefix associated with the package.

### PackageIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 60.0
- **Description:** The unique identifier of the package.

### PackageName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The name of the package being added to or removed from the tenant.

### Publisher

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The name of the publisher that created the package.

### ReleaseStatus

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The release status of the package. The options are:

- `Beta`
- `Released`

### Tenant

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The ID of the tenant that the package was added to or removed from.

### TenantName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The name of the tenant that the package was added to or removed from.

### UninstalledBy

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Introduced:** API version 60.0
- **Description:** The user that uninstalled the package.

### Version

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The current version of the package.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [TenantSecurityPackageChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [TenantSecurityPackageFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [TenantSecurityPackageHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [TenantSecurityPackageOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [TenantSecurityPackageShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

