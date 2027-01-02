---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 631f50a442ed925e359e63bd837e2bbedfca4f1eae64185ffeb04e84fd5eeb7a
title: Which API Should I Use?
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/guide/mc-connect-apis/mc-connect-apis-info.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-connect-apis-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b80a74d8cbe38e8db623b52f72912c68fb3623441bf779db9cd7a88165888d48
products:
  - Marketing Cloud Next
---
# Which API Should I Use?

As a Marketing Cloud Next developer, you’re most likely to interact with REST, Bulk, and Data 360 Connect APIs. However, multiple APIs are available for handling different needs and use cases.

## REST API

Use REST API to query, create, and modify data in your Salesforce org using JSON requests. You can also use this API to send transactional messages and manage Salesforce users. An advantage of using REST API is that most modern applications and programming languages include features that make it easier to implement REST calls. REST API also supports composite requests, which you can use to send up to 25 requests in a single call. Most REST API requests are handled synchronously, but a few are asynchronous.

## Bulk API 2.0

Bulk API 2.0 is an asynchronous, REST-based API for the Salesforce platform. You can use it to create, manage, and query large volumes of data in your Salesforce org. Any request that includes 2,000 records or more is a good candidate for Bulk API 2.0. Because it’s asynchronous, requests to Bulk API 2.0 require you to issue separate requests to create a job, upload content, check the status of the job, and close the job when it’s complete.

## SOAP API

SOAP API performs many of the same functions as REST API. An advantage of using SOAP API is that it supports Web Services Security (WS-Security) headers, which can provide end-to-end security for API requests. SOAP requests are typically larger and more complex than their REST equivalents. As a result, they require more bandwidth, memory, and processing power. Like REST API, most SOAP API requests are synchronous, but a few are asynchronous.

## Metadata API

Use Metadata API to read and manage flows. For example, Metadata API is helpful when you want to move flows from a development environment to your production environment.

## Connect API

Use the REST-based Connect API to upload and publish content such as images and emails to your marketing content workspace.

## Data 360 Connect API

Use the streaming operations in Data 360 Connect API to create, update, or delete individual records synchronously. For example, you can use the streaming operations to add transaction data to Data 360 from an external commerce platform as new records are generated.

Data 360 Connect API also includes bulk operations, which you can use to bring large quantities of data into Data 360 asynchronously. For example, use bulk requests to synchronize Data 360 with an external database.

## Direct Send APIs

Use Direct Send APIs to send high-volume transactional messages, such as one-time passwords and order confirmations, directly from your application. Direct Send APIs support email, SMS, WhatsApp, RCS, and push notifications. You create a reusable send definition once, and then send to one recipient or to many recipients in a single call through the Salesforce API gateway.

Compared to invoking an on-demand flow through REST API, Direct Send APIs don't require a flow, and you pass personalization values directly in the request. Direct Send APIs don't consume your org's core API request limits. To build the send logic declaratively in Flow Builder, use an on-demand flow. See [Send Email Transactional Messages Through On-Demand Flow](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/mc-manage-transactional-messages/mc-manage-transactional-messages-on-demand-flow.md) and [Send RCS Transactional Messages Through On-Demand Flow](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/mc-manage-transactional-messages/mc-manage-rcs-transactional-messages-on-demand-flow.md).

See [Send Transactional Messages Through Direct Send API](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/mc-manage-transactional-messages/mc-manage-transactions-messages-direct-send.md).

## See Also

- [REST API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/intro_what_is_rest_api.htm)
- [SOAP API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_quickstart_intro.htm)
- [Bulk API 2.0 and Bulk API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_asynch.meta/api_asynch/asynch_api_intro.htm)
- [Connect API](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_what_is_chatter_connect.htm)
- [Get Started with Data 360 Development](https://developer.salesforce.com/docs/data/data-cloud-dev/guide/dc-get-started.html)
- [Metadata API](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)
