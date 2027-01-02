---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc403a858227063a65a6ed64ebb9cd15483bb7b002ccc59ce884992926b2bf8b
title: Filter Expressions in Channel Members
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-filter-add.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-filter-add.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5c64a753b46f24a4df68ee4d67683af0c388eea1f4939bdd1b06fe1d346e5f2
products:
  - Salesforce Platform
---

# Filter Expressions in Channel Members

Add a filter expression in a channel member that’s associated with a custom or the standard ChangeEvents channel. We recommend that you use a custom channel so that the filtered stream is isolated from the standard event stream and subscribers expect the stream to be filtered. The channel holds the filtered stream of events that match the filter expression for the specified change event.

Let’s walk through the steps to create a channel, a channel member, and a filter expression. Then we can subscribe to the channel to validate receiving the filtered event stream.

-   **[Add a Filter with Tooling API](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-filter-tooling-api-add-filter.md)**  


    Create a channel and channel member in Tooling API using API version 56.0 or later.

-   **[Add a Filter with Metadata API](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-filter-metadata-api-add-filter.md)**  


    We recommend using Metadata API as part of the application lifecycle management process to develop, test, deploy, and release your apps to production. If you want to create the channel and filter expression, we recommend that you use Tooling API with REST.


