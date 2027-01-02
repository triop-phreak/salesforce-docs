---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82e34b95b93607e81beb01592fae58dc10e3ede51ac0cfa718fd30cc84fba89a
title: Filter Expressions in Channel Members
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-filter-add.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-filter-add.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2799846a508cf718fd032ceb2294e186fa1d3a5e9a4b73b7458e8af764f97f8a
products:
  - Salesforce Platform
---

# Filter Expressions in Channel Members

Add a filter expression in a channel member that’s associated with a custom channel. The channel member associates a custom platform event with the channel and specifies the filter expression. The channel holds the filtered stream of event messages that match the filter expression for the specified custom platform event.

Let’s walk through the steps to create a channel, a channel member, and a filter expression. Then we can subscribe to the channel to validate receiving the filtered event stream.

-   **[Prerequisite: Define a Platform Event](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-filter-pe.md)**  


    The examples in this section depend on a predefined custom platform event called Order_Event__e. To define this event in Salesforce, complete these steps.

-   **[Add a Filter with Tooling API](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-filter-tooling-api-add-filter.md)**  


    Before you can add a filter, create a channel. Use PlatformEventChannel in Tooling API, and specify API version 56.0 or later.

-   **[Add a Filter with Metadata API](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-filter-metadata-api-add-filter.md)**  


    We recommend using Metadata API as part of the application lifecycle management process to develop, test, deploy, and release your apps to production. If you want to create the channel and filter expression, we recommend that you use Tooling API with REST.


