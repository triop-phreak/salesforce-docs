---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb208bf1b65fc0c2df3f48b17bb5a7e6efba8732ada6a6fa5813384ea91eb065
title: Configure the AWS Bucket
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/platform_o_configure_bucket.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.platform_o_configure_bucket.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 490a5b6b535da789a96599a2fac7c62c9039d92e71349cff4c2f474e1018e2fd
description: When on-boarding, the Adding the services button is disabled, until a valid bucket is configured.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Configure the AWS Bucket

When on-boarding, the Adding the services button is disabled, until a valid bucket is configured.

The bucket is defined per account under Account Settings.

All backups for all services in this account are stored under the configured S3 bucket. The configured bucket can't be changed or modified. For backup continuity, the bucket must be accessible at all times.

1. Click the Set your AWS Bucket button. The BYOS AWS Bucket window opens.
2. Click Download to download the CloudFormation File.
3. Navigate to your AWS account, and then upload the CloudFormation File (from the same region as the Own instance).
    1. You can modify your bucket name and external ID.
    2. Click Next.
    3. Run the CloudFormation..
    4. Navigate to CloudFormation and retrieve the bucketName, External Id and the Role ARN.
4. Return to the application to set your AWS Bucket in the BYOS AWS Bucket window.
5. Enter the Bucket Name, Role ARN, and External ID.
6. Click Validate.
    1. If the validation failed - verify that the bucket policies did NOT change from the provided CloudFormation.
    2. If the validation succeeded, click Save.
7. Click Continue & Save.

The configuration is complete and appears in Account Settings.