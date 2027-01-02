---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 95d372a5cf9c7ac1ebc7174a3954af4e121856298925c2d6242366203d2b5355
title: Set Up an Apache Cassandra Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/cassandra/c360-a-set-up-cassandra-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-cassandra-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 990bc27cca6824c5faa00cf6445fab5b586158f1e092c08ab5aa61c44a2c3bf6
products:
  - Data 360
---
# Set Up an Apache Cassandra Connection (Beta)

Set up the Apache Cassandra connection to start the flow of data into Data 360.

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

4.  On the Source tab, select **Apache Cassandra** and click **Next**.

5.  Enter a connection name and connection API name.

6.  For Authentication Details, enter the username and password to authenticate the user.

    1.  Optionally, specify a Default LDAP user and LDAP password.

        New setup defaults are username: admin and password: secret.

    2.  Optionally, for the SSL Server Certificate, enter the whole SSL certificate string, an SHA-1 certificate string, or upload the string as a .pem file.

7.  For Connection Details, provide these inputs.

    1.  For URL, provide in one of these formats.

        An IP address format like 62.248.93.34 or a cloud Fully Qualified Domain Name (FQDN) for your Virtual Machine, for example, 62.248.93.34.bc.googleusercontent.com.

    2.  Enter a database value.

    3.  For port, enter the port that the server is running on. The default is 9042, but it can be changed.

    4.  Optionally, add an LDAP Server and LDAP port value.

    5.  Optionally, add Search Base and Search Filter.

        Select the tree and the filter criteria for that search. For example, if searching for an employee within a department, use the department for the search base and the employee id as the search filter.

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create an Apache Cassandra Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-cassandra-data-stream.md)
