---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac44ace524200c2bb85c2878c6aaaa924f9d3958deb985cd0d9c3300fc3b8b6a
title: UserAuthCertificate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-userauthcertificate.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userauthcertificate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67477d5f7e3705ea431a63a609e6886699691e3f469609e605b625c426721f14
products:
  - Salesforce Platform
---
# UserAuthCertificate

Represents a user authentication certificate in your org. A user certificate is a unique PEM-encoded X.509 digital certificate to authenticate individual users to your org.

## Version

Introduced in API version 45.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- This object is only available in orgs with `Let users authenticate with a certificate` enabled in Identity Verification. Only users with the Manage Internal Users permission can access this object.

## Fields

### CertificateChain

- **Type:** base64
- **Properties:** Create, Update
- **Description:** The uploaded PEM files can contain a single certificate or up to 10 certificates in a certificate chain. Uploaded PEM files can’t be larger than 1 MB.

### CertificateChainLength

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The auto-generated length of the certificate or certificate chain in the uploaded PEM file.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. When creating large sets of data, always specify a unique `DeveloperName ` for each record. If no ` DeveloperName ` is specified, Salesforce generates one for each record, which slows performance.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### ExpirationDate

- **Type:** datetime
- **Properties:** Filter, Sort
- **Description:** The expiration date of the uploaded certificate.

### Fingerprint

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The unique fingerprint of the uploaded certificate.

### FingerprintSha256

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Introduced:** API version 53.0

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language in which to display the certificate.
- **Possible values:**
  - **da** — da
  - **de** — de
  - **en_US** — en_US
  - **es** — es
  - **es_MX** — es_MX — Mexico)
  - **fi** — fi
  - **fr** — fr
  - **it** — it
  - **ja** — ja
  - **ko** — ko
  - **nl_NL** — nl_NL
  - **no** — no
  - **pt_BR** — pt_BR — Brazil)
  - **ru** — ru
  - **sv** — sv
  - **th** — th
  - **zh_CN** — zh_CN — Simplified)
  - **zh_TW** — zh_TW — Traditional)

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** A descriptive name for the certificate.

### SerialNumber

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The serial number of the uploaded certificate.

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The user associated with the certificate.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

