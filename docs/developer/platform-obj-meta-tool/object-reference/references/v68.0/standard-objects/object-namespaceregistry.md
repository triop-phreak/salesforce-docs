---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4fdd56f2ecde3a071afc92f37509de154c854c3e4e83b6adc6477d7f5089cc0
title: NamespaceRegistry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-namespaceregistry.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-namespaceregistry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd65808bd37969921ca66a2782bcc9349c2b0071d781586c984e23166d8f5837
products:
  - Salesforce Platform
---
# NamespaceRegistry

Represents a namespace that you can link to scratch orgs that were created from your org’s Dev Hub. You use the namespace when developing, packaging, and releasing an app. You can’t create this object with the API. Use the **Link Namespace** action in the Dev Hub graphical interface to insert a `NamespaceRegistry` record.

## Version

Introduced in API version 40.0.

## Supported Calls

`delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`

## Fields

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of this namespace registry entry.

### NamespaceOrg

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The org ID of the Developer Edition org where you've registered the namespace you want to link.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The namespace prefix that you want to link to the scratch org.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [NamespaceRegistryFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [NamespaceRegistryHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

