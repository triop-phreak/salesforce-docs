---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b89aae2f67aa72302512d917bc1d6caeba4081f2fdc7932337dd28e2ecab2d5c
title: Extensibility for TMF632 v5 Party Management API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/Extensibility/TMF632/TMF632_extensibility.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMF632_extensibility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1065a22a2a243b2d1a7bd9741d7ff3e9db0701234d2782a5652fd2912d621752
products:
  - Communications
---
# Extensibility for TMF632 v5 Party Management API

This API uses the shared TMF extensibility framework. For an overview of the framework and the release when extensibility is available for each API, see [Extensibility for TMF APIs](https://developer.salesforce.com/docs/industries/communications/introduction_ext.md#available-in).

For the TMF632 API, extensibility is enabled through Apex lifecycle hooks and customizable GraphQL queries and mutations. These extension points let customers adjust request processing, validation, persistence, and response payloads for Individual and Organization party resources without changing the TMF632 API contract.

You can use the extension points to:

- Extend the main resource with additional fields.
- Map fields from related Salesforce records.
- Customize filters on the main resource and its sub-resources.
- Apply custom sorting to query results.
- Enrich GraphQL mutation payloads with custom fields or related records.
- Apply custom request validations.
- Refine or enrich API responses.
- Implement customer-defined soft-delete behavior.

TMF632 Individual resources are backed by Salesforce Contact records. TMF632 Organization resources are backed by Salesforce Account records.

**important:** - For access methods, prerequisites, and using the API, see [TMF632 v5 Party Management API](https://developer.salesforce.com/docs/industries/TMF632/TMF632.md).

## Supported Interfaces and Hooks

### Individual Party Management

| Interface Name                     | Hooks Supported                                                                                                                        | Preprocessing Capabilities                                                                        | GraphQL or Payload Customization                          | Post-processing Capabilities                                                             |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | --------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `IIndividualPartyManagementGET`    | `transformRequest`<br>`configureDefaultValidations`<br>`applyCustomValidations`<br>`customiseGraphQLQuery`<br>`handlePostOperation`    | Validate permissions and access rules, normalize query parameters, and apply business validations | Add fields, filters, sorting, or GraphQL snippets         | Refine, enrich, or replace GET responses                                                 |
| `IIndividualPartyManagementPOST`   | `transformRequest`<br>`configureDefaultValidations`<br>`applyCustomValidations`<br>`customiseMutationPayload`<br>`handlePostOperation` | Validate creation input and business rules                                                        | Add custom Contact fields or related-record mutations     | Perform side effects after creation; the returned value doesn't change the POST response |
| `IIndividualPartyManagementPATCH`  | `transformRequest`<br>`configureDefaultValidations`<br>`applyCustomValidations`<br>`customiseMutationPayload`<br>`handlePostOperation` | Validate partial updates and enforce conditional rules                                            | Add or modify Contact update fields and related mutations | Refine, enrich, or replace PATCH responses                                               |
| `IIndividualPartyManagementDELETE` | `transformRequest`<br>`configureDefaultValidations`<br>`applyCustomValidations`<br>`customiseMutationPayload`<br>`handlePostOperation` | Validate deletion permissions and dependency rules                                                | Define the Contact field and value used for soft deletion | Perform cleanup, audit, or logging after deletion                                        |

### Organization Party Management

TMF632 Organization Party Management provides the same operation-level extension model for Organization resources backed by Account records.

| Operation                            | Hooks Supported                                                                                                                        | Preprocessing Capabilities                                                                        | GraphQL or Payload Customization                          | Post-processing Capabilities                      |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | --------------------------------------------------------- | ------------------------------------------------- |
| `IOrganizationPartyManagementGET`    | `transformRequest`<br>`configureDefaultValidations`<br>`applyCustomValidations`<br>`customiseGraphQLQuery`<br>`handlePostOperation`    | Validate permissions and access rules, normalize query parameters, and apply business validations | Add Account fields, filters, sorting, or GraphQL snippets | Refine, enrich, or replace GET responses          |
| `IOrganizationPartyManagementPOST`   | `transformRequest`<br>`configureDefaultValidations`<br>`applyCustomValidations`<br>`customiseMutationPayload`<br>`handlePostOperation` | Validate creation input and business rules                                                        | Add custom Account fields or related-record mutations     | Perform post-create processing                    |
| `IOrganizationPartyManagementPATCH`  | `transformRequest`<br>`configureDefaultValidations`<br>`applyCustomValidations`<br>`customiseMutationPayload`<br>`handlePostOperation` | Validate partial updates and enforce conditional rules                                            | Add or modify Account update fields and related mutations | Refine or enrich PATCH responses                  |
| `IOrganizationPartyManagementDELETE` | `transformRequest`<br>`configureDefaultValidations`<br>`applyCustomValidations`<br>`customiseMutationPayload`<br>`handlePostOperation` | Validate deletion permissions and dependency rules                                                | Define customer-specific soft-delete behavior             | Perform cleanup, audit, or logging after deletion |

## Query Transformations and Troubleshooting

`customiseGraphQLQuery` returns transformation instructions in a map with a top-level `nodes` key, and each node's `path` is a query alias, not a schema path. For the node properties, filter behavior, and troubleshooting, see [GraphQL Query Transformations](https://developer.salesforce.com/docs/industries/communications/guide/IIndividualPartyManagementGET.md#graphql-query-transformations).

For the mutation properties that `customiseMutationPayload` returns, see [GraphQL Transformation Instructions](https://developer.salesforce.com/docs/industries/communications/introduction_ext.md#graphql-transformation-instructions).
