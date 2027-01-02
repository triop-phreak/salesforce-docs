---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3581c8c11e0e3f312ed66c383177c0ba0947738d56e2b59302e0dd8df61edc8
title: Connect in Apex Features
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/connectapi/features/connectapi-features.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-features.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 943f46b33b4fc39b7c60ddeb8a40498bb1a383bc41a3573b7940fcac4cb5a45e
products:
  - Salesforce Platform
---

# Connect in Apex Features

This topic describes which classes and methods to use to work with common Connect in Apex features.

You can also go directly to the [ConnectApi Namespace](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_connect_api.htm) reference content.

- **[Working with Action Links](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-features-action-links.md)**


    An action link is a button on a feed element. Clicking an action link can take a user to a Web page, initiate a file download, or invoke an API call to Salesforce or to an external server. An action link includes a URL and an HTTP method, and can include a request body and header information, such as an OAuth token for authentication. Use action links to integrate Salesforce and third-party services into the feed so that users can drive productivity and accelerate innovation.

- **[Working with Feeds and Feed Elements](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-features-feeds-feed-elements.md)**


    The Chatter feed is a container of feed elements. The abstract class `ConnectApi.FeedElement` is a parent class to the `ConnectApi.FeedItem` class, representing feed posts, and the `ConnectApi.GenericFeedElement` class, representing bundles and recommendations in the feed.

- **[Accessing ConnectApi Data in Experience Cloud Sites](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-connectapi-communities.md)**


    Many `ConnectApi` methods work within the context of a single Experience Cloud site.

- **[Methods Available to Experience Cloud Guest Users](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-connectapi-public-communities.md)**


    If your Experience Cloud site allows access without logging in, guest users have access to many Apex methods. These methods return information the guest user has access to.

- **[Supported Validations for DBT Segments](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-features-cdp-dbt-validations.md)**


    When creating or updating a segment, the ConnectApi.CdpSegmentInput class is subject to some SQL validations.
