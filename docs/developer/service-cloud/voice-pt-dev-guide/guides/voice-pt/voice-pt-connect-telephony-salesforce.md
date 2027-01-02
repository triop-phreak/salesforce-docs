---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f493c1dcb72ac385c9f4ef98ceb597d213ea46eda82a81648ce260664ae587d
title: Connect Your Telephony System to Salesforce
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-connect-telephony-salesforce.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-connect-telephony-salesforce.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8850928a7de90a6b8a3cb632b430871f2f466e84b54ce08b1d172f0d5dbb32c
products:
  - Service Cloud Voice
---

# Connect Your Telephony System to Salesforce

The demo connector is a quick and effective way to get your telephony system communicating with your Salesforce org. This demo connector uses the Connector API, which is the interface between your telephony system and Salesforce.

**important:** - This guide is for telephony providers who are creating a solution that integrates Salesforce Voice with their telephony system. If that’s not you, see the [Salesforce Voice with Telephony Providers Implementation Guide](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_intro.htm) or [Salesforce Help](https://help.salesforce.com/articleView?id=service.voice_about.htm&type=5). To update your solution to include Messaging capabilities from Bring Your Own Channel for CCaaS along with Voice, see the [Bring Your Own Channel for CCaaS Developer Guide](https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/guide/add-messaging-to-voice.html).
- Use the demo connector as a reference when developing your custom integration code. Salesforce provides support for features in the demo connector, but we can’t debug or troubleshoot custom connector code.

- **[Use the Demo Connector](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-demo-connector.md)**


    The demo connector is a sample application for partner telephony systems that integrate with Salesforce Voice. It demonstrates an optimal Voice implementation based on a group of telephony API mocks. It also includes a voice call simulation tool to test call actions such as making and answering calls and using phone controls.

- **[Use the Connector API](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-connector-api.md)**


    The Connector API is the interface between your partner messaging or telephony system and your Salesforce org. This API allows you to pass information to Salesforce, and to receive events back from Salesforce.

- **[Test Your Implementation with the Voice Call Simulator](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-test-implementation.md)**


    The Voice Call Simulator component helps you get comfortable with Salesforce Voice. As you set up Salesforce Voice, use the simulator to walk through a variety of call scenarios.

**See Also**

- [_Service Cloud Connector API Reference_](https://developer.salesforce.com/docs/service/service-connector-api/overview)

- [_Service Cloud Connector API Reference_: Get Started with the Service Cloud Connector API](https://developer.salesforce.com/docs/service/service-connector-api/guide/service-connector-api-get-started.html)
