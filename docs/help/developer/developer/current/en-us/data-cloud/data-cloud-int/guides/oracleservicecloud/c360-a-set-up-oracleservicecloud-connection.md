---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 818a0994b03a6aac110149d1ed8f3c46d90df1ad0c5156a2f3d5ba767251e7b3
title: Set Up an Oracle Service Cloud Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/oracleservicecloud/c360-a-set-up-oracleservicecloud-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-oracleservicecloud-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c077e62282c76a97516ba1efeb998fd111a9e19b1195e3bb5d5892e7edf61993
products:
  - Data 360
---
# Set Up an Oracle Service Cloud Connection (Beta)

Create a connection to ingest data from Oracle Service Cloud into Data 360.

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

Before you begin:

- Make sure that the Oracle Service Cloud connector is enabled. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Review [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to make sure that the Oracle Service Cloud connection has the necessary access.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under Configuration, select **Connectors**.

3.  On the Source tab, select **Oracle Service Cloud** and click **Next**.

4.  Enter the connection details.

    1.  For Authentication Details, enter your Oracle username and password.
    2.  For Connection Details, provide the URL in this format: (Optional) Use https:// and end with 'oraclecloud.com'. In the subdomain, use 1-63 characters that are lowercase letters, numbers, and hyphens (don't start or end with).
        Examples are: https://{subdomain}.oraclecloud.com, {subdomain}.oraclecloud.com, or my-subdomain.oraclecloud.com.

5.  To review your configuration, click **Test Configuration**.

6.  Click **Save**.

After the connector details are accepted, the connection is ready to use and listed under Connectors.

A Data Aware Specialist can now create data streams.

## Next Step

- [Create an Oracle Service Cloud Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-oracleservicecloud-data-stream.md)
