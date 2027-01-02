---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd5f9d34fe28af6b92e2c8db5856d3fee7ebec1f1fc26290b7789cb4c9da14f0
title: Introducing Tooling API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/guides/intro-api-tooling.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-api-tooling.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1053ad2afe5787d056af03653e879e35d1d28d0781d7d6295f393c51d1fa77ad
products:
  - Salesforce Platform
---

# Introducing Tooling API

Use Tooling API to build custom development tools or apps for Lightning Platform applications. Tooling API’s SOQL capabilities for many metadata types allow you to retrieve smaller pieces of metadata. Smaller retrieves improve performance, which makes Tooling API a better fit for developing interactive applications.Tooling API provides SOAP and REST interfaces.

For example, you can:

- Add features and functionality to your existing Lightning Platform tools.
- Build dynamic modules for Lightning Platform development into your enterprise integration tools.
- Build specialized development tools for a specific application or service.

Tooling API exposes metadata used in developer tooling that you can access through REST or SOAP.

**tip:** For detailed descriptions of Tooling API objects and the REST resources and SOAP calls that each object supports, see [Tooling API Objects](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/reference-objects-list.html) in the **Reference** tab.

- **[When to Use Tooling API](https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-tasks.md)**

  Use Tooling API when you need fine-grained access to an org’s metadata. Tooling API’s SOQL capabilities for many metadata types allow you to retrieve smaller pieces of metadata. Smaller retrieves improve performance, which makes Tooling API a better fit for developing interactive applications.

- **[Tooling API Release Notes](https://developer.salesforce.com/docs/platform/api-tooling/guide/tooling-rns.md)**

  Use the Salesforce Release Notes to learn about the most recent updates and changes to Tooling API.

- **[SOQL Operation Limitations](https://developer.salesforce.com/docs/platform/api-tooling/guide/reference-objects-soql-limits.md)**

  Some Tooling API objects have SOQL limitations. These limitations apply to any Metadata Catalog query, which applies to all Custom Metadata Types and Metadata Catalog entities, not only the ones explicitly listed.

- **[SOSL Operation Limitations](https://developer.salesforce.com/docs/platform/api-tooling/guide/reference-objects-sosl-limits.md)**

  Two Tooling API objects, EntityDefinition and FieldDefinition, have some SOSL limitations. ExternalString and MetadataComponentDependency (Beta) don’t support SOSL searches.

- **[Considerations for CRUD Operations in Active Orgs](https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-crud-operations.md)**

  CRUD operations on most Tooling API objects are allowed in active orgs in API version 41.0 and later, just as they are in other kinds of orgs. However, for performance reasons you can’t perform CRUD operations in an active org for some Tooling API objects.

- **[Allow Metadata Save Operations to Complete with Returned Warnings](https://developer.salesforce.com/docs/platform/api-tooling/guide/tooling-metadata-save-warning.md)**

  When a metadata save operation generates warnings, the default behavior of Tooling API is to fail the operation without returning the warnings. For objects in both the Tooling API and Metadata API WSDLs, you can indicate that you want error-free save operations to complete successfully, returning any warnings.

- **[REST Overview](https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-rest-overview.md)**

  Use REST if you’re using a language that isn’t strongly typed, like JavaScript.

- **[API End-of-Life Policy](https://developer.salesforce.com/docs/platform/api-tooling/guide/tooling-api-eol.md)**

  See which Tooling REST and SOAP API versions are supported, unsupported, or unavailable.
