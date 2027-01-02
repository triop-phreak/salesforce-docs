---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 263ee04006b5f6eea88ea1cecb48e70325b73bd9b737147428c163728457dac6
title: Set Up an AWS RDS MariaDB Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/awsrdsmariadb/c360-a-set-up-awsrdsmariadb-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-awsrdsmariadb-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0af79bd1307071bb5e9a311b1790cad9984019c00578503b99c624d0e492dc22
products:
  - Data 360
---
# Set Up an AWS RDS MariaDB Connection

Set up the AWS RDS MariaDB connection to start the flow of data into Data 360.

| User Permissions Needed | |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **AWS RDS MariaDB** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

6.  For Username, enter the username configured to access your database.

7.  For Password, enter the password to authenticate the user.

8.  Enter a Connection URL. Provide the URL in this format: `{section1}.{section2}.{section3}.rds.amazonaws.com:{optional port}`. In {section1}, use 1-30 characters that are lowercase letters, numbers, or dashes. In {section2} and {section 3}, use 1-20 characters that are lowercase letters, numbers, underscores, or dashes.

9.  (Optional) For Port, enter 4-5 numbers.

10. For Database, enter the MariaDB database that the user's credentials are authorized to authenticate to.

11. To review your configuration, click **Test Connection**.

12. Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors.

## Next Step

- [Create an AWS RDS MariaDB Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-awsrdsmariadb-data-stream.md)
