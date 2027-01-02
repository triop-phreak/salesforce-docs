---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d8df79a2d6707c63df53eadaa90764263bb05e4c0712aa12796383a523a3ab9
title: Extensibility for TMF APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/Extensibility/introduction_ext.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/introduction_ext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f697e3be3637bb4ed58766aca8e20c15c6d0c68716d7b35815694dbf6f282ac
products:
  - Communications
---
# Extensibility for TMF APIs

Salesforce’s TMF API extensibility framework enables customers to modify standard TMF-compliant APIs to meet specific business requirements while maintaining interoperability and scalability.
Customers extend TMF schemas through the TMF extension model, and Salesforce provides a backend framework that supports custom mappings, validations, transformations, and lifecycle hooks.

This framework enables customers to implement custom logic and additional attributes across TMF operations while adhering to platform guidelines for scalability, data integrity, and compliance.

## Key Features

- Flexible Field and Entity Mapping

  - Remap TMF payload fields to different Salesforce fields or objects
  - Support both standard and custom entities
  - Extend responses by adding or reshaping fields

- Attribute Extensibility

  - Allow customers to introduce additional TMF fields or sub-resources
  - Map newly added schema elements to Salesforce data structures

- Advanced Query Extensibility

  - Support custom filtering, sorting, and pagination
  - Enable object-level query extensions

- Custom Validations

  - Allow business-specific validation rules to be plugged into the request lifecycle
  - Support pre- and post-processing validation logic

- Transformations and Execution Hooks

  - Provide lifecycle hooks for request/response transformation
  - Support overrides for core transformation, pre-processing, and post-processing logic

- Inbound and Outbound API Extensibility
  - Apply custom logic to incoming API requests and outgoing API responses
  - Enable modifications for TMF (GET/POST/PATCH/DELETE) operations

## Architecture

