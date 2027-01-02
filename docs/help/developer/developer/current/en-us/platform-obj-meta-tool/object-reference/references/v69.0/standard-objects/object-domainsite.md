---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: efd5dfae4c8222a1703a534eff7aa7a8ac6c1a4e171aaffa0eb9b606378c87b6
title: DomainSite
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-domainsite.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-domainsite.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: afcdcf1618c1e3440b53a953b6295b311f62b3abdae26169a95e0aa9aaba4a2f
products:
  - Salesforce Platform
---

# DomainSite

Read-only junction object that joins the Site and Domain objects.

To access this object, Salesforce Sites, Digital Experiences, or Site.com must be enabled. `DomainSite` contains records for domains that serve your Experience Cloud sites only when enhanced domains are deployed. The system-managed site hostnames for those Experience Cloud sites end in `.my.site.com`. This object doesn’t contain records for legacy domains that serve Experience Cloud sites with hostnames that end in `.force.com`.

## Version

Introduced in API version 26.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- - Customer Portal users can’t access this object.
- To view this object, you must have either the View Setup and Configuration or Manage Custom Domains permission.
- Site.com Publisher users have read-only API access to the [Domain](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-domain.md) and DomainSite objects.

## Fields

### DomainId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the associated Domain.

This is a relationship field.
- **Relationship name:** Domain
- **Relationship type:** relationship
- **Refers to:** [Domain](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-domain.html)

### PathPrefix

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Shows where a site’s root exists on a domain. Can only be set for custom Web addresses. Always begins with a `/`.

### SiteId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the associated Site.

This is a relationship field.
- **Relationship name:** Site
- **Relationship type:** relationship
- **Refers to:** [Site](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-site.html)

## Usage

Use this read-only object to query or retrieve information about your sites.

