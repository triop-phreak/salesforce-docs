---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d31f5d9b2277985b195148503f42902ac678efa3b0b2750bd2c6f25068b0773
title: Create the Outbound Network Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_connectors_private_outbound_connection.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_private_outbound_connection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f87b7b6a266bece7bcc2d1d2057563270aa4d2e523a8128bc9f9dd4beb682b0
description: Create a primary outbound network connection to support your Virtual Private Connection (VPC).
products:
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
    
    ![Screen showing the option to select the AWS private link as an outbound connection type](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_connectors_snowflakevpc_connect_type.png)
3. Give your connection a name.
4. For VPC Endpoint Service Name, use the service name from your VPC endpoint.
5. For Region, select the AWS region that you’re running the Salesforce Private Connect in.
6. Select **Yes, I would like to provision my connection now**.
    
    ![Configure your connections screen showing entered connection name, the VPC endpoint connection name, AWS region, and option who provision that connection now selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_connectors_s3vpc_config_connect.png)
7. Save the connection.

Sync your new connection to ensure a ready status. On the Private Connect page, click the action menu for the connection and select **Sync**.