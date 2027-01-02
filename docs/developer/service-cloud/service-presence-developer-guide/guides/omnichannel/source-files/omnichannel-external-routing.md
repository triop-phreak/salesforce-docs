---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5e75a33bc588e9bff00ed79378eef266917e9b19d49b88d237c7cf11d631bd6
title: External Routing for Omni-Channel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-presence-developer-guide/guides/omnichannel/source-files/omnichannel-external-routing.md
canonical_url: https://developer.salesforce.com/docs/service/service-presence-developer-guide/guide/omnichannel-external-routing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f4b02e31f3cb0c4cef9c55f67f11258abdb4d26bb31c1ffb7bf4d81878980a1
products:
  - Service Cloud
---

# External Routing for Omni-Channel

Multiple routing options, one console.

All Omni-Channel work types support external routing. For a complete list of supported objects, see [Supported Objects for Omni-Channel](https://help.salesforce.com/s/articleView?id=service.service_presence_supported_objects.htm). Before setting up external routing, make sure that you have a working implementation of Omni-Channel. You’ll use version 41.0 or later of Salesforce standard APIs and streaming APIs to connect Salesforce with an external routing implementation in your routing configuration. Then you can create queues that use either Omni-Channel routing or your external routing implementation.

**note:** With external routing, Skills-Based routing or direct-to-rep routing is not supported.

Are you ready to set up and use external routing? Let’s get started.

-   **[External Routing Technical Architecture and Process](https://developer.salesforce.com/docs/service/service-presence-developer-guide/guide/omnichannel-external-routing-flow.md)**  


    See an overview of how external routing works to connect Salesforce with your external routing implementation.

-   **[Expected Behavior for External Routing for Omni-Channel](https://developer.salesforce.com/docs/service/service-presence-developer-guide/guide/omnichannel-external-routing-expected-behavior.md)**  


    Verify that the behavior you observe while testing and using your implementation of external routing matches the following expected behavior scenarios.

-   **[Troubleshooting External Routing for Omni-Channel](https://developer.salesforce.com/docs/service/service-presence-developer-guide/guide/omnichannel-external-routing-troubleshooting.md)**  


    If you encounter issues with your implementation of External Routing for Omni-Channel, try the following troubleshooting steps.


