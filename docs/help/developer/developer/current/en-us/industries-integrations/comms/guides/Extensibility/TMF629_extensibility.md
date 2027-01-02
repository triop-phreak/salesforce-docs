---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 688fe9bb8d7de70eec5d1ebe980ca5c4a7e87e73d7e101586f72c84677c29aeb
title: Extensibility for TMF629 v4 Customer Management API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/Extensibility/TMF629_extensibility.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMF629_extensibility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1ea9c66a438dbcbc4d3b604b94559d39a95ec0bff6d5c4d027cfbc902f9f04c
products:
  - Communications
---
# Extensibility for TMF629 v4 Customer Management API

This API uses the shared TMF extensibility framework. For an overview of the framework and the release when extensibility is available for each API, see [Extensibility for TMF APIs](https://developer.salesforce.com/docs/industries/communications/guide/introduction_ext.md#available-in).

For the TMF629 API, extensibility is enabled through Apex lifecycle hooks and customizable GraphQL queries, allowing customers to adjust request and response payloads without compromising TMF compliance.
Pre-hooks validate or reshape incoming requests, and post-hooks refine or filter responses across all operations such as GET, POST, PATCH, and DELETE.

- Extend the main entity with additional fields
- Map a field from a different or related entity
- Customize WHERE clauses at the main entity level
- Customize WHERE clauses at the sub-resource level
- Apply sorting (ORDER BY) on main and sub-resource results

**important:** - For access methods, prerequisites, and using the API, see [TMF629 v4 Customer Management API](https://developer.salesforce.com/docs/industries/communications/TMF629/TMF629.md).

## Assumptions

The customer or integrator implements the pre-hook and post-hook Apex classes and customizes the GraphQL queries based on the provided interfaces and hooks.

## Interfaces and Hooks

The following table lists interfaces and corresponding lifecycle hooks supported for customizing the TMF629 operations.

| Interface Name            | Hooks Supported                                                                                       | Pre-processing Capabilities <div style="width:290px"></div>            | GraphQL / Payload Customization <div style="width:290px"></div>               | Post-processing Capabilities <div style="width:290px"></div> |
| ------------------------- | ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------ |
| ICustomerManagementGET    | `transformRequest`<br>`applyCustomValidations`<br>`customiseGraphQLQuery`<br>`handlePostOperation`    | Validate permissions, enforce access rules, apply business validations | Modify GraphQL query fields, filters, transformations                         | Refine or enrich API responses                               |
| ICustomerManagementPOST   | `transformRequest`<br>`applyCustomValidations`<br>`customiseMutationPayload`<br>`handlePostOperation` | Validate creation input and business rules                             | Enrich creation payload with additional fields, metadata, or related entities | Adjust final POST response after persistence                 |
| ICustomerManagementPATCH  | `transformRequest`<br>`applyCustomValidations`<br>`customiseMutationPayload`<br>`handlePostOperation` | Validate update payloads, enforce conditional rules                    | Modify or enrich mutation payload before update                               | Refine response after patch operation                        |
| ICustomerManagementDELETE | `transformRequest`<br>`applyCustomValidations`<br>`customiseMutationPayload`<br>`handlePostOperation` | Validate delete permissions, enforce dependency and integrity checks   | Add deletion metadata, apply soft-delete logic, archive records               | Perform cleanup, logging, or response adjustments            |

## Requirements

- Use a current API version, such as v67.0, in the request URL. Requests that use older versions, such as v60.0, don't invoke the extension.
- Return transformation instructions from a hook in a map with a top-level `nodes` key. See [GraphQL Transformation Instructions](https://developer.salesforce.com/docs/industries/communications/guide/introduction_ext.md#graphql-transformation-instructions).

## Custom Fields and Custom Objects

Use the hooks to work with custom fields and custom objects without changing the TMF schema.

| **I want to**                                                             | **Interface and hook**                                                              | **How**                                                                                                                                |
| ------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Return custom fields from Account                                         | `ICustomerManagementGET`, `customiseGraphQLQuery`                                   | Add the fields with `addFields` on the `customerAccount` path.                                                                         |
| Return custom fields in the response body                                 | `ICustomerManagementGET`, `handlePostOperation`                                     | Add the values to the response, and return `payloadOverwritten` as `true` with the response in `updatedPayload`.                       |
| Set custom fields on Account or Contact during create or update           | `ICustomerManagementPOST` or `ICustomerManagementPATCH`, `customiseMutationPayload` | Use `addFields` or `modifyInput` on the node.                                                                                          |
| Create records for other standard or custom objects, such as `Address__c` | `ICustomerManagementPOST` or `ICustomerManagementPATCH`, `customiseMutationPayload` | Use `insertGraphQlSnippet` with Salesforce GraphQL syntax. Reference the new Account with `@{customerAccount}`.                        |
| Create an additional Account Contact Relationship                         | `ICustomerManagementPOST`, `customiseMutationPayload`                               | See [Create an Additional Account Contact Relationship](https://developer.salesforce.com/docs/industries/communications/guide/ICustomerManagementPOST.md#create-an-additional-account-contact-relationship). |

The POST and PATCH responses are built from the GET response. To return values from records you add, such as their Ids, add them in the `ICustomerManagementGET` hooks.

For guidance on choosing between `customiseMutationPayload` and `handlePostOperation`, see [Choose Between customiseMutationPayload and handlePostOperation](https://developer.salesforce.com/docs/industries/communications/guide/ICustomerManagementPOST.md#choose-between-customisemutationpayload-and-handlepostoperation).

## Troubleshooting

For query transformation problems, see [Troubleshooting Query Transformations](https://developer.salesforce.com/docs/industries/communications/guide/ICustomerManagementGET.md#troubleshooting-query-transformations).
