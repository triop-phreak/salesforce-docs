---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8a65fcd28678055d6b4b8d54526eb0069777e3ef38c0941881e2512e80c6b51
title: Set Up Eventing in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configure_event_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configure_event_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc5afeb25869a2cbb12d1e56281f465b5af262b99c5d24e2742bdadd943314ab
description: Use eventing in B2C Commerce to receive notifications when certain data or processing events occur in your B2C Commerce environment. You create endpoints (connectors) on the Endpoints tab and map events to endpoints on the Event Mapping tab; B2C Commerce routes events directly to your configured connectors.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set Up Eventing in B2C Commerce

Use eventing in B2C Commerce to receive notifications when certain data or processing events occur in your B2C Commerce environment. You create endpoints (connectors) on the Endpoints tab and map events to endpoints on the Event Mapping tab; B2C Commerce routes events directly to your configured connectors.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

Eventing provides notifications when specific changes occur in B2C Commerce. Use these notifications to trigger business processes in external systems. For what eventing does, the event types, and how connectors deliver events, see [Eventing in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_eventing_in_b2c_commerce.htm&release=264.0.0&type=5 "Eventing sends notifications from B2C Commerce to the destinations that you configure when platform or custom events occur. Learn what eventing does, which event types it supports, and how connectors deliver events.").

1. Open the App Launcher, and then select **Administration** | **Operations** | **Event Routing**.
    
    Add the required information for a connector (webhook) where you want B2C Commerce to deliver event notifications. Configure multiple connectors so that different events are sent to different systems:
    
    1. **URL**—Enter the full endpoint URL. B2C Commerce requires access to the endpoint; configure firewall rules to allow B2C Commerce to call your URL.
    2. **Authentication**—If your endpoint requires authentication, use Basic Authentication (User and Password). For API keys, use HTTP Headers. Store credentials securely. Don't share them.
    3. **HTTP Headers**—If your endpoint expects specific HTTP headers (for example, a custom API key header), click **Add Header** in the connector settings. B2C Commerce can automatically add standard headers (for example, `Content-Type: application/json`).
        
        ![Connector Event URL](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_connector_event_URL_configuration.png)
2. Review the available event types by name in the **Event** dropdown menu in **Add Event Mapping**.
    
    For details on each event type—including HTTP headers, payload fields, and example payloads—see [B2C Commerce Event Types Reference](https://help.salesforce.com/s/articleView?id=cc.b2c_event_types_reference.htm&release=264.0.0&type=5 "Find the event you want to subscribe to. Each row links to the page that documents the headers, payload, and example for that event.").
    
    ![Event Types and Descriptions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_connector_event_types_descriptions.png)
3. On the Event Mapping tab, click **Add Mapping**, and then select an event, an endpoint, and a scope (**Organization** or **Sites**).
    
    Events are sent only when a mapping exists. To stop sending events, delete the mapping. Specify the connector (webhook) for the event type. You can choose only an existing webhook, so complete step 1 first.
    
    Save your changes.

Use the B2C Commerce Log Center to monitor and diagnose delivery or endpoint issues. See [Log Center](https://help.salesforce.com/s/articleView?id=cc.b2c_log_center.htm&language=en_US).

#### See Also

- [Eventing in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_eventing_in_b2c_commerce.htm&release=264.0.0&type=5 "Eventing sends notifications from B2C Commerce to the destinations that you configure when platform or custom events occur. Learn what eventing does, which event types it supports, and how connectors deliver events.")
- [B2C Commerce Event Types Reference](https://help.salesforce.com/s/articleView?id=cc.b2c_event_types_reference.htm&release=264.0.0&type=5 "Find the event you want to subscribe to. Each row links to the page that documents the headers, payload, and example for that event.")
- [Declare and Send a Custom Event in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_event_custom.htm&release=264.0.0&type=5 "Declare your own B2C Commerce event types in a cartridge and send them from script. Custom events appear in Business Manager with platform events, and you route them to the same connectors.")