---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5bb4e0cb005a9056e663ed6644c9592d82104885d2a4a9f2d75e3a52a2bd0bd2
title: Mobile SDK REST Client Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ios-rest-apis-sfrestapiinterface.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-rest-apis-sfrestapiinterface.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4cc499d1bfb944acbc07bd85d29b00271b4946220e06d012eb95c6ebb0e05e1f
products:
  - Mobile App
---
# Mobile SDK REST Client Interface

| Swift      | Objective-C |
| ---------- | ----------- |
| RestClient | SFRestAPI   |

This class defines the native interface for creating, formatting, and sending REST requests to the Salesforce service. When the service responds, this class relays the asynchronous response to either your implementation of the `RestClientDelegate` protocol or a callback block or closure that you define.

`RestClient` serves as a factory for `RestRequest` instances. It defines a request factory method for each supported Lightning Platform endpoint. Each factory method returns a `RestRequest` instance that is customized with your request parameter values.

`SFRestAPI` defines REST request factory methods in Objective-C without Swift renaming. To call these methods on the Swift `RestClient` object, use the autocomplete suggestions offered by the Xcode compiler. For example, type `RestClient.shared.request` in a Mobile SDK app, then choose from the list.

**note:** Because the Swift compiler determines method and parameter names heuristically, signatures can differ from their Objective-C equivalents.

## See Also

- For a list of supported Salesforce Platform APIs, see [Supported REST Services](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-rest-apis-supported.md)

- [Creating REST Requests](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-rest-apis-manual-calls.md)
