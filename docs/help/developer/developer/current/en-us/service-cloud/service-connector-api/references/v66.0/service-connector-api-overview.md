---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5541ba26f04012bafa21f7fd64dff4cde3194fbb2403cc2d2fd944c1432b447d
title: Service Connector API Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-api-overview.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-api-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 863e6cd3257d023569550f0610fc6a9c27d14627a4bd465c6d96d2d016900ec1
products:
  - Service Cloud
---

# Service Connector API Reference

The Connector API is the interface between your partner telephony or Contact Center as a Service (CCaaS) system and your Salesforce org. This API allows you to pass information to Salesforce and to receive events back from Salesforce.

**important:** The Connector API is for partners who are implementing Bring Your Own Channel for CCaaS or Service Cloud Voice with Partner Telephony.

The Connector API contains two parts:

- [Base Connector API](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-api-base.md): The Base Connector API allows you to initialize the API and send information to Salesforce when events occur with your Contact Center as a Service (CCaaS) or telephony system.
- [Connector API Methods](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-api-interface.md): The Connector API methods are what you implement in order to be notified when messaging or telephony events occur within the Salesforce org.

When you initialize the Connector API using the [Base Connector API](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-api-base.md), you pass it your implementation of the [Connector API Methods](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-api-interface.md).

**See Also**

- [Service Cloud Voice for Partner Telephony Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.voice_pt_developer_guide.meta/voice_pt_developer_guide/voice_pt_dev_guide.htm)
- [Bring Your Own Channel for CCaaS Developer Guide](https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/overview)
