---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d1f1b42997b9f936c2c7b470a1884ed226ed1bcd4430dc9d9d8fd1ebafaed25
title: Update AWS Primary Phone Number
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_update_aws_phone.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_update_aws_phone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8d99747138f3fdc3af092cd41699405f8350e2c3322200f9a61207912a213b1
description: Update your primary phone number by directly logging in to the AWS console as a root user.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Update AWS Primary Phone Number

Update your primary phone number by directly logging in to the AWS console as a root user.

### Required Editions

This article applies to:

- Salesforce Voice with Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

1. In the AWS console, log in as a root user.
2. Choose your account name or number from the interface in the upper right corner of the console, and then click **Account**.
3. Scroll down to the **Contact Information** section, and select **Edit** to update the primary phone number.

If the phone number update fails, log a support ticket with Salesforce Customer Support.

If the AWS account is inaccessible and you can’t log in, use the Connect APIs to update the primary phone number as described in [Update Inaccessible Account Phone Number](https://help.salesforce.com/s/articleView?id=service.voice_update_inaccess_phone.htm&release=264.0.0&type=5 "If the AWS account is inaccessible and you can’t log in, use the Connect APIs to update the primary phone number of the AWS sub-account.").

- **[Update Inaccessible Account Phone Number](https://help.salesforce.com/s/articleView?id=service.voice_update_inaccess_phone.htm&release=264.0.0&type=5)**  
    If the AWS account is inaccessible and you can’t log in, use the Connect APIs to update the primary phone number of the AWS sub-account.