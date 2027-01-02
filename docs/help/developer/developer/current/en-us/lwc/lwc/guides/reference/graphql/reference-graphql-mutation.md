---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2b3676233f98dc42a88451a80ae89e9804646f491a67ad56c5caec5f5df8b64
title: executeMutation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/graphql/reference-graphql-mutation.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-graphql-mutation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0cf2e2f4c561127d105f210979abffa759e98dc8eb40abd85048a7eb071b9e2a
products:
  - Salesforce Platform
---
# `executeMutation`

To work with mutation operations for record create, update, or delete, import `executeMutation` from `lightning/graphql`.
Use the `executeMutation` method imperatively. `executeMutation` isn't supported using the `@wire` annotation.

**note:** `lightning/graphql` doesn’t currently support Mobile Offline use cases. For more information, see [GraphQL API Wire Adapter Comparison](https://developer.salesforce.com/docs/platform/lwc/guide/reference-graphql-intro.md).

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { gql, executeMutation } from "lightning/graphql";

export default class MutationGQLComponent extends LightningElement {
  get mutationQuery() {
    return gql`
      mutation operationObjectName {
        // mutation query here
      }
    `;
  }

  async mutateObject() {
    const result = await executeMutation({
      query: mutationQuery,
      variables: {
        // variables here
      },
    });
    // do something with the result
  }
}
```

The mutation query includes an `input` argument.

```javascript
mutation operationObjectName {
  uiapi {
    ObjectNameOperation(input: {
      // For create and update operations only
      ObjectName: {
        // Input fields
      }
      Id: ... // ID for update and delete operations only
    }) {
      // For create and update operations only
      Record {
        }
        // Output fields
      Id: ... // ID for delete operations only
    }
  }
}
```

## GraphQL API Resource

```html
POST /graphql
```

Like the GraphQL wire adapter, `executeMutation` uses the Salesforce [GraphQL API resource](https://developer.salesforce.com/docs/platform/graphql/references/graphql?meta=Graphql).

## Parameters

- `query`—(Required) Parsed GraphQL query. Parse the query using the `gql` JavaScript template literal function. `gql` parses the GraphQL query into a format that `executeMutation` can use. `gql` isn’t reactive.
- `variables`— An object that provides GraphQL Variables for the query.

  **note:** The value passed to `variables` must include an `input` argument with the record `Id` field and fields for the record create or update.

- `operationName`—The name of the mutation operation you want to perform. Use `operationName` to select the operation to run if your GraphQL query defines more than one operation. We recommend labeling your queries with `mutation operationName` instead of using the shorthand syntax `mutation` for improved server-side debugging to identify different GraphQL requests. For example, `mutation CreateCase` or `mutation UpdateContact`.

## Returns

- `data`—[GraphQL API response](https://developer.salesforce.com/docs/platform/graphql/guide/query-record-objects.html)
- `errors`—[GraphQL API errors](https://developer.salesforce.com/docs/platform/graphql/references/graphql?meta=type%3AGraphQLErrorRepresentation)

**note:** To maintain compatibility with the [GraphQL response specification](https://graphql.org/learn/serving-over-http/#response), `executeMutation` also returns `errors` instead of `error`, unlike other imperative functions, like `updateRecord`.

## Usage

Consider these usage guidelines when running mutation operations.

**note:** Child relationships aren't supported and can't be queried as part of a mutation.

### Create a Record

When creating a record:

- Include all required fields
- Include only createable fields
- Assign IDs to fields with type `Reference` using their API name

To ensure that new records are available in query results, use the [`refresh` method](https://developer.salesforce.com/docs/platform/lwc/guide/reference-graphql-refresh.md).

This example creates a contact record using the `FirstName` and `LastName` fields.

```javascript
import { LightningElement } from "lwc";
import { gql, executeMutation } from "lightning/graphql";

export default class CreateRecordQuery extends LightningElement {
  get createMutation() {
    return gql`
      mutation ContactCreateExample {
        uiapi {
          ContactCreate(
            input: { Contact: { FirstName: "Astro", LastName: "Nomical", Title: "CEO" } }
          ) {
            Record {
              Id
              Name {
                value
              }
            }
          }
        }
      }
    `;
  }

  async handleCreateContact() {
    const result = await executeMutation({
      query: this.createQuery,
    });
  }
  catch(error) {
    console.error("Error creating contact", error);
  }
}
```

### Update a Record

When updating a record:

- Include the ID of the record you want to update
- Include only updateable fields
- Assign IDs to fields with type `Reference` using their API name
- The output field is `Record`

To ensure that updated records are available in query results, use the [`refresh` method](https://developer.salesforce.com/docs/platform/lwc/guide/reference-graphql-refresh.md).

This example updates the `Phone` field on a contact record.

```javascript
import { LightningElement } from "lwc";
import { gql, executeMutation } from "lightning/graphql";

export default class UpdateRecordQuery extends LightningElement {
  get updateMutation() {
    return gql`
      mutation UpdateContact($input: ContactUpdateInput!) {
        uiapi {
          ContactUpdate(input: $input) {
            success
          }
        }
      }
    `;
  }
  async handleUpdateContact() {
    const result = await executeMutation({
      query: this.updateQuery,
      variables: {
        input: {
          Id: "003Z6000001W5zXIAS",
          Contact: {
            Phone: "18888888888",
          },
        },
      },
    });
    console.log("result", result);
  }
  catch(error) {
    console.error("Error creating contact", error);
  }
}
```

### Delete a Record

When deleting a record, include only the ID of the record you want to delete.

This example deletes a contact record using the `Id` field.

```javascript
import { LightningElement } from "lwc";
import { gql, executeMutation } from "lightning/graphql";

export default class DeleteRecordQuery extends LightningElement {
  get deleteMutation() {
    return gql`
      mutation ContactDeleteExample {
        uiapi {
          ContactDelete(input: { Id: "003Z6000001W5yaIAC" }) {
            Id
          }
        }
      }
    `;
  }

  async handleDeleteContact() {
    const result = await executeMutation({
      query: this.deleteQuery,
    });
  }
  catch(error) {
    console.error("Error deleting contact", error);
  }
}
```

**tip:** The [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo has a [`graphqlMutations`](https://github.com/trailheadapps/lwc-recipes/blob/master/force-app/main/default/lwc/graphqlMutations) example that saves record updates from inline editing using a `lightning-datatable` component.

**See Also**

- [_GraphQL API Developer Guide_: Mutations Schema](https://developer.salesforce.com/docs/platform/graphql/guide/mutations-schema.html)
- [_GraphQL API Developer Guide_: Mutations Limitations](https://developer.salesforce.com/docs/platform/graphql/guide/mutations-limitations.html)
