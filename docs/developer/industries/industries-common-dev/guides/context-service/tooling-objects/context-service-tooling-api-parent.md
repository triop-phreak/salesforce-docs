---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d385ee7b9bec6658f9d8c6ebb101c70e6cf66d8ef33cba7c85070d8252aae657
title: Context Service Tooling API Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/tooling-objects/context-service-tooling-api-parent.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/context-service-tooling-api-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c6d5716178ffd50ad6b0dd78987a73d916d75473571dcb2c75f8e5e319c3833
products:
  - Industry Solutions
---

# Context Service Tooling API Objects

Tooling API exposes metadata used in developer tooling that you can access through REST or SOAP. Tooling API’s SOQL capabilities for many metadata types allow you to retrieve smaller pieces of metadata.

For more information about Tooling API objects and to find a complete reference of all the supported objects, see [Introducing Tooling API](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/intro_api_tooling.htm)

- **[ContextAttrHydrationDetail](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-contextattrhydrationdetail.md)**

  Represents the SOQL (database) queries that fetch data for a chosen attribute from the input schema. This object is available in API version 59.0 and later.

- **[ContextAttribute](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-contextattribute.md)**

  Represents information about an attribute used to describe a context node. Each node can have one or many attributes associated with it. This object is available in API version 59.0 and later.

- **[ContextAttributeMapping](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-contextattributemapping.md)**

  Represents the relationship between the attribute defined in the context and the values in the related objects. This object is available in API version 59.0 and later.

- **[ContextDefinition](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-contextdefinition.md)**

  Represents information about a context definition. The context definition describes the relationship between the node structures within a context. This object is available in API version 59.0 and later.

- **[ContextDefinitionReference](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-contextdefinitionreference.md)**

  Represents information about reference from one Context Definition to another Context Definition. This object is available in API version 60.0 and later.

- **[ContextDefinitionSync](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-contextdefinitionsync.md)**

  Stores information for the sync operation of the custom definition with the standard definition. This object is available in API version 62.0 and later.

- **[ContextDefinitionVersion](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-contextdefinitionversion.md)**

  Represents information about the context definition version. Only one version can be active at a time. This object is available in API version 59.0 and later.

- **[ContextMapping](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-contextmapping.md)**

  Represents the mapping of both attributes and nodes to related objects. This object is available in API version 59.0 and later.

- **[ContextMappingIntent](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-contextmappingintent.md)**

  Represents the purpose associated to a context mapping. This object is available in API version 61.0 and later.

- **[ContextNode](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-contextnode.md)**

  Represents information about the structure of the nodes within the context. Within a structure, each node can have other nodes related to them and attributes to describe the object. A hierarchy for the nodes can also be defined here. This object is available in API version 59.0 and later.

- **[ContextNodeAttrDictionary](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-contextnodeattrdictionary.md)**

  Represents the relationship between the ContextNodeMapping and ContextDictionary objects as a junction table. This object is available in API version 62.0 and later.

- **[ContextNodeMapping](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-contextnodemapping.md)**

  Represents the relationship between the node in the context and values in the input schema. This object is available in API version 59.0 and later.

- **[ContextTag](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-contexttag.md)**

  Represents a shortened name of an attribute or node instead of its fully qualified tag structure name. This object is available in API version 59.0 and later.

- **[CtxAttrHydrationCtx](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-ctxattrhydrationctx.md)**

  Represents the queries that fetch the data for a chosen attribute from the input schema for context-to-context mapping This object is available in API version 61.0 and later.
