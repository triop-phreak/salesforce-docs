---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd37a6e3a217a3cd4bb049b42a9c180dfe88aff1cb1ca4bcd2f56545acfb909b
title: TenantSecurityCertificate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-tenantsecuritycertificate.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecuritycertificate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 360c38cc9beffa8c49f5692fc566b063874502e3b6b34885bc42ced8fd62635f
products:
  - Salesforce Platform
---
# TenantSecurityCertificate

Stores metric details related to public key certificate information. The certificate binds the public key to the identity of an entity.

## Version

Introduced in API version 63.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is read only.

## Fields

### Action

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The action taken on this certificate. Possible values are:

- `Added`
- `Removed`
- `Updated`

### ActionBy

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The user who made this change.

### ActionDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date this action was taken.

### CertCreatedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** When this certificate was created.

### DetailIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The ID of the individual detail record. This field is unique within your organization.

### ExpirationDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** When this certificate expires.

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether this certificate is active.
- **Default value:** false

### IsCaSigned

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether this certificate is signed by the issuer (true) or not (false).
- **Default value:** false

### IsPlatformEncrypted

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Whether this certificate is encrypted with Platform Encryption.
- **Default value:** false

### IsPrivateKeyExportable

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether this certificate’s private key is exportable.
- **Default value:** false

### KeySize

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The length of the public key.

### MetricIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update

### MetricsType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of data being collected.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** A user-friendly name for the certificate.

### Tenant

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The ID of the tenant with this certificate.

### TenantName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The name of the tenant with this certificate.

