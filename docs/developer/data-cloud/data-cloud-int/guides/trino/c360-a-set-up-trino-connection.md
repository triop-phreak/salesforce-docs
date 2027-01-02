---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 942f354965a9c28794e42417a0af93b4199c31139fd383bf815cd0424e92ca40
title: Set Up a Trino Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/trino/c360-a-set-up-trino-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-trino-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d3c4cf3304285e856aebc6ce34eac3bea9fb6e697d40ba8bb9eca88a9f7b588
products:
  - Data 360
---
# Set Up a Trino Connection

Set up the Trino connection to start the flow of data into Data 360.

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

**Requirements**:

- **Firewall**: If your instance is behind a network firewall, add these [Data 360 IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your network firewall’s access control list before configuring a connection.
- **Networking**: Trino can be hosted in the public cloud, a virtual private cloud (VPC), or on-premises in a private datacenter.

  **note:** Connecting to Trino over AWS PrivateLink isn't supported.

**Set Up the Connection**

1.  In Data 360, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  In the Sources tab, select **Trino**.

4.  Enter a name for the connection.

5.  Enter the username and password for the user that Data 360 should use to connect to your Trino instance.

6.  Enter the public SSL certificate issued to the server hosting the Trino instance and the public SSL certificate of the root certificate authority in the certificate chain for that server.

7.  In the URL field, enter the hostname and port for the Trino instance.

## Next Step

- [Create a Trino Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-trino-data-stream.md)
