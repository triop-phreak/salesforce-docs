---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f14d11abe21f9bc234aaeb6d9ea9e495755bb18fee63fd1ad8d1207bbd3cc0bf
title: Set Up a WordPress Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/wordpress/c360-a-set-up-wordpress-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-wordpress-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0815625f7514aa562e78769c8d4d0e60c3891aff71c7a7753ef220f44400d42b
products:
  - Data 360
---
# Set Up a WordPress Connection

Set up the WordPress connection to start the flow of data into Data 360.

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.
- Set up [OAuth based authentication](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_oauth_openid.htm&type=5) with OpenId.
- Create external and named credentials.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **WordPress** and click **Next**.

5.  Enter a connection name and connection API name.

6.  For Authentication Details, select the **Authentication Method** that you want to use from the dropdown.

    1.  For Basic Authentication, enter the username and password to authenticate the user. For the SSL Server Certificate, enter the certificate string or upload the string as a .pem file.

    2.  For Named Credential authentication, select a **Named Credential**, and enter the SSL server certificate.

7.  For Connection Details, provide the URL ending in this format: .(com|gov|org|edu|mil|au|uk|us|cs|jp).

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a WordPress Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-wordpress-data-stream.md)
