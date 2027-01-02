---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 692db1f127df682d46669698e15f1c1e94d650cb57bcba071cec2a13dc20a9af
title: Extensibility for TMF637 v5 Product Inventory Management API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/Extensibility/TMF637_extensibility.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMF637_extensibility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 646ae0b7523b78edbce49e18e4ba953ff43ddd3e28e8297c026d3ee0c7405798
products:
  - Communications
---
# Extensibility for TMF637 v5 Product Inventory Management API

This API uses the shared TMF extensibility framework. For an overview of the framework and the release when extensibility is available for each API, see [Extensibility for TMF APIs](https://developer.salesforce.com/docs/industries/communications/guide/introduction_ext.md#available-in).

Extensibility applies only to TMF637 v5 on the Salesforce platform. It is enabled through Apex lifecycle hooks and customizable GraphQL queries, so you can adjust request and response payloads without compromising TMF compliance. Pre-hooks validate or reshape incoming requests, and post-hooks refine or filter responses for GET (list and retrieve).

Implement `comms_apex_ext.IProductInventoryManagementGET`. POST, PATCH, and DELETE do not have extensibility interfaces.

- Extend the main entity with additional fields
- Map a field from a different or related entity
- Customize WHERE clauses at the main entity level
- Customize WHERE clauses at the sub-resource level
- Apply sorting (ORDER BY) on main and sub-resource results

When the Apex implementation returns a non-empty `updatedPayload`, that payload is set on the representation. When the payload is null or empty, `updatedPayload` is omitted from the response.

**important:** - For access methods, prerequisites, and using the API, see [TMF637 v5 Product Inventory Management API](https://developer.salesforce.com/docs/industries/communications/TMF637/TMF637v5.md).
- The managed-package TMF637 v4 API is extended with OmniStudio components. See [Extend the TMF637 v4 API](https://developer.salesforce.com/docs/industries/communications/TMF637/extend_tmf637_apis.md).

## Assumptions

The customer or integrator implements the pre-hook and post-hook Apex classes and customizes the GraphQL queries based on the provided interfaces and hooks.

## Interfaces and Hooks

The following table lists interfaces and corresponding lifecycle hooks supported for customizing the TMF637 operations.

| Interface Name                 | Hooks Supported                                                                                                                     | Pre-processing Capabilities <div style="width:290px"></div>            | GraphQL / Payload Customization <div style="width:290px"></div> | Post-processing Capabilities <div style="width:290px"></div> |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | --------------------------------------------------------------- | ------------------------------------------------------------ |
| IProductInventoryManagementGET | `transformRequest`<br>`configureDefaultValidations`<br>`applyCustomValidations`<br>`customiseGraphQLQuery`<br>`handlePostOperation` | Validate permissions, enforce access rules, apply business validations | Modify GraphQL query fields, filters, transformations           | Refine or enrich API responses, including `updatedPayload`   |

## Query Transformations and Troubleshooting

`customiseGraphQLQuery` returns transformation instructions in a map with a top-level `nodes` key, and each node's `path` is a query alias, not a schema path. For the node properties, filter behavior, and troubleshooting, see [GraphQL Query Transformations](https://developer.salesforce.com/docs/industries/communications/guide/IProductInventoryManagementGET.md#graphql-query-transformations).
