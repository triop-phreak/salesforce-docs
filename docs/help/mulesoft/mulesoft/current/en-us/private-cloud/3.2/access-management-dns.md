---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 95a1213d28b8641534b1d90131042566fc48c0ec8456bffef2bbb78f650353c5
title: Configure DNS on Anypoint Platform PCE
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/private-cloud/3.2/access-management-dns.md
canonical_url: https://docs.mulesoft.com/private-cloud/3.2/access-management-dns
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 58774bc617f530bae80760175033429b092e8b70460516a26fb3f59fd5a4b2ae
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "3.2"
latest: false
---
---
product: Anypoint Platform Private Cloud Edition
version: 3.2
---

# Configure DNS on Anypoint Platform PCE

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

If you did not perform this step before installation, you must provide the DNS or IP address where
your Anypoint Platform Private Cloud Edition installation is exposed to the local network. This is
required for Mule to communicate with Anypoint Platform.

1.  From Anypoint Platform, click Access Management.

2.  Click the **DNS/IP** tab.

3.  In the **Platform DNS/IP** field, enter the address where you are hosting the platform.

4.  Click **Save**.

> [!NOTE] \== If you perform a DNS update that changes the endpoints that Mule instances use to
> connect to Runtime Manager, you must restart the Mule instances before they can connect to the new
> endpoints. ==
