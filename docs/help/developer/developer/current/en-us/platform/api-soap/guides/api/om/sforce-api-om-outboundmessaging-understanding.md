---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c357d7c9bee89e701b5ff1786266c19b71a7f2962b3f1d2651314de30aca502
title: Understanding Outbound Messaging
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/om/sforce-api-om-outboundmessaging-understanding.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-om-outboundmessaging-understanding.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 170e6877ca848a9e87a4c691a9ee75670c75764a7af144ad14ecb53bc4ec7453
products:
  - Salesforce Platform
---

# Understanding Outbound Messaging

Outbound messaging uses the [`notifications()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-om-outboundmessaging-wsdl.md) call to send SOAP messages over HTTP(S) to a designated endpoint when triggered by a workflow rule.

![outbound messaging workflow diagram](https://developer.salesforce.com/media/api/outbound_overview.gif)

After you set up outbound messaging, when a triggering event occurs, a message is sent to the specified endpoint URL. The message contains the fields specified when you created the outbound message. After the endpoint URL receives the message, it can take the information from the message and process it. To do that, you must examine the outbound messaging WSDL.
