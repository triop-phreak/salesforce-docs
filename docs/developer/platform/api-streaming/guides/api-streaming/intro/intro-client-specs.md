---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1214df3681bcb0ccfb8a84576eeb74ba9ab274ab8aa1fe4e8a8fdf4a97811f0c
title: Clients and Cookies for Streaming API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/intro/intro-client-specs.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/intro-client-specs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f93cc5f06c1ac883ebffe08ac397437b6ab51bbba6f8c868a0f4d9aff29b6a58
products:
  - Salesforce Platform
---

# Clients and Cookies for Streaming API

The client you create to work with the Streaming API must obey the standard cookie protocol with the server. The client must accept and send the appropriate cookies for the domain and URI path, for example `https://MyDomainName.my.salesforce.com/cometd`.

**note:** To ensure continuity during instance refreshes and org migrations, we recommend using your My Domain login URL with Streaming API.

Streaming API requirements on clients:

-   If the content of the post is JSON, the `"Content-Type: application/json"` header is required on all calls to the cometd servlet. 
-   A header containing the Salesforce session ID or OAuth token is required. For example, `Authorization: Bearer sessionId`.
-   The client must accept and send back all appropriate cookies for the domain and URI path. Clients must obey the standard cookie protocol with the server.
-   The subscribe response and other responses can contain the following fields. These fields aren't contained in the CometD specification.

    -   `EventType` contains either `created` or `updated`.
    -   `CreatedDate` contains the event's creation date.

