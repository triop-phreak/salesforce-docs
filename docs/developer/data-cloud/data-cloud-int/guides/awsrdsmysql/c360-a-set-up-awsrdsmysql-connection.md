---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2de382e98a75e35fa6255d6cccf9ae5c921a5337260c29cce7cda3f9d4ca23ec
title: Set Up an AWS RDS MySQL Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/awsrdsmysql/c360-a-set-up-awsrdsmysql-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-awsrdsmysql-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ab1cb2b462d10909591f04d53b368435db8ca47ba05ba1322677d32cd02fddc
products:
  - Data 360
---
# Set Up an AWS RDS MySQL Connection

Set up the AWS RDS MySQL connection to start the flow of data into Data 360.

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under Configuration, select **Connectors**.

3.  Click **New**.

4.  On the Source tab, select **AWS RDS MySQL** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

6.  For Username, enter the username configured to access your database.

7.  For Password, enter the password to authenticate the user.

8.  Enter a Connection URL that uses the following format, and provide the hostname and port.

    Provide the URL in this format: `{section1}.{section2}.{section3}.rds.amazonaws.com[:port]`

    1. Section 1 is 1–63 lowercase letters (a–z), numbers (0–9), or hyphens (-).
    2. Section 2 is 1–20 characters, including lowercase (a–z) or uppercase letters (A–Z), numbers (0–9), underscores (\_), or hyphens (-).
    3. Section 3 is 1–100 characters, including lowercase (a–z) or uppercase letters (A–Z), numbers (0–9), underscores (\_), or hyphens (-).
    4. The port is optional. If included, the port is 4–5 numbers and prefixed with a colon (:).

9.  For Database, enter the AWS RDS MySQL database that the user's credentials are authorized to authenticate to.

10. To review your configuration, click **Test Connection**.

11. Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors.

## Next Step

- [Create an AWS RDS MySQL Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-awsrdsmysql-data-stream.md)
