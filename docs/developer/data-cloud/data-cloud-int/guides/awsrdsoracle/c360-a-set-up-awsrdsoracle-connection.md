---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09fb427365cf1f32bff74725ea4876f1059f1d3b311585450c3c8883b3e6492d
title: Set Up an AWS RDS Oracle Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/awsrdsoracle/c360-a-set-up-awsrdsoracle-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-awsrdsoracle-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 534b2ece29404c930cb8ea04870dc96ff49bc4bf3d2263694e1fb5c5be2d17c6
products:
  - Data 360
---
# Set Up an AWS RDS Oracle Connection

Set up the AWS RDS Oracle connection to start the flow of data into Data 360.

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.

1.  In Salesforce, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select AWS RDS Oracle and click **Next**.

5.  Enter a connection name and connection API name, and provide the authentication and connection details.

6.  For Username and Password, enter the credentials to authenticate the user.

7.  Enter a Connection URL.

    The URL follows this format: {section1}.{section2}.{section3}.rds.amazonaws.com:{optional port}

    Section 1 is 1–63 lowercase letters, numbers, or a dash.

    Section 2 is 1–20 characters including lowercase letters, numbers, underscores, or a dash.

    Section 3 is 1–100 characters including letters, numbers, underscores, or a dash.

    Port is optional and 4–5 numbers.

8.  Enter a Schema value.

9.  Enter a Database value.

    **note:** To learn more about connecting your RDS for Oracle DB instance, review the [AWS documentation](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ConnectToOracleInstance.html).

10. To review your configuration, click **Test Connection**.

11. Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors.

## Next Step

- [Create an AWS RDS Oracle Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-awsrdsoracle-data-stream.md)
