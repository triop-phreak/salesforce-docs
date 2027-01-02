---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57f1ff9add46440e5fbbd62f7a07f6679b13140e0642b8d0321cf0b538d41e9c
title: External Services
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/forcecom/externalservices/apex-external-services.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-external-services.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50394abbf4b01078e1dce224462292d75a96e457ccaa0b17e3f2ae687d6d8672
products:
  - Salesforce Platform
---

# External Services

External Services connect your Salesforce org to a service outside of Salesforce, such as an employee banking service. After you register the external service, you can call it natively in your Apex code. Objects and operations defined in the external service's registered API specification become Apex classes and methods in the `ExternalService` namespace. The registered service's schema types map to Apex types, and are strongly typed, making the Apex compiler do the heavy lifting for you. For example, you can make a type safe callout to an external service from Apex without needing to use the `Http` class or perform transforms on JSON strings.

**See Also**

- [_Salesforce Help_: Invoke External Service Callouts Using Apex](https://help.salesforce.com/s/articleView?id=platform.external_services_apex_invoking.htm&type=5)
