---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 173d977c5cb9f561426bc8d119666c74021e05097f08cc42a753948b4e98eecf
title: Verify Salesforce AWS Account for Private Connect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_connectors_private_allowlist.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_private_allowlist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 403654c6f1df61f75b33100964edb156f858ee21d4dbced9e702f59f2c72d9f8
description: For your Snowflake, Redshift, or S3 private connector to work, verify your AWS account is listed as a Private Connect.
products:
  - Cross Cloud
release: "264"
---
# Verify Salesforce AWS Account for Private Connect

For your Snowflake, Redshift, or S3 private connector to work, verify your AWS account is listed as a Private Connect.

1. Determine the AWS region you’re using for your AWS Account.
    
    For Amazon S3, to get this value, see [Finding your currect AWS account and AWS region](https://docs.aws.amazon.com/quicksight/latest/user/current-aws-account-and-default-aws-region.html).
    
    For Amazon Redshift, get this value from the VPC Endpoint Service.
    
    For Snowflake, get this value from the Region Field of [SYSTEM$GET\_PRIVATELINK\_CONFIG](https://docs.snowflake.com/en/sql-reference/functions/system_get_privatelink_config) in your Snowflake settings.
2. From Setup, in the Quick Find box, enter Private, and then select **Private Connect**.
3. Open the AWS Region list and verify your AWS account number is present.
    
    ![Screen showing a list of AWS regions with an example of AWS account number, highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_connectors_snowflakevpc_aws_account.png)
4. If you’re using Amazon Redshift, make note of the IAM role of the region where the Redshift VPC is located. In the Amazon AWS console, go to **VPC**, select **Endpoint Services**, and enable **Allow Principals** for the Redshift VPC endpoint service with the IAM role that matches the Salesforce Private Connect AWS region.
5. If you’re using Snowflake, request your Snowflake admin add the account to the [hostnames allowed list](https://docs.snowflake.com/en/user-guide/hostname-allowlist).