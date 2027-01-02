---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2345729081756d81fa76155753aac5e54567282979196c05d032f1e4caa135fa
title: Service Connector API Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-api-overview.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-api-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fbab5507ee52380aa09a132c1b775ad4b97733538d452525161834da634c81b3
products:
  - Service Cloud
---

# Service Connector API Reference

The Connector API is the interface between your partner telephony or Contact Center as a Service (CCaaS) system and your Salesforce org. This API allows you to pass information to Salesforce and to receive events back from Salesforce.

**note:** - Service Cloud Voice is now Salesforce Voice. You may see references to Service Cloud Voice in Salesforce applications and documentation.
- The Connector API is for partners who are implementing Bring Your Own Channel for CCaaS or Salesforce Voice with Partner Telephony (formerly Service Cloud Voice with Partner Telephony).

The Connector API contains two parts:

- [Base Connector API](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-api-base.md): The Base Connector API allows you to initialize the API and send information to Salesforce when events occur with your Contact Center as a Service (CCaaS) or telephony system.
- [Connector API Methods](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-api-interface.md): The Connector API methods are what you implement in order to be notified when messaging or telephony events occur within the Salesforce org.

When you initialize the Connector API using the [Base Connector API](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-api-base.md), you pass it your implementation of the [Connector API Methods](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-api-interface.md).

**See Also**

- [Salesforce Voice with Partner Telephony Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.voice_pt_developer_guide.meta/voice_pt_developer_guide/voice_pt_dev_guide.htm)
- [Bring Your Own Channel for CCaaS Developer Guide](https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/overview)