The following block diagram provides a high-level overview of how the various components are involved in handling extensibility for TMF APIs.
![Extensibility](https://developer.salesforce.com/media/updated_ext_framework.png "Extensibility")

To know more about Apex and GraphQL:

- See [Apex Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_dev_guide.htm).
- See [GraphQL API](https://developer.salesforce.com/docs/platform/graphql/overview).

## Extend a TMF API

To extend a TMF API operation, implement the global Apex interface for that API and operation in your org. The framework discovers your class and calls its hooks while it processes each request.

### Step 1: Choose the Interface

Each API operation has its own interface in the `comms_apex_ext` namespace. Implement the interface for the operation that you want to extend.

| API                                       | GET                                                                          | POST                                                                           | PATCH                                                                            | DELETE                                                                             |
| ----------------------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| TMF621 v5 Trouble Ticket Management       | [ITroubleTicketManagementGET](https://developer.salesforce.com/docs/industries/communications/guide/ITroubleTicketManagementGET.md)                | [ITroubleTicketManagementPOST](https://developer.salesforce.com/docs/industries/communications/guide/ITroubleTicketManagementPOST.md)                | [ITroubleTicketManagementPATCH](https://developer.salesforce.com/docs/industries/communications/guide/ITroubleTicketManagementPATCH.md)                | [ITroubleTicketManagementDELETE](https://developer.salesforce.com/docs/industries/communications/guide/ITroubleTicketManagementDELETE.md)                |
| TMF622 v5 Product Ordering Management     | [IProductOrderGET](https://developer.salesforce.com/docs/industries/communications/guide/TMF622/IProductOrderGET.md)                               | [IProductOrderPOST](https://developer.salesforce.com/docs/industries/communications/guide/TMF622/IProductOrderPOST.md)                               | [IProductOrderPATCH](https://developer.salesforce.com/docs/industries/communications/guide/TMF622/IProductOrderPATCH.md)                               | [IProductOrderDELETE](https://developer.salesforce.com/docs/industries/communications/guide/TMF622/IProductOrderDELETE.md)                               |
| TMF629 v4 Customer Management             | [ICustomerManagementGET](https://developer.salesforce.com/docs/industries/communications/guide/ICustomerManagementGET.md)                          | [ICustomerManagementPOST](https://developer.salesforce.com/docs/industries/communications/guide/ICustomerManagementPOST.md)                          | [ICustomerManagementPATCH](https://developer.salesforce.com/docs/industries/communications/guide/ICustomerManagementPATCH.md)                          | [ICustomerManagementDELETE](https://developer.salesforce.com/docs/industries/communications/guide/ICustomerManagementDELETE.md)                          |
| TMF632 v5 Party Management (Individual)   | [IIndividualPartyManagementGET](https://developer.salesforce.com/docs/industries/communications/guide/TMF632/IIndividualPartyManagementGET.md)     | [IIndividualPartyManagementPOST](https://developer.salesforce.com/docs/industries/communications/guide/TMF632/IIndividualPartyManagementPOST.md)     | [IIndividualPartyManagementPATCH](https://developer.salesforce.com/docs/industries/communications/guide/TMF632/IIndividualPartyManagementPATCH.md)     | [IIndividualPartyManagementDELETE](https://developer.salesforce.com/docs/industries/communications/guide/TMF632/IIndividualPartyManagementDELETE.md)     |
| TMF632 v5 Party Management (Organization) | [IOrganizationPartyManagementGET](https://developer.salesforce.com/docs/industries/communications/guide/TMF632/IOrganizationPartyManagementGET.md) | [IOrganizationPartyManagementPOST](https://developer.salesforce.com/docs/industries/communications/guide/TMF632/IOrganizationPartyManagementPOST.md) | [IOrganizationPartyManagementPATCH](https://developer.salesforce.com/docs/industries/communications/guide/TMF632/IOrganizationPartyManagementPATCH.md) | [IOrganizationPartyManagementDELETE](https://developer.salesforce.com/docs/industries/communications/guide/TMF632/IOrganizationPartyManagementDELETE.md) |
| TMF637 v5 Product Inventory Management    | [IProductInventoryManagementGET](https://developer.salesforce.com/docs/industries/communications/guide/IProductInventoryManagementGET.md)          | Not available                                                                  | Not available                                                                    | Not available                                                                      |
| TMF666 v5 Account Management              | [IAccountManagementGET](https://developer.salesforce.com/docs/industries/communications/guide/TMF666/IAccountManagementGET.md)                     | [IAccountManagementPOST](https://developer.salesforce.com/docs/industries/communications/guide/TMF666/IAccountManagementPOST.md)                     | [IAccountManagementPATCH](https://developer.salesforce.com/docs/industries/communications/guide/TMF666/IAccountManagementPATCH.md)                     | [IAccountManagementDELETE](https://developer.salesforce.com/docs/industries/communications/guide/TMF666/IAccountManagementDELETE.md)                     |

### Step 2: Implement the Hooks

Implement every method that the interface declares so that the class compiles. Add custom logic only to the hooks that you need, and return the default or an empty value from the rest. The framework calls the hooks in this order.

| Hook                          | When It Runs                                                   | Use It To                                                                                                   |
| ----------------------------- | -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `transformRequest`            | Early in the request lifecycle, before any other hook.         | Adjust the request context for the later hooks, such as resolving an external ID to a Salesforce ID.        |
| `configureDefaultValidations` | Before the built-in validation rules run.                      | Enable, disable, or change the built-in validation rules.                                                   |
| `applyCustomValidations`      | Before the query or mutation runs.                             | Apply business rules. Return `validationStatus` set to `fail` to reject the request with an error response. |
| `customiseGraphQLQuery`       | Before the GraphQL query runs.                                 | Add fields, filters, or sort order to the query.                                                            |
| `customiseMutationPayload`    | Before the GraphQL mutation runs, for POST, PATCH, and DELETE. | Change the mutation payload.                                                                                |
| `preServiceHook`              | Before each service call, for TMF622 POST and PATCH only.      | Change or skip the outbound service-call payload.                                                           |
| `handlePostOperation`         | After the operation completes.                                 | Enrich or transform the response, or run follow-up logic.                                                   |

The hooks that an interface supports, and how the framework uses their return values, vary by API and operation. For example, TMF622 POST and PATCH call `preServiceHook` instead of `customiseGraphQLQuery` and `customiseMutationPayload`. For the method signatures, return values, and samples for each hook, see the interface page for the operation.

### Step 3: Deploy the Class

- Declare the class as `global` and annotate it with `@PermGuard('IndustriesComms.orgHasCommsTMFAPIAccess')`.
- Implement each interface in exactly one Apex class per org. The framework discovers the implementing class at run time. If more than one active class implements the same interface, the framework throws an `ImplementorDiscoveryException`.

### Sample Class

This sample extends TMF666 v5 Account Management GET. It adds a custom field to the query and adds a `source` field to each returned billing account. The other hooks return their default values.

```
@PermGuard('IndustriesComms.orgHasCommsTMFAPIAccess')
global class AccountManagementGETExtension implements comms_apex_ext.IAccountManagementGET {

    // Runs first. Pass the context through unchanged.
    global static Map<String, Object> transformRequest(Map<String, Object> context) {
        return context;
    }

    // Keep the built-in validation rules unchanged.
    global static Map<String, Boolean> configureDefaultValidations(
        Map<String, Boolean> defaultValidationConfiguration,
        Map<String, Object> context
    ) {
        return defaultValidationConfiguration;
    }

    // An empty map lets the request continue.
    global static Map<String, Object> applyCustomValidations(Map<String, Object> context) {
        return new Map<String, Object>();
    }

    // Add a custom field to the billing account query.
    global static Map<String, Object> customiseGraphQLQuery(
        Map<String, Object> graphQLAsMap,
        Map<String, Object> context
    ) {
        return new Map<String, Object>{
            'nodes' => new List<Object>{
                new Map<String, Object>{
                    'path'      => 'billingAccount',
                    'addFields' => new List<String>{ 'CustomField__c' }
                }
            }
        };
    }

    // Add a field to each billing account and return the updated payload.
    // A list GET returns the records in recordList.
    global static Map<String, Object> handlePostOperation(
        Map<String, Object> graphQLQueryResultAsMap,
        Map<String, Object> constructedTMFResponse,
        Map<String, Object> context
    ) {
        if (constructedTMFResponse == null) {
            return null;
        }
        Map<String, Object> updatedPayload = new Map<String, Object>(constructedTMFResponse);
        if (updatedPayload.containsKey('recordList')) {
            List<Object> records = new List<Object>();
            for (Object recordObj : (List<Object>) updatedPayload.get('recordList')) {
                Map<String, Object> record = new Map<String, Object>((Map<String, Object>) recordObj);
                record.put('source', 'apex_extensibility');
                records.add(record);
            }
            updatedPayload.put('recordList', records);
        } else {
            updatedPayload.put('source', 'apex_extensibility');
        }
        return new Map<String, Object>{
            'payloadOverwritten' => true,
            'updatedPayload'     => updatedPayload
        };
    }
}
```

For complete samples, see the interface page for each operation.

## Available In

From Spring'26, extensibility is implemented for TMF629 v4 Customer Management API available in the Salesforce platform.

To invoke the extensions, use API version v67.0 or later in the request URL. Older versions, such as v60.0, don't invoke them.

- [Extensibility for TMF629 v4 Customer Management](https://developer.salesforce.com/docs/industries/communications/Extensibility/TMF629_extensibility.md).

From Summer'26, extensibility is implemented for the following TMF APIs.

- [Extensibility for TMF621 v5 Trouble Ticket Management](https://developer.salesforce.com/docs/industries/communications/Extensibility/TMF621_extensibility.md).
- [Extensibility for TMF637 v5 Product Inventory Management](https://developer.salesforce.com/docs/industries/communications/Extensibility/TMF637_extensibility.md). Extensibility applies to TMF637 v5 on the Salesforce platform.

From Winter'27, extensibility is implemented for the following TMF APIs.

- [Extensibility for TMF622 v5 Product Ordering Management](https://developer.salesforce.com/docs/industries/communications/Extensibility/TMF622/TMF622_extensibility.md).
- [Extensibility for TMF632 v5 Party Management](https://developer.salesforce.com/docs/industries/communications/Extensibility/TMF632/TMF632_extensibility.md).
- [Extensibility for TMF666 v5 Account Management](https://developer.salesforce.com/docs/industries/communications/Extensibility/TMF666/TMF666_extensibility.md).

## Prerequisites

These prerequisites apply to all TMF APIs that support extensibility.

- The org must have the CommsCloud or CommsCloudTMFAPI license. The framework checks access with `IndustriesComms.orgHasCommsTMFAPIAccess`.
- Annotate each Apex class that implements an extensibility interface with `@PermGuard('IndustriesComms.orgHasCommsTMFAPIAccess')`.

Each API can have additional prerequisites. For details, see the API's page.

## GraphQL Transformation Instructions

Hooks customize the GraphQL that the framework runs by returning transformation instructions. This applies to every TMF API that supports extensibility.

- A GET hook, `customiseGraphQLQuery`, changes the query.
- A POST, PATCH, or DELETE hook, `customiseMutationPayload`, changes the mutation.

Both hooks return a map with a top-level `nodes` key. The value is a list of transformation nodes. Any other top-level key is ignored and the GraphQL isn't changed.

### Support by API

| **API**                  | **GET**                 | **POST**                   | **PATCH**                  | **DELETE**                 |
| ------------------------ | ----------------------- | -------------------------- | -------------------------- | -------------------------- |
| TMF629 Customer          | `customiseGraphQLQuery` | `customiseMutationPayload` | `customiseMutationPayload` | `customiseMutationPayload` |
| TMF621 Trouble Ticket    | `customiseGraphQLQuery` | `customiseMutationPayload` | `customiseMutationPayload`, `customiseGraphQLQuery` | `customiseMutationPayload` |
| TMF632 Party             | `customiseGraphQLQuery` | `customiseMutationPayload` | `customiseMutationPayload` | `customiseMutationPayload` |
| TMF666 Account           | `customiseGraphQLQuery` | `customiseMutationPayload` | `customiseMutationPayload` | `customiseMutationPayload` |
| TMF622 v5 Product Order  | `customiseGraphQLQuery` | Not invoked                | Not invoked                | `customiseMutationPayload` |
| TMF637 v5 Product Inventory | `customiseGraphQLQuery` | Not available           | Not available              | Not available              |

For TMF622 POST and PATCH, use `preServiceHook`. See [Extensibility for TMF622 v5](https://developer.salesforce.com/docs/industries/communications/guide/TMF622/TMF622_extensibility.md).

### Query Nodes (GET)

| **Instruction**        | **What it does**                                           |
| ---------------------- | ---------------------------------------------------------- |
| `addFields`            | Adds fields, as a list, to the selection at `path`.        |
| `addFilters`           | Adds or replaces the `where` filter.                       |
| `orderBy`              | Adds or replaces the sort order.                           |
| `insertGraphQlSnippet` | Inserts a GraphQL snippet into the query.                  |

For `path`, filter behavior, examples, and troubleshooting, see the GraphQL Query Transformations section of each API's GET page, for example [TMF629](https://developer.salesforce.com/docs/industries/communications/guide/ICustomerManagementGET.md#graphql-query-transformations).

### Mutation Nodes (POST, PATCH, DELETE)

| **Property**           | **Required** | **Description**                                                                                                                                                      |
| ---------------------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `path`                 | Yes          | Alias of the mutation operation to change, such as `customerAccount` for TMF629. Don't start the path with `uiapi`. Each API page lists its aliases and shows the path for inserted operations. |
| `addFields`            | No           | Map of field names to values. Adds the fields to the `Record` selection that the mutation returns. To write a value to the record, use `modifyInput.addInputFields`. |
| `modifyInput`          | No           | Object that changes the input of the mutation. It doesn't change the fields that the mutation returns.                                                               |
| `insertGraphQlSnippet` | No           | Complete GraphQL operation, including its alias, to add as a separate operation in the `uiapi` block, so it's written in the same request.                           |

`modifyInput` supports these properties.

| **Property**         | **Type**            | **Description**                                              |
| -------------------- | ------------------- | ------------------------------------------------------------ |
| `addInputFields`     | Map                 | Adds fields that aren't in the original input.               |
| `inputModifications` | Map                 | Replaces the values of fields that are already in the input. |
| `removeInputFields`  | List of field names | Removes fields from the input.                               |

| **I want to**                                    | **Use**                          |
| ------------------------------------------------ | -------------------------------- |
| Return more fields in the mutation response      | `addFields`                      |
| Set a field value on the record that's written   | `modifyInput.addInputFields`     |
| Change a value that the caller already sent      | `modifyInput.inputModifications` |
| Drop a field from the input before it's written  | `modifyInput.removeInputFields`  |
| Write another record in the same request         | `insertGraphQlSnippet`           |

For worked examples, see the GraphQL Mutation sections of the POST, PATCH, and DELETE pages, for example [TMF629 POST](https://developer.salesforce.com/docs/industries/communications/guide/ICustomerManagementPOST.md#graphql-mutation---create-operations), [PATCH](https://developer.salesforce.com/docs/industries/communications/guide/ICustomerManagementPATCH.md#graphql-mutation---update-operations), and [DELETE](https://developer.salesforce.com/docs/industries/communications/guide/ICustomerManagementDELETE.md#graphql-mutation---delete-operations).


