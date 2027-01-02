---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 871b13e37634b87cd4c5d755c973aca96dd9f95c4dacd3c851248b7342b271bc
title: DomainProvision
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-domainprovision.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-domainprovision.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2ddaf5c62cf44e7f1044650921c54a5c179425a86421cc46446b74300369396
products:
  - Salesforce Platform
---
# DomainProvision

Represents provisioned changes to custom domains.

Custom domains are domains that you own, such at https://www.example.com, that serve your site content. When you save a change to a custom domain, Salesforce provisions the updated domain and a corresponding DomainProvision record is created. The latest DomainProvision record for a [Domain](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_domain.htm) represents the current state of the domain.

## Version

Introduced in API version 50.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`, `retrieve()`

## Supported REST API Methods

`GET`, `HEAD`, `Query`

## Special Access Rules
- Only users with the Salesforce Integration user permission can access this object.

## Fields

### CnameTarget

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 43.0
- **Description:** Represents the canonical name (CNAME) of the external host or server for this domain. If you use a non-Salesforce provider, such as your own external server or CDN provider, to serve your domain, this field points to the CNAME of the external provider.

### DomainId

- **Type:** ID
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort

### IsActive

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Represents whether the provisioning for this domain is processing or complete (`true`) or not (`false`). When you activate a provisioned domain, this field is set to `false`.

The default value is `false`.
- **Default value:** false

### ProvisionEndDate

- **Type:** datetime
- **Required:** No
- **Properties:** Filter, Nillable, Sort
- **Description:** Represents when the provisioning process was finished.

### ProvisionFinalizeDate

- **Type:** datetime
- **Required:** No
- **Properties:** Filter, Nillable, Sort
- **Description:** Represents when the provisioning process was canceled or when the provisioned domain was activated.

### ProvisionStartDate

- **Type:** datetime
- **Required:** No
- **Properties:** Filter, Nillable, Sort
- **Description:** Represents when the provisioning process started.

### TargetCdnCertificate

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** If the domain is served on the Salesforce Content Delivery Network (CDN), represents the certificate that serves this domain.

If your domain uses another domain configuration option, this field is null.

### TargetDomainName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Represents the domain name, such as `www.example.com`.

