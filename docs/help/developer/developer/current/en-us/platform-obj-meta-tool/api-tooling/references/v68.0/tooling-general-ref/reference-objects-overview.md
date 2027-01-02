---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a66cdfd4242d6ed90bc864032e249f800167181a939696e2f479f889dc41285
title: Tooling API Namespaces
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-general-ref/reference-objects-overview.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-general/reference-objects-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: faa76bc42d5f6b27f6d17b85e8ac17aef75ecb6d98455e7aeac22506deb9bcff
products:
  - Salesforce Platform
---

# Tooling API Namespaces

Tooling API objects provide programmatic access to data and metadata.

The Tooling API WSDL includes four namespaces.

| Namespace                          | Used for                                                                                                                                                 | Prefix |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| `sobject.tooling.soap.sforce.com`  | Tooling API sObjects. Some sObjects have a Metadata field defined in the `mns` namespace.<br/>This namespace is available in API version 37.0 and later. | `ens`  |
| `fault.tooling.soap.sforce.com`    | Tooling API error codes. <br/>This namespace is available in API version 37.0 and later.                                                                 | `fns`  |
| `tooling.soap.sforce.com`          | General complex types, describe results, and all enum types in the Tooling API.                                                                          | `tns`  |
| `metadata.tooling.soap.sforce.com` | Objects and types that occur in both the Metadata API WSDL and the Tooling API WSDL. Elements in the two WSDLs might be defined differently.             | `mns`  |

Objects and types that are identical in the Tooling API and Metadata API WSDLs are documented in the Metadata API Developer Guide.

Objects and types that are different in the Tooling API WSDL or occur only in the Tooling API WSDL are documented in this guide.

Frequently occurring system fields are described in [System Fields](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-general/tooling-system-fields.md). You can verify the complete list of fields for an object by generating and reviewing the Tooling API WSDL.

**tip:** To learn how to use Tooling API to build custom development tools, see [Introducing Tooling API](https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-api-tooling.html) in the **Guides** tab.
