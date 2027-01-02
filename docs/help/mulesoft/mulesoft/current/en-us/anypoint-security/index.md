---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: afb31869f9b08f9d307dfd64dc304064c97be22af5e509152c4926aed4015125
title: Anypoint Security Overview
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/anypoint-security/index.md
canonical_url: https://docs.mulesoft.com/anypoint-security/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0c07525e3e80fbaad6ec6c688bd6712836a446b2f089585be7515897bf012242
description: MuleSoft Documentation Site
products:
  - Security
latest: true
---
---
product: Security
version: master
---

# Anypoint Security Overview

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Security for Anypoint Runtime Fabric provides a layered approach to secure your application
network. These layers work together to protect both the application network and the network’s
individual nodes by controlling access to APIs, enforcing policies, and proxying all inbound or
outbound traffic to mitigate external threats and attacks. Anypoint Security also provides you with
a dedicated endpoint to detect attacks and validate traffic without taxing your network
implementations.

![Mule apps in Runtime Fabric protected by the request endpoint with TLS validation](/mulesoft/current/en-us/anypoint-security/_images/index-1c19d.png)

> [!NOTE] Anypoint Security requires a separate license. Contact your MuleSoft account
> representative for more information.

## Secrets Manager

Anypoint Security provides a secure vault for you to store the TLS certificates and keystores used
by your deployments.

Through Secrets Manager, you can store the necessary secrets to set up the TLS context that encrypts
inbound traffic to your Runtime Fabric.

## See Also

- [Secrets Manager](https://docs.mulesoft.com/anypoint-security/index-secrets-manager)
