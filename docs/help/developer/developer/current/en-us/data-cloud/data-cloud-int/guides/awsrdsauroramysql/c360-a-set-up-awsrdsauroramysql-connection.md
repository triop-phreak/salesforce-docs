---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13cc34da85058c8eeba67e261db47d1600c99566eba99effc8f2be350899a58a
title: Set Up an AWS Aurora MySQL Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/awsrdsauroramysql/c360-a-set-up-awsrdsauroramysql-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-awsrdsauroramysql-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a82e23c15305e74932fa0e9cb1cd9d906cde02de2133b4d99993559fc322aac
products:
  - Data 360
---
# Set Up an AWS Aurora MySQL Connection

Set up the AWS Aurora MySQL connection to start the flow of data into Data 360.

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under Configuration, select **Connectors**.

3.  Click **New**.

4.  On the Source tab, select **AWS Aurora MySQL** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

6.  For Username, enter the username configured to access your database.

7.  For Password, enter the password to authenticate the user.

8.  Enter a Connection URL that uses the following format, and provide the hostname and port.

    Provide the URL in this format: `{section1}.{section2}.{section3}.rds.amazonaws.com[:port]`

    1. Section 1 is 1–63 lowercase letters (a–z), numbers (0–9), or hyphens (-).
    2. Section 2 is 1–20 characters, including lowercase (a–z) or uppercase letters (A–Z), numbers (0–9), underscores (\_), or hyphens (-).
    3. Section 3 is 1–100 characters, including lowercase (a–z) or uppercase letters (A–Z), numbers (0–9), underscores (\_), or hyphens (-).
    4. The port is optional. If included, the port is 4–5 numbers and prefixed with a colon (:).

9.  For Database, enter the AWS Aurora MySQL database that the user's credentials are authorized to authenticate to.

10. To review your configuration, click **Test Connection**.

11. Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors.

## Next Step

- [Create an AWS Aurora MySQL Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-awsrdsauroramysql-data-stream.md)
