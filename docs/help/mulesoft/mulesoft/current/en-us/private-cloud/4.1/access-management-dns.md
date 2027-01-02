---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 58459e87ce5fbdfd227bebdca421847db26840a4cd1ecfc1c32431a8d1a51cc7
title: Configuring DNS on Anypoint Platform PCE
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/private-cloud/4.1/access-management-dns.md
canonical_url: https://docs.mulesoft.com/private-cloud/4.1/access-management-dns
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3fe6c739d3c9ac2475d15180451ff238b24a47d51f552e6f27c785c5ef7a324d
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "4.1"
latest: false
---
---
product: Anypoint Platform Private Cloud Edition
version: 4.1
---

# Configuring DNS on Anypoint Platform PCE

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

For Mule runtime engine (Mule) to communicate with Anypoint Platform, you must provide the DNS or IP
address where your Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) installation is
exposed to the local network. To do so, follow these steps:

1.  From Anypoint Platform, click **Access Management**.

2.  Click **DNS/IP**.

3.  In **Platform DNS/IP**, enter the address where you are hosting the platform.

4.  Click **Save**.

> [!NOTE] If you perform a DNS update that changes the endpoints that Mule instances use to connect
> to Runtime Manager, you must restart the Mule instances before they can connect to the new
> endpoints.

## See Also

- [Configuring Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/4.1/config-workflow)
