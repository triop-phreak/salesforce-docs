---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 95f80726231bd2fc37832f940daad162bc80d93c57bf04a043b0d23dd9978e5e
title: Set Up an SAP ASE Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/sapase/c360-a-set-up-sapase-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-sapase-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54897b32b65510871a26bc506ed606d3f197aeafe1bcc5bbb6b9af4d7b1e1bca
products:
  - Data 360
---
# Set Up an SAP ASE Connection (Beta)

Set up the SAP ASE connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **SAP ASE** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

6.  For Authentication Details, enter the username and password to authenticate the user.

    1.  For SSL Server Certificate,  enter the whole SSL certificate string, an SHA-1 certificate string, or upload the string as a .pemfile.

7.  For Connection Details, provide the connection URL, port and database.

    1.  For Connection URL, provide the Fully Qualified Domain Name (FQDN).

    2.  For Port, enter the port that the server is running on. The default is 5000, but it can be changed.

    3.  For Database, enter the database schema you want to query.

    **note:** To learn more about connecting to SAP ASE, review the [SAP Help Portal](https://help.sap.com/docs/SAP_ASE/99a215e70bf64c4b8cc8794dc700e767/a71724c9bc2b1014bb16c39c9c45f2e5.html).

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a SAP ASE Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-sapase-data-stream.md)
