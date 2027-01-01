---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d43fa7ea5f578ba4f0b7e9e66a659bf901b674f13df443aa4194b0b859faf065
title: Turn On Salesforce Voice with Amazon Connect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_setup_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_setup_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7599235fdc96636482f7dc83ca04e388d3cb778f259a5bb9e8f2cf319ac89a5a
description: When you turn on Salesforce Voice with Amazon Connect (formerly Service Cloud Voice with Amazon Connect), Salesforce creates an Amazon Web Services (AWS) account that’s used to create your Amazon Connect instance.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Turn On Salesforce Voice with Amazon Connect

When you turn on Salesforce Voice with Amazon Connect (formerly Service Cloud Voice with Amazon Connect), Salesforce creates an Amazon Web Services (AWS) account that’s used to create your Amazon Connect instance.

### Required Editions

This article applies to:

- Salesforce Voice with Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

1. In Salesforce, from Setup, enter Amazon Setup in the Quick Find box, then select **Amazon Setup**.
2. Select **Turn On Salesforce Voice**.
3. Enter the root email address two times.
    
    Salesforce uses this email address to create the root user in your Amazon Web Services subaccount. The root email address must be unique and can’t be used with another AWS service. Write down this email address because you need it later to configure your Amazon Connect instance. 
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_important.png)
    
    Important The configuration and security of the Amazon Web Services subaccount and the Amazon Connect instance is the customer’s responsibility.
    
    For details, see [AWS Account Root User](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_root-user.html). To access Amazon Web Services documentation, go to [https://docs.aws.amazon.com](https://docs.aws.amazon.com).
4. Click **Turn On Voice**.
    
    It can take a while for Voice to turn on. To see whether the process is completed, refresh the Amazon Setup page. If an error occurs, contact Salesforce Customer Support. Trying to turn on Voice again can cause Salesforce Voice to be in an inconsistent state.
    
    After Voice is turned on, you receive two emails. When the Amazon Web Services account is enabled, AWS sends an email to the root user email address to notify you. Salesforce sends an email to notify the Salesforce admin that Voice is turned on.
5. If needed, you can reset your email address or password for the AWS root user.
6. Sign in to your AWS Management console using your root email address and new password.

Create IAM users with admin privileges in the AWS account as a secure alternative for logging into AWS, in case of MFA issues with the root credentials. For details, see [Create an IAM User in your AWS Account](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_users_create.html).

To increase security on the root user account, enable multi-factor authentication (MFA) on the account.

#### See Also

- [_Amazon Documentation_: Update the AWS Account Name, Email Address, or Password for the Root User](https://docs.aws.amazon.com/accounts/latest/reference/manage-acct-update-root-user.html)
- [_Amazon Documentation_: Enable MFA on the AWS Account Root User](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_root-user.html#id_root-user_manage_mfa)