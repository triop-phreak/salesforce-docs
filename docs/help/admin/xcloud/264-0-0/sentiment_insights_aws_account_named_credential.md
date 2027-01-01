---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ffb7c58b2018f42f550a37eebf8feaa2405ff7bf2bef525fd30ae6f641314fb7
title: Create an External Credential and a Named Credential
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sentiment_insights_aws_account_named_credential.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sentiment_insights_aws_account_named_credential.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4da377759849502fe43036f31a9bc855d4c87150dbe9a2aac4909fbd159f8ac
description: Create an external credential to authenticate the Amazon Web Services (AWS) account that you want to use for analyzing the sentiment of text. Then create a named credential for the external credential.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Create an External Credential and a Named Credential

Create an external credential to authenticate the Amazon Web Services (AWS) account that you want to use for analyzing the sentiment of text. Then create a named credential for the external credential.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

When creating an external credential, make sure that you define these settings:

- Select AWS Signature Version 4 as the authentication protocol.
- Enter Amazon Textract as the service.
- Select the appropriate AWS region. Requests to the AWS server are based on the selected AWS region.
- Specify the AWS access keys. For more information about the access keys, see [Managing Access Keys for IAM Users](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_access-keys.html).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)

Note You must provide only the key access and not the password access.

When creating a named credential, make sure that you specify an Amazon Textract endpoint as the URL. For information about the Amazon Textract endpoints, see [Amazon Textract endpoints and quotas - AWS General Reference](https://docs.aws.amazon.com/general/latest/gr/textract.html).

- **[Assign the External Named Credential Permission Set to the Automated User](https://help.salesforce.com/s/articleView?id=xcloud.sentiment_insights_assign_named_credential.htm&release=264.0.0&type=5)**  
    Since the Survey Data Mapping for Sentiment Insights executes as an automated user, it's essential to assign the external named credential’s permission set to the automated user.

#### See Also

- [Named Credentials](https://help.salesforce.com/s/articleView?id=xcloud.named_credentials_about.htm&type=5&language=en_US)