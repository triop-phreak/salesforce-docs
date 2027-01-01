---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4867266c20ae95e99f1aed5af518c1a69cbcb7f46fabd898578b7c84acda1cb3
title: Access Data and Platform Capabilities
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/multi-framework/multi-framework/guides/data-sdk/data-sdk-usage.md
canonical_url: https://developer.salesforce.com/docs/platform/multiframework/guide/data-sdk-usage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b5b9e95409fabf456e4b919e890efd7a5dc0d402e1f490229e6b52b46aa2374
products:
  - Salesforce Platform
---
# Access Data and Platform Capabilities

While Agentforce Vibes automatically generates code for data access, it's helpful to understand how you can write your own code to access Salesforce data and related platform capabilities from your web app.

Use the Data SDK for data access with these benefits:

- **Abstraction and consistency:** Data SDK abstracts environment-specific APIs, so you call a simple method and the SDK handles the implementation details for the specific host environment, for example, Lightning Experience or an Experience Builder site.
- **Capability detection:** Data SDK includes integrated capability detection to identify the runtime environment, infer its capabilities, and determine the concrete way to implement those capabilities. Given the built-in detection, component authors can code safely across deployment scenarios.
- **Modern developer experience:** Data SDK provides full TypeScript definitions to offer IntelliSense and autocomplete functionality, compile-time type safety, and uses Promises for structured error handling (try/catch blocks) instead of loosely-typed events.

Learn how you can access and update Salesforce data using the Data SDK.

- [Work with the Data SDK](https://developer.salesforce.com/docs/platform/multiframework/guide/data-sdk-intro.md)
- [Access Salesforce APIs](https://developer.salesforce.com/docs/platform/multiframework/guide/data-sdk-connect.md)
- [GraphQL Query Parameters](https://developer.salesforce.com/docs/platform/multiframework/guide/data-sdk-query.md)
- [GraphQL Mutate Parameters](https://developer.salesforce.com/docs/platform/multiframework/guide/data-sdk-mutate.md)
- [GraphQL Queries](https://developer.salesforce.com/docs/platform/multiframework/guide/data-sdk-graphql.md)
- [GraphQL Mutations](https://developer.salesforce.com/docs/platform/multiframework/guide/data-sdk-graphql-mutation.md)
- [Error Handling](https://developer.salesforce.com/docs/platform/multiframework/guide/data-sdk-graphql-error.md)
- [Cache Control](https://developer.salesforce.com/docs/platform/multiframework/guide/data-sdk-cache-control.md)
- [Per-Request Headers](https://developer.salesforce.com/docs/platform/multiframework/guide/data-sdk-request-headers.md)
- [Data SDK Extensions](https://developer.salesforce.com/docs/platform/multiframework/guide/data-sdk-extension.md)

Explore platform capabilities for your web app.

- [Get App Identity](https://developer.salesforce.com/docs/platform/multiframework/guide/data-sdk-identity.md)
- [Manage the Host UI](https://developer.salesforce.com/docs/platform/multiframework/guide/data-sdk-view.md)
- [Localize Your App](https://developer.salesforce.com/docs/platform/multiframework/guide/data-sdk-i18n.md)

Find out more about the agent skills you can use to speed up data access implementation in your web app.

- [Use Skills for Data Access](https://developer.salesforce.com/docs/platform/multiframework/guide/data-sdk-skills.md)
