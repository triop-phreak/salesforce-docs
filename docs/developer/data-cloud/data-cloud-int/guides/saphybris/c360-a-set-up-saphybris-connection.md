---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1dc029df6b239ab4060da1e0d273137e9346b2959d86c4f8663cf1e9b6b6eca
title: Set Up an SAP Hybris Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/saphybris/c360-a-set-up-saphybris-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-saphybris-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0020d12444981e4375bb22cf6518565251eac00e6affb23fe7ca2b446f946dbb
products:
  - Data 360
---
# Set Up an SAP Hybris Connection (Beta)

Set up the SAP Hybris connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.
- Set up [OAuth based authentication](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_oauth_openid.htm&type=5) with OpenId.
- Create external and named credentials.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **SAP Hybris** and click **Next**.

    **note:** To learn more about connecting with SAP Hybris, review their [documentation](https://help.sap.com/docs/cloud-identity-services/cloud-identity-services/landing-page).

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

6.  For Authentication Details, select the authentication method.

    -  For Authentication Method, if you select Basic Authentication, enter the user name and password to authenticate the user.

    -  If you select Named Credential, select an option from the dropdown.

    -  Enter the SSL Certificate as a string or upload the string as a .pem file.

7.  For Connection Details, enter these optional inputs.

    -  For Tenant Name, enter the SAP tenant, and select **Use Custom Service**.

    -  For Custom URL, enter the URL in this format: https://[a-z0-9-]{1,256}.crm.ondemand.com.

    -  Enter a resource value.

        **note:** To learn more about the resource, see the [SAP Help Portal](https://help.sap.com/docs/SAP_INTEGRATED_BUSINESS_PLANNING/feae3cea3cc549aaa9d9de7d363a83e6/dba17255adb4be19e10000000a423f68.html).

    1.  Enter an Azure tenant value based on the tenant ID of the OAuth Azure you are using.

        **note:** To learn more about the Azure tenant, see the [Azure Portal](https://learn.microsoft.com/en-us/azure/azure-portal/get-subscription-tenant-id).

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a SAP Hybris Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-saphybris-data-stream.md)
