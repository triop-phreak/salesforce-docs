---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 222576e363bb88e62f71d07c03a5c8deb1e9262b01a8f7d64da0278f2e74ddca
title: Use a Namespace and Alias in Managed Packages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/graphql-api/graphql/guides/wire/graphql-wire-lwc-namespace.md
canonical_url: https://developer.salesforce.com/docs/platform/graphql/guide/graphql-wire-lwc-namespace.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93d4c89271d8259ab7a18aa76e5af26e75651b78173e2d588a4e9dd388586c69
products:
  - Salesforce Platform
---
# Use a Namespace and Alias in Managed Packages

Before you package your components and distribute them on AppExchange, register a namespace in your org. A namespace prefix prevents naming conflicts in the installer's organization. See [Developing Second-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_dev_2gp_developing_2gp_packages.htm).

Just like component names include a namespace prefix in managed packages, GraphQL API queries in your components must include a namespace prefix on custom objects and fields. For example, a custom object, `MyCustomObject__c`, in an org with the namespace, `example_ns`, would become `example_ns__MyCustomObject__c`.

**note:** If your org uses a namespace, namespacing is resolved _automatically_ for custom objects and fields in your query when deploying your Lightning Web component. Namespace resolution isn't affected if you add it yourself.

Let's look at an example with a GraphQL query that works correctly as-is in a non-namespaced developer org. The example is followed by a package-ready query that includes an org's namespace and preserves referential integrity.

The GraphQL query uses a custom object, `Custom_Object__c`, and a custom field, `Custom_Object_Field__c`, in the example developer org with the `my_namespace` namespace.

**important:** If you’re referencing objects and fields from another namespace, you must include the namespace as part of the object or field name.

```
@wire(graphql, {
  query: gql`
    query {
      uiapi {
        query {
          Custom_Object__c {
            edges {
              node {
                Custom_Object_Field__c {
                  value
                }
              }
            }
          }
        }
      }
    }`
})
```

During development, you push the component to a scratch org for testing. The original component source is unchanged. The updated query is sent to the client, which is also what a subscriber's org executes when it runs.

```
@wire(graphql, {
  query: gql`
    query {
      uiapi {
        query {
          my_namespace__Custom_Object__c {
            edges {
              node {
                my_namespace__Custom_Object_Field__c {
                  value
                }
              }
            }
          }
        }
      }
    }`
})
```

**note:** References to objects and fields outside of the `gql` template literal aren’t updated.

Since the query is updated, the component is likely to fail at runtime. To resolve this issue, apply [GraphQL alias syntax](https://graphql.org/learn/queries/#aliases) on your custom objects and fields. See [Use Aliases with Custom Objects and Fields](https://developer.salesforce.com/docs/platform/graphql/guide/graphql-wire-lwc-best.md#use-aliases-with-custom-objects-and-fields).

Let's add aliasing to the base query, and update how you retrieve data from the response.

```
@wire(graphql, {
  query: gql`
    query {
      uiapi {
        query {
          Custom_Object: Custom_Object__c {
            edges {
              node {
                Custom_Object_Field: Custom_Object_Field__c {
                  value
                }
              }
            }
          }
        }
      }
    }`
})
graphqlQueryResult({ data, errors }) {
  if (data) {
    // Use the Custom_Object alias when you retrieve the query results
    this.results = data.uiapi.query.Custom_Object.edges.map((edge) => edge.node);
  }
  this.errors = errors;
}
```

When you push the component to a scratch org with aliasing, the resulting query looks like this.

```
@wire(graphql, {
  query: gql`
    query {
      uiapi {
        query {
          Custom_Object: my_namespace__Custom_Object__c {
            edges {
              node {
                Custom_Object_Field: my_namespace__Custom_Object_Field__c {
                  value
                }
              }
            }
          }
        }
      }
    }`
})
```

Using GraphQL alias maintains referential integrity and preserves the names that are used for custom objects and fields in the GraphQL result.

## Referential Integrity

Referential integrity is built in to the Salesforce platform development experience. Referential integrity includes:

- Spidering: automatically including dependencies in packages and changesets
- Delete blocked: preventing or issuing a warning on the deletion of dependencies
- Rename cascades: updating source code on the renaming of dependencies

These capabilities simplify working across technologies and concepts on the Salesforce platform. For example, when you apply custom objects and fields to your query and package the Lightning Web component, it automatically includes the custom objects and fields. When the developer tries to delete the custom object, the operation is blocked because it can break the Lightning web component.

**note:** When the custom object gets renamed, the reference to that object in the query is updated. To preserve referential integrity, we strongly recommend using GraphQL aliases for your custom objects and fields. Using GraphQL aliases also prevent your component from breaking if a subscriber org renames your custom objects or fields.

## See Also

[Use Aliases with Custom Objects and Fields](https://developer.salesforce.com/docs/platform/graphql/guide/graphql-wire-lwc-best.md#use-aliases-with-custom-objects-and-fields)

[Second-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_dev2gp.htm)

[Salesforce DX Project Configuration](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_ws_config.htm)
