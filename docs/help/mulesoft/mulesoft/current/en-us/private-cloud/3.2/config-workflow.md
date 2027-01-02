---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9918bb8ec5e8cd7635f50829ad23529589f33f70f453e36de91991eb600f509a
title: Configure Anypoint Platform PCE
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/private-cloud/3.2/config-workflow.md
canonical_url: https://docs.mulesoft.com/private-cloud/3.2/config-workflow
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1a2aec1b299ccdd1c30a91c4497659db924f4fa6585b60d77e6ec8def206e81b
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

# Configure Anypoint Platform PCE

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

After you complete Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) installation,
review the following tasks, many of which are required before you can successfully deploy and manage
applications, register APIs, and use API Exchange on an Anypoint Platform PCE environment running on
your own local network.

- Optional:
  [Delete the Local User after Installing Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/3.2/install-disable-local-user)

- [Configure an External Identity Provider in Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/3.2/install-config-ldap-pce)

- [Configure SMTP in Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/3.2/access-management-SMTP)

- [Configure DNS in Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/3.2/access-management-dns)

- [Configure Security in Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/3.2/access-management-security)

- [Configure a Disclaimer in Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/3.2/access-management-disclaimer)

> [!NOTE] At the time of this writing, some Docker containers must run as root. Processes running as
> root do not expose functionality outside the cluster. Processes that serve external traffic do not
> run as root, to maximize security.

## See Also

- [About Servers, Server Groups, and Clusters](https://docs.mulesoft.com/runtime-manager/managing-servers)

- [Uploading Custom Policies](https://docs.mulesoft.com/mule-gateway/policies-custom-upload-to-exchange)

- [Maven facade API](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/exchange-maven-facade-api-http/)
