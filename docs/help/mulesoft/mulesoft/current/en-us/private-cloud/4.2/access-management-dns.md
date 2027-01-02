---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f91f9ba03c06ca6706d903716f4f120b93b06cdb8835e600736233bd1f73a036
title: Configuring DNS on Anypoint Platform PCE
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/private-cloud/4.2/access-management-dns.md
canonical_url: https://docs.mulesoft.com/private-cloud/4.2/access-management-dns
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a92230bc536c49b28549315a5491f1abf74f9af2ac287f0371f68aa6c94ca656
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "4.2"
latest: false
---
---
product: Anypoint Platform Private Cloud Edition
version: 4.2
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

- [Configuring Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/4.2/config-workflow)
