---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a75f2fb81ab549a7c8424108f47c2606f42163fc790b7a4b677f98d33db54bc2
title: REST Request Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ios-rest-apis-sfrestrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-rest-apis-sfrestrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a5c4d046e14fee4a677688e0ec004d3ba6417dd5976b91ea4da6840c2870c37
products:
  - Mobile App
---
# REST Request Class

| Swift         | Objective-C     |
| ------------- | --------------- |
| `RestRequest` | `SFRestRequest` |

The `RestRequest` interface provides an uncomplicated way to make network calls. This class is the container for your request metadata, but you rarely manipulate the request object manually. The request object itself formats its metadata for transmission over HTTP. To send your requests to the Salesforce server, the `RestRequest` object configures the network parameters and the REST API syntax. If the object was created for a Salesforce resource, the class knows how to calculate the endpoint. Otherwise, you configure a custom path.

`RestRequest`—not `RestClient`— provides methods for configuring a REST request that isn’t explicitly supported by Mobile SDK. For example, to use the Connect REST API or an external service, you manually create and configure a `RestRequest` object.


