---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 999ce489b2d73647701f98fae892999d58377b2bf36a0ecc952052ffa3bf83cc
title: Set Up a Microsoft Dynamics 365 Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/microsoftdynamics365/c360-a-set-up-microsoftdynamics365-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-microsoftdynamics365-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c23923fa52baacb4bc64069526b39195d6f338ae6878768fd8a314b94c3a0107
products:
  - Data 360
---
# Set Up a Microsoft Dynamics 365 Connection (Beta)

Set up the Microsoft Dynamics 365 connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.
- [Create external and named credentials](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-microsoftdynamics365-cred.md). Use the same Dynamics 365 environment URL in the OAuth scope, named credential, and connection settings.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **Microsoft Dynamics 365** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

6.  For Authentication Details, select the **Named Credential** that you want to use from the dropdown.

7.  For Connection Details, enter details for the following.

    1.  For Azure Tenant, enter the Directory (tenant) ID from your Microsoft Entra app registration.

    2.  For Azure Environment, select **GLOBAL** for a commercial-cloud tenant.

    3.  For Connection URL, enter your Dynamics 365 environment URL. This value must match the named credential URL and the host in the OAuth scope. For example, enter `https://my-org.crm.dynamics.com`.

    4.  For Edition, select your Dynamics 365 CRM edition: `CustomerService`, `FieldService`, `Marketing`, `ProjectOperations`, or `Sales`.

        **note:** The Microsoft Dynamics 365 connector doesn't support Commerce.

    5.  For API Version, enter `9.0`.

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a Microsoft Dynamics 365 Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-microsoftdynamics365-data-stream.md)
