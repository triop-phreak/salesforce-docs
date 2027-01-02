---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5865abb962bfcde6b46b75582bd38769c811608c5daa41246b1b485460321019
title: Service Connector API Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-api-overview.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-api-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d5f1309a8fabab2e21389b551e6fb5fbe640101a414cb0f0b9226b2cf4358d7
products:
  - Service Cloud
---

# Service Connector API Reference

The Connector API is the interface between your partner telephony or Contact Center as a Service (CCaaS) system and your Salesforce org. This API allows you to pass information to Salesforce and to receive events back from Salesforce.

**important:** The Connector API is for partners who are implementing Bring Your Own Channel for CCaaS or Service Cloud Voice with Partner Telephony.

The Connector API contains two parts:

- [Base Connector API](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-api-base.md): The Base Connector API allows you to initialize the API and send information to Salesforce when events occur with your Contact Center as a Service (CCaaS) or telephony system.
- [Connector API Methods](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-api-interface.md): The Connector API methods are what you implement in order to be notified when messaging or telephony events occur within the Salesforce org.

When you initialize the Connector API using the [Base Connector API](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-api-base.md), you pass it your implementation of the [Connector API Methods](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-api-interface.md).

**See Also**

- [Service Cloud Voice for Partner Telephony Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.voice_pt_developer_guide.meta/voice_pt_developer_guide/voice_pt_dev_guide.htm)
- [Bring Your Own Channel for CCaaS Developer Guide](https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/overview)
