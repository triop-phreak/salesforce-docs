---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad58062747e0312b63dba22c91b567f8b6b5529c81667133842011ea5bb644bd
title: GraphQL API Release Notes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/graphql-api/graphql/guides/graphql-release-notes.md
canonical_url: https://developer.salesforce.com/docs/platform/graphql/guide/graphql-release-notes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 233ca56e3fcec6e5e9fc51ee74c6009cb2c6c2dcd5bcfe1d52fdcc213dc997f5
products:
  - Salesforce Platform
---
# GraphQL API Release Notes

To discover what’s new and changed in GraphQL API, see the Salesforce Release Notes.

[_Salesforce Release Notes_](https://help.salesforce.com/s/articleView?id=release-notes.salesforce_release_notes.htm)

## GraphQL API Reference Change Log

GraphQL uses a versioned base URI in this format: `{MyDomainName}.my.salesforce.com/services/data/v{ApiVersion}/graphql`. Update your base URI when changing API versions.

Here’s a list of changes to the GraphQL API reference content.

### v69.0

Support for GET `/graphql` for read-only GraphQL queries.

### v68.0

No API changes

### v67.0

No API changes

### v66.0

No API changes

### v65.0

- `GraphQLInputRepresentation` has a new `extensions` property for passing extensions with your request.
- `GraphQLOutputRepresentation` has a new `extensions` property that returns any extensions included in the query result.

### v64.0

No API changes

### v63.0

No API changes

### v62.0

No API changes

### v61.0

No API changes

### v60.0

No API changes

### v59.0

No API changes

### v58.0

- `GraphQLErrorRepresentation` has a new `extensions` property that provides additional error details, including an `ErrorType` property that identifies the type of error returned.

### v57.0

No API changes. Request and response body examples are now included in the reference documentation.

### v56.0

Initial release of the GraphQL API reference. Supports a single POST `/graphql` endpoint for executing GraphQL queries.

The `GraphQLInputRepresentation` request body has these properties.

- `query`—the GraphQL query string
- `operationName`—the operation to execute
- `variables`—a map of variables for the query

The `GraphQLRepresentation` response body has these properties.

- `data`—the query result data
- `errors`—an array of `GraphQLErrorRepresentation` objects, each with:
  - `message`—description of the error
  - `locations`—line and column in the query where the error occurred
  - `path`—path to the field that caused the error
