---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2cf063d4306271d73d983231f0b794e5f4851251a76a1d1eceb594a39165db37
title: Set Up an SAP HANA Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/saphana/c360-a-set-up-saphana-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-saphana-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9abfecb2314a19b4c9858e63895bbe642d73391b7a9c233fa604cf3158304f21
products:
  - Data 360
---
# Set Up an SAP HANA Connection

Set up the SAP HANA connection to start the flow of data into Data 360.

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

4.  On the Source tab, select **SAP HANA** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

6.  For Authentication Details, enter the username, password, and SSL server certificate.

    1.  For Username and Password, enter the credentials to authenticate the user.

    2.  Enter the SSL Certificate as a string or upload the string as a .pem file.

7.  For Connection Details, provide the server, port, and database.

    1.  (Optional) For the Server, enter the name or network address of the SAP HANA database instance.

    2.  For Port, enter the port that the server is running on. The default is 443, but it can be changed.

    3.  For Database, enter a value that the schema uses to establish the connection.

    **note:** To learn more about SAP HANA, refer to the SAP Help Portal:
    (https://help.sap.com/docs/SAP_S4HANA_CLOUD), (https://help.sap.com/docs/SAP_S4HANA_CLOUD_PE), or (https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE).

9.  To review your configuration, click **Test Connection**.

10. Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a SAP HANA Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-saphana-data-stream.md)
