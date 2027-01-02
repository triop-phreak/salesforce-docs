---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a629393e1778ac4f4ccf8fcfb706748cc03c45f5e39af3b46c313671e58a8ed7
title: Supported Salesforce APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/get-started/get-started-supported-APIs.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/get-started-supported-APIs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c98a98aaa5d0e32c8e296da39fa59b71c7bb796f278de9a7072bdd46feeaf391
products:
  - Salesforce Platform
---
# Supported Salesforce APIs

Lightning web components are supported for use with many Salesforce APIs. You can access these APIs by importing the specified `lightning` namespaced modules. Not all features or endpoints on a listed Salesforce API are supported.

- CRM Analytics API

  - : Work with CRM Analytics datasets and dashboards. Analytics lenses are currently not supported. See the [lightning/analyticsWaveApi wire adapters and functions](https://developer.salesforce.com/docs/platform/lwc/reference/analytics/reference-lightning-analytics-wave-api.md).

- Einstein Discovery API

  - : Retrieve Einstein Discovery stories. Einstein predictions and models are currently not supported. See the [lightning/analyticsSmartDataDiscoveryApi wire adapters and functions](https://developer.salesforce.com/docs/platform/lwc/reference/reference-lightning-analytics-smart-data-discovery-api.md).

- Einstein Generative AI Models API

  - : Use Apex classes and REST endpoints that connect your application to LLMs from Salesforce partners, including Azure OpenAI and OpenAI. See the [Models API documentation](https://developer.salesforce.com/docs/einstein/genai/overview).

- EMP API

  - : Subscribe to a streaming channel and listen to event messages. See the [lightning/empApi module](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-emp-api).

- Lightning Console API

  - : Work with workspace tabs and utility bars on a Lightning app. See the [Lightning Console API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/sforce_api_console_js_getting_started.htm). The navigation item API isn't supported yet.

- Metadata API

  - : Deploy or retrieve a Lightning web component bundle from an org. See the [LightningComponentBundle](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_lightningcomponentbundle.htm) metadata type.

- Mobile SDK

  - : Run LWC in hybrid apps. See the [Mobile SDK Development Guide](https://developer.salesforce.com/docs/atlas.en-us.mobile_sdk.meta/mobile_sdk/).

- Service Cloud Voice Toolkit API

  - : Access Service Cloud Voice features. See the [Service Cloud Voice Implementation Guide](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_lc_toolkit_lwc.htm).

- Service Knowledge API

  - : Work with Knowledge articles. See the [`lightning/serviceKnowledgeApi` Module](https://developer.salesforce.com/docs/platform/lwc/reference/service-knowledge/reference-lightning-service-knowledge-api.md).

- Tooling API

  - : Work with a Lightning web component bundle using Tooling API. See the [LightningComponentBundle](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_lightningcomponentbundle.htm) and [LightningComponentResource](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_lightningcomponentresource.htm) objects.

- UI API

  - : Work with records, list views, and more. See the [Lightning Data Service wire adapters and functions](https://developer.salesforce.com/docs/platform/lwc/data/data-ui-api.md).

Lightning web components aren’t supported for use with these tools. To use a Lightning web component with these tools, wrap the component in an Aura component.

- Lightning Console Navigation Item API
- Conversation Toolkit API
- Omni Toolkit API

**See Also**

- [Supported Salesforce Targets and Tools](https://developer.salesforce.com/docs/platform/lwc/guide/get-started-supported-experiences.md)
- [Reference](https://developer.salesforce.com/docs/platform/lwc/reference/reference.md)
