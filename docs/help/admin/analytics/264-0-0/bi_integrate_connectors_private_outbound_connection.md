---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b64d8b05191dc8db4efea7d5c253e4c566e3fd7fcb7fbe03a73993cf486e97a
title: Create the Outbound Network Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_connectors_private_outbound_connection.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_private_outbound_connection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77a51e4f2dfdaf25361577132c40aa06c47c59d5e6a995e040857b9a37b40afc
description: Create a primary outbound network connection to support your Virtual Private Connection (VPC).
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Create the Outbound Network Connection

Create a primary outbound network connection to support your Virtual Private Connection (VPC).

To create the outbound network connection, you need to determine your Amazon VPC endpoint service ID and AWS region.

For Snowflake, in your Snowflake settings, find your Amazon VPC endpoint service ID and AWS region from the VPC ID and Region fields of [SYSTEM$GET\_PRIVATELINK\_CONFIG](https://docs.snowflake.com/en/sql-reference/functions/system_get_privatelink_config).

For Amazon S3, find the service name for a VPC endpoint in the AWS console. Navigate to the VPC service, look for Endpoints and find the specific endpoint you want to use. The service name is displayed on the endpoint detail page. For more information about the console, see [Visualize the resources in your VPC](https://docs.aws.amazon.com/vpc/latest/userguide/view-vpc-resource-map.html) on AWS.

For Amazon Redshift, use the Redshift VPC endpoint service name from the Redshift VPC endpoint services page.

1. From Setup, in the Quick Find box, enter Private, and then select **Private Connect**.
2. Click **Create Outbound Connection**, select **AWS PrivateLink**, and click **Next**.
    
    ![Screen showing the option to select the AWS private link as an outbound connection type](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_connectors_snowflakevpc_connect_type.png)
3. Give your connection a name.
4. For VPC Endpoint Service Name, use the service name from your VPC endpoint.
5. For Region, select the AWS region that you’re running the Salesforce Private Connect in.
6. Select **Yes, I would like to provision my connection now**.
    
    ![Configure your connections screen showing entered connection name, the VPC endpoint connection name, AWS region, and option who provision that connection now selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_connectors_s3vpc_config_connect.png)
7. Save the connection.

Sync your new connection to ensure a ready status. On the Private Connect page, click the action menu for the connection and select **Sync**.