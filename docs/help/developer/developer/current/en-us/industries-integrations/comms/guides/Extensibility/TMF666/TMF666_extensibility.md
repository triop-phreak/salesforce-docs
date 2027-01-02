---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bbbf4f10dc836697a0a071eeddd3bf2f6cf09891ee293e46e41521297b264315
title: Extensibility for TMF666 v5 Account Management API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/Extensibility/TMF666/TMF666_extensibility.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMF666_extensibility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f552d1390063b3516b03f453110ed923034e11f42effafa0f80fed64c1930dc3
products:
  - Communications
---
# Extensibility for TMF666 v5 Account Management API

This API uses the shared TMF extensibility framework. For an overview of the framework and the release when extensibility is available for each API, see [Extensibility for TMF APIs](https://developer.salesforce.com/docs/industries/communications/introduction_ext.md#available-in).

For the TMF666 API, extensibility is enabled through Apex lifecycle hooks and customizable GraphQL queries and mutations. These extension points let customers validate and transform requests, customize Billing Account persistence, and enrich API processing without changing the TMF666 contract.

You can use the extension points to:

- Extend Billing Accounts with additional fields.
- Map fields from Billing Account and related Salesforce records.
- Customize GET fields, filters, sorting, and nested GraphQL selections.
- Apply custom request validations.
- Customize POST, PATCH, and DELETE mutations.
- Refine GET processing and run post-operation logic.
- Enforce customer-specific rules before a Billing Account is deactivated.

TMF666 v5 currently supports the `billingAccount` resource.

**important:** - For access methods, prerequisites, and using the API, see [TMF666 v5 Account Management API](https://developer.salesforce.com/docs/industries/TMF666/TMF666.md).

## Supported Interfaces and Hooks

| Interface Name             | Hooks Used by the Operation                                                                                                            | Primary Customization                                   |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| `IAccountManagementGET`    | `transformRequest`<br>`configureDefaultValidations`<br>`applyCustomValidations`<br>`customiseGraphQLQuery`<br>`handlePostOperation`    | Customize Billing Account queries and post-processing   |
| `IAccountManagementPOST`   | `transformRequest`<br>`configureDefaultValidations`<br>`applyCustomValidations`<br>`customiseMutationPayload`<br>`handlePostOperation` | Validate and customize Billing Account creation         |
| `IAccountManagementPATCH`  | `transformRequest`<br>`configureDefaultValidations`<br>`applyCustomValidations`<br>`customiseMutationPayload`<br>`handlePostOperation` | Validate and customize partial Billing Account updates  |
| `IAccountManagementDELETE` | `transformRequest`<br>`configureDefaultValidations`<br>`applyCustomValidations`<br>`customiseMutationPayload`<br>`handlePostOperation` | Validate and customize logical Billing Account deletion |

`IAccountManagementGET` inherits from `ICommsGET` and the common `ICommsExtensible` contract.

## Query Transformations and Troubleshooting

`customiseGraphQLQuery` returns transformation instructions in a map with a top-level `nodes` key, and each node's `path` is a query alias, not a schema path. For the node properties, filter behavior, and troubleshooting, see [GraphQL Query Transformations](https://developer.salesforce.com/docs/industries/communications/guide/IAccountManagementGET.md#graphql-query-transformations).

For the mutation properties that `customiseMutationPayload` returns, see [GraphQL Transformation Instructions](https://developer.salesforce.com/docs/industries/communications/introduction_ext.md#graphql-transformation-instructions).
