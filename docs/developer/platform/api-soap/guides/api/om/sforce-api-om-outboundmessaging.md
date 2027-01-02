---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 44b4a2435893918e1f680c9fa1e63622067f1e1c499464e48ac06d36fe663bad
title: Outbound Messaging
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/om/sforce-api-om-outboundmessaging.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-om-outboundmessaging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f9b05f80a91f616da3d476723503018301bde23ad1a5e187efd2d4f03ef7db5
products:
  - Salesforce Platform
---

# Outbound Messaging

Outbound messaging allows you to specify that changes to fields within Salesforce can cause messages with field values to be sent to designated external servers.

Outbound messaging is part of the workflow rule functionality in Salesforce. Workflow rules watch for specific kinds of field changes and trigger automatic Salesforce actions, such as sending email alerts, creating task records, or sending an outbound message.

- **[Understanding Outbound Messaging](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-om-outboundmessaging-understanding.md)**

- **[Understanding Notifications](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-om-outboundmessaging-notifications.md)**


    A single SOAP message can include up to 100 notifications. Each notification contains the object ID and a reference to the associated sObject data. If the information in the object changes after the notification is queued but before it’s sent, only the latest data is delivered and not the intermediate changes.

- **[Setting Up Outbound Messaging](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-om-outboundmessaging-setting-up.md)**

- **[Considerations for Security](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-om-outboundmessaging-security.md)**

- **[Understanding the Outbound Messaging WSDL](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-om-outboundmessaging-wsdl.md)**

- **[Building a Listener](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-om-outboundmessaging-listener.md)**
