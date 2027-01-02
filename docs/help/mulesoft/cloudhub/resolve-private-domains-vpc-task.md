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

    ![vpc tutorial f7641](_images/vpc-tutorial-f7641.png)

6.  Click **Add New Domain**, enter your internal domain name, then click **Add to List**.  
    You only need to add the common portion of the domain name, for example: `mulesoft.com`.

    You can add several private domains.

    ![vpc tutorial 7770c](_images/vpc-tutorial-7770c.png)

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

- [VPC Network Architecture](vpc-architecture-concept)

- [Create a VPC](vpc-tutorial)
