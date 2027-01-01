---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bcd2a2e981ef37b3dcf383a4324be4042484e455e2269379d55fbf800f26fd4d
title: Create an AWS Account and Assign Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sentiment_insights_create_aws_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sentiment_insights_create_aws_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4e967ce6e3d6557c4f5736452b3334a908c9b7556fb40fc43aa025fcb1ae0f4
description: Create an Amazon Web Services (AWS) account to use with Sentiment Insights.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Create an AWS Account and Assign Permissions

Create an Amazon Web Services (AWS) account to use with Sentiment Insights.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

For Sentiment Insights to function properly, create a dedicated AWS account to use with it.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_important.png)

Important Charges for AWS services are based on the pricing agreement between your organization and AWS.

1. Create an AWS account.
2. Create an IAM user in your AWS account.
3. Add the Amazon Comprehend permissions to the IAM user.

#### See Also

- [_AWS Organizations User Guide:_ Creating an AWS account in your organization](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_accounts_create.html)
- [_AWS Knowledge Center:_ How do I create and activate a new AWS account?](https://aws.amazon.com/premiumsupport/knowledge-center/create-and-activate-aws-account/)
- [_AWS Identity and Access Management User Guide:_ Creating an IAM user in your AWS account](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_users_create.html)
- [_Amazon Comprehend Developer Guide:_ Amazon Comprehend API permissions: Actions, resources, and conditions reference](https://docs.aws.amazon.com/comprehend/latest/dg/comprehend-api-permissions-ref.html)