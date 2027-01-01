---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15f7a5e329ecdfbe3ef2ef2523f752498eb55698014dae1fda868fc9b11b8eac
title: Create an AWS Account and Assign Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/form_reader_amazon_account_named_credential.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.form_reader_amazon_account_named_credential.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f89283c3c8a7fdf87f01f7a4fdf31c6a989cb7edad291dbec3754b5a153977e6
description: Create an AWS account for Intelligent Form Reader and assign the required permissions.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create an AWS Account and Assign Permissions

Create an AWS account for Intelligent Form Reader and assign the required permissions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Financial Services Cloud, Health Cloud, and Public Sector Solutions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Intelligent Form Reader is available for an additional cost with the Intelligent Form Reader add-on license.</td></tr></tbody></table>

For Intelligent Form Reader to function properly, create an AWS account even if you have an existing account.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-intelligent_form_reader-264-0-0-production-enus/e3a66ad3-8063-49f7-aeb0-ccf26da680db/images/icon_important.png)

Important The AWS account is charged for any AWS services that are used based on the pricing agreements between your organization and AWS.

1. Create an AWS account.
2. Create an IAM user in your AWS account.
3. Add the Amazon Textract permissions to the IAM User.