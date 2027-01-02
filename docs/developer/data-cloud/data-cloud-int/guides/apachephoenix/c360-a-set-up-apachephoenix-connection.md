---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 724a16726f2495351ad22cab644d64af9a2eaa7c46d82ca946bfb370d055c13d
title: Set Up an Apache Phoenix Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/apachephoenix/c360-a-set-up-apachephoenix-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-apachephoenix-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d1bcb6841ac71b2208a72fc160710bc2cf984e8a3b93e5e1426d1935889b960
products:
  - Data 360
---
# Set Up an Apache Phoenix Connection (Beta)

Set up the Apache Phoenix connection to start the flow of data into Data 360.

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

4.  On the Source tab, select **Apache Phoenix** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

6.  For Authentication Details, provide your username, password, version, and SSL certificate.

    1.  For Username and Password, enter the credentials to authenticate the user.

    2.  For Version, enter the installed version. The default is 4.9.0, but it can be changed.

    3.  Enter the SSL Certificate as a string or upload the string as a .pem file.

7.  For Connection Details, enter the connection URL, impersonation user, enable schemas, and server configurations.

    1.  Provide the Connection URL in https format. Learn more about the [URL Format](https://phoenix.apache.org/server.html#:~:text=launch%20the%20server.-,Client,-Phoenix%20provides%20two).

    2.  For Impersonation User, enter the user who can execute queries to debug issues. Learn more about [Impersonation](https://phoenix.apache.org/server.html#:~:text=mailing%20list.-,Impersonation,-By%20default%2C%20the).

    3.  Select the Enable Schema value that you want to use. Select "true" if multiple schemas exist or "false" if only one default schema exists.

    4.  Enter a Schema value in free text format.

    5.  Enter a Server Configurations value for the variables that should override the server default.

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create an Apache Phoenix Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-apachephoenix-data-stream.md)
