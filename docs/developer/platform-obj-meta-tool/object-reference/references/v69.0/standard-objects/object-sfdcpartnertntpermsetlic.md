---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8e052c8c39398bea9544ab392336fb430e15712a153b1bd612a692c0f451392
title: SfdcPartnerTntPermSetLic
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-sfdcpartnertntpermsetlic.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sfdcpartnertntpermsetlic.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7e795ebe43d2148d7cdd37957b4ca549b130b0b9e6601cd09b73f2cb0da0485
products:
  - Salesforce Platform
---
# SfdcPartnerTntPermSetLic

Represents Permission Set License (PSL) tracking for a tenant package in a Partner Business Org (PBO). Used to track seats, expiration dates, and license statuses from both the management and subscriber org for PSLs.

## Version

Introduced in API version 66.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### ManagementExpirationDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The date when the license expires for the management org.

### ManagementLicenseStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Describes whether the licenses from the management org have been provisioned.
- **Possible values:**
  - **Active** — Active
  - **Free** — Free
  - **Trial** — Trial

### ManagementProvisionedSeats

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Number of seats provisioned from the partner org.

### ManagementStartDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The auto-generated name of the PSL in the format: PTPL-{00000000}.

### PartnerTenantPackageId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the tenant package this PSL record belongs to.

This field is a relationship field.
- **Relationship name:** PartnerTenantPackage
- **Relationship type:** relationship
- **Refers to:** [SfdcPartnerTenantPackage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sfdcpartnertenantpackage.html)

### SfdcPartnerPermSetLicenseId

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the PSL definition being tracked.

This field is a relationship field.

### ShouldSuppressProvisioning

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### SubscriberExpirationDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The date when the license expires for the subscriber.

### SubscriberLicenseStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Describes whether the licenses for the subscriber have been provisioned.
- **Possible values:**
  - **Active** — Active
  - **Free** — Free
  - **Trial** — Trial

### SubscriberProvisionedSeats

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of seats provisioned in the Subscriber Org.

### TrialExpirationDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort

### TrialSeats

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort

### UsedSeats

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of seats for the license that have been assigned at the subscriber org.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SfdcPartnerTntPermSetLicHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

