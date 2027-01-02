---
product: Mule Gateway
---

# Anypoint Mule Gateway

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Mule runtime engine includes an embedded Mule Gateway. Mule Gateway enables you to add a dedicated
orchestration layer on top of your backend APIs and services to help you separate orchestration from
implementation. You can leverage the governance capabilities of API Manager to apply, among other
capabilities, throttling, security, caching, and logging to your APIs.

For example, using Mule Gateway you can:

- Apply a basic authentication policy on top of a Mule application.

- Enrich an incoming or outgoing message.

- Add any other complex capability to an API without having to write any code.

If you want to apply policies and generate analytics info, you must use either:

- An API defined in a Mule application.

- A Mule application that proxies your existing backend implementation.

For more information, see [Mule Gateway Overview](mule-gateway-capabilities-mule4).
