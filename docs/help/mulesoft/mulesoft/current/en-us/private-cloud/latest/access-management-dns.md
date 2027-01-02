---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 68a1b176d5d4a8e54ff7d2b9f55f5f57f947683b3a1128fa7182c09b12fc8ef2
title: Configuring DNS on Anypoint Platform PCE
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/private-cloud/latest/access-management-dns.md
canonical_url: https://docs.mulesoft.com/private-cloud/latest/access-management-dns
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4828438b405214813cb4ba42f1d3a731501492c4f9ae660090e09ad4258d5d78
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "4.3"
latest: true
---
---
product: Anypoint Platform Private Cloud Edition
version: 4.3
is-latest-version: true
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

- [Configuring Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/latest/config-workflow)
