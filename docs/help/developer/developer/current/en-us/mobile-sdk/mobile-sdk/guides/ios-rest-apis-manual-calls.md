---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 344f1c62cee1ff37b7d0d95a74afd2790abe0ac7f640ffe9e2fe1f9f9c69c041
title: Creating REST Requests
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ios-rest-apis-manual-calls.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-rest-apis-manual-calls.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78608a74f005cb568b9b2d72eaff145a59d82d3e813697048eb3a1f093ce2105
products:
  - Mobile App
---
# Creating REST Requests

The Mobile SDK REST API supports many types of Salesforce REST requests. For the Lightning Platform API, `RestClient` defines factory methods that return `RestRequest` instances for every supported endpoint. You obtain a customized `RestRequest` object by calling the appropriate REST client factory method with your request parameters. Factory `RestRequest` objects are specialized for the indicated request type and configured with your input values.

Here’s an overview of how you can create REST requests.

- For the Lightning Platform API, `RestClient` factory methods return preformatted `RestRequest` objects based on minimal data input.
- (Objective-C only) `SFRestAPI (Blocks)` category methods let you define a REST request and send it in a single call. Block arguments, instead of a REST delegate object, handle REST responses.
- `SFRestAPI (Files)` category methods create `RestRequest` instances that provide access to Salesforce file-based resources.
- `RestRequest` methods support custom configurations for calling non-Lightning Platform and external APIs.
- `SFRestAPI (QueryBuilder)` category methods save you from having to manually format your own queries or searches. These methods construct SOQL query and SOSL search strings based on your input.



## See Also

- [Using REST Request Methods](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-rest-apis-using-methods.md)
- [Unauthenticated REST Requests](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-unauthenticated-rest-requests.md)
- [SFRestAPI (Blocks) Category](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-rest-apis-sfrestapi-block.md)
- [SFRestAPI (QueryBuilder) Category](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-rest-apis-sfrestapi-querybuilder.md)
- [SFRestAPI (Files) Category](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-rest-apis-sfrestapi-files.md)
