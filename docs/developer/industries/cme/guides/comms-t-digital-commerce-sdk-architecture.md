---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 712c7ac29ffc03a6f5518f23d0138545288e2afc240541c499c50b4270a0298c
title: Digital Commerce SDK Architecture
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-digital-commerce-sdk-architecture.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-digital-commerce-sdk-architecture.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5336c07c11b4d57e618d8069c49e7d33a17e6d9a969cb2f946705cfa73e0e0e7
products:
  - Industry Solutions
---
# Digital Commerce SDK Architecture

The Digital Commerce Software Development Toolkit (SDK) is a JavaScript library that abstracts and simplifies the use of [Digital Commerce API](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-digital-commercecacheableapis.md) calls. The SDK improves usability and reduces the effort to develop compelling user interfaces by hiding complex API semantics inside the SDK interface.

The SDK can be used in either of two ways: as a client-side SDK, or as a proxy SDK, redirecting all calls to the SDK running on a Node.js server. Refer to the following architecture diagrams.

![Digital Commerce SDK UI Architecture](https://developer.salesforce.com/docs/media/cme_107_1_proxy_sdk.png)

![Digital Commerce SDK Architecture](https://developer.salesforce.com/docs/media/cme_109_proxy_sdk.png)

See [ServerSDK Overview](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-serversdk-overview.md) for more information.

In some cases, the SDK invokes more than one API call (as required by some APIs) to complete a request. In the previous architecture diagram, various UI components are shown calling the SDK, which in turn, calls the appropriate Digital Commerce API and returns a result.

## Digital Commerce UI Interaction

The SDK ensures that errors are detected before API calls are made so that data structure rules are honored and data is not written incorrectly to Industries Cart or to the product database.

The SDK consolidates common application and business front-end logic that is shared by different user interfaces such as Vlocity Digital Commerce Lightning Web Components and Web Components, and Custom Digital Commerce UI. Components (which can be based on any framework), CMT Mobile App Shopping UI, OmniScripts that use Digital Commerce APIs, and so on.

**tip:** Salesforce recommends that you do not call the API directly and instead use the SDK. [Vlocity Digital Commerce APIDigital Commerce (Cacheable) APIs](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-digital-commercecacheableapis.md) documentation is available for your reference so that you can understand the data that is included in various calls.

The SDK supports Node.js module delivery. Each module has its own context, cannot interfere with other modules, or interfere with global scope.

See: [Vlocity Digital Commerce SDK developer reference](https://sfdo-docs.s3.us-west-2.amazonaws.com/VlocityDevDoc/sdk/index.html).

## SDK Proxy Support

The Digital Commerce Server SDKs support a proxy configuration by using an optional proxyUrl parameter when creating the SDK instance. For example:

```nolang
const digitalCommerceConfig1 = window.VlocitySDK.digitalcommerce.createConfigForLoginUser(
  "https://{instance}.my.salesforce.com",  "00D3i000000Eeay!AQoAQH8O7aSMu.
  Foz1fYdtz9kGiodgGRdOuox1wFlRG9a_JgnLi1n.
  jcjvTDc0XVyvGyENudSuhucZEUj_fhUxh2DHRDxHcK",
  "https://node-salesforce-proxy.herokuapp.com/proxy/" // use your proxy URL);
```
