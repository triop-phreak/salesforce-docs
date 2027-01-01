---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 468190edc7f0d0a5cb11624044fe3ffff1809843a66f7d2d084f2a6a4a3c2e83
title: Verify Salesforce AWS Account for Private Connect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_connectors_private_allowlist.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_private_allowlist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 306cc8c8ce677259d927232b44d6ee7b36c0e6c5d7c5aa79d7e6a39156b33d8c
description: For your Snowflake, Redshift, or S3 private connector to work, verify your AWS account is listed as a Private Connect.
products:
  - CRM Analytics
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
    
    ![Screen showing a list of AWS regions with an example of AWS account number, highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_connectors_snowflakevpc_aws_account.png)
4. If you’re using Amazon Redshift, make note of the IAM role of the region where the Redshift VPC is located. In the Amazon AWS console, go to **VPC**, select **Endpoint Services**, and enable **Allow Principals** for the Redshift VPC endpoint service with the IAM role that matches the Salesforce Private Connect AWS region.
5. If you’re using Snowflake, request your Snowflake admin add the account to the [hostnames allowed list](https://docs.snowflake.com/en/user-guide/hostname-allowlist).