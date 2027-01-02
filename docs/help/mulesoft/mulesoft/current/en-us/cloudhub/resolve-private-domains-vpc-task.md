---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d78ccf8f36f67c89fe8434f17127868974264dd053c5b5de46ef482fee6a004b
title: Resolve Private Domains in Your Internal Network
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/cloudhub/resolve-private-domains-vpc-task.md
canonical_url: https://docs.mulesoft.com/cloudhub/resolve-private-domains-vpc-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e4c94ee8fd6134972853dd7f0e86ea83bf31709be58a0c3f914990c5f7e0b491
description: MuleSoft Documentation Site
products:
  - CloudHub
latest: true
---
---
product: CloudHub
---

# Resolve Private Domains in Your Internal Network

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can specify custom private domains by adding the IP address and domain name for your network.
When you provide private domains, your worker resolves them using your private DNS, so you can still
use the internal host names of your private network (make sure your applications call the backend
resources by FQDN).

1.  Sign into Anypoint Platform, and in **Management Center**, click **Runtime Manager**.

2.  In the left navigation, click **VPCs**.

3.  Select the row of the Anypoint VPC to configure, then click **Manage VPC**.

4.  Click the **Internal DNS** tab.

5.  Click **Add New IP**, enter the IP address of your internal DNS server, then click **Add to
    List**.  
    You can enter up to 3 IP addresses.

    ![vpc tutorial f7641](/mulesoft/current/en-us/cloudhub/_images/vpc-tutorial-f7641.png)

6.  Click **Add New Domain**, enter your internal domain name, then click **Add to List**.  
    You only need to add the common portion of the domain name, for example: `mulesoft.com`.

    You can add several private domains.

    ![vpc tutorial 7770c](/mulesoft/current/en-us/cloudhub/_images/vpc-tutorial-7770c.png)

7.  Click **Apply Changes**.

    > [!NOTE] Changes to internal DNS IP addresses and domains can take up to 60 minutes to
    > propagate to your CloudHub workers.

When resolving a domain name in your internal network, consider the following:

- The IP address you configure is for the DNS server of your internal network. It is not the IP
  address of the service you are connecting to.

- The maximum number of characters of all the domains you configure must not exceed 229 characters.
  For example, adding the domains `mydomain1.com` and `mydomain2.com` requires 28 characters. Each
  domain name consumes an additional character because in the DNS hierarchy all domains end with a
  "." character.

- Avoid entering hostnames to ensure that you do not exceed the 229 character limit.

- All DNS servers must include valid and identical records for all of the private domains listed.

## See Also

- [VPC Network Architecture](https://docs.mulesoft.com/cloudhub/vpc-architecture-concept)

- [Create a VPC](https://docs.mulesoft.com/cloudhub/vpc-tutorial)
