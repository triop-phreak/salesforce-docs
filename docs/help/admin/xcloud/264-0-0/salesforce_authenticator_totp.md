---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1ec7913f1ee3b390479f31cf52d9840dd895e1741619f42cc70f41cad4f7f9f
title: Use Salesforce Authenticator with Your Other Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_authenticator_totp.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_totp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21f1d182c48d8e258bf1f7e7b1da749f3e4896579144e0a6e1fb5a9be3de930e
description: You can use the Salesforce Authenticator mobile app to log in to your other online accounts. For example, use Salesforce Authenticator to add an extra layer of security when you log in to your Facebook account. When you use the app with your other accounts, you verify your identity by entering 6-digit time-based one-time passwords (TOTPs). You can use Salesforce Authenticator with any service that supports multi-factor authentication (MFA) with TOTPs.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Use Salesforce Authenticator with Your Other Accounts

You can use the Salesforce Authenticator mobile app to log in to your other online accounts. For example, use Salesforce Authenticator to add an extra layer of security when you log in to your Facebook account. When you use the app with your other accounts, you verify your identity by entering 6-digit time-based one-time passwords (TOTPs). You can use Salesforce Authenticator with any service that supports multi-factor authentication (MFA) with TOTPs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce Authenticator setup available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Multi-factor authentication with Salesforce Authenticator available in: all editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_important.png)

Important Before you can use the app to log in, configure your desired account for MFA and connect the account to Salesforce Authenticator. This process varies depending on the service you're using. Refer to your desired service's instructions for configuring MFA and connecting an authenticator app. If your service uses QR codes to connect accounts for MFA, Salesforce Authenticator can scan them.

Connected Accounts that use TOTPs don't include the Einstein icon on the homepage.

After you connect your account to Salesforce Authenticator, follow these steps to verify your identity with MFA.

1. Log in to your desired account.
    
    The service prompts you to enter a verification code.
2. On your mobile device, open the Salesforce Authenticator app.
    
    Your Connected Accounts are listed in the app. Each account has its own 6-digit verification code.
3. Note the verification code for the account that you want to access.
    
    Each verification code expires after 30 seconds.
4. In your browser window for the account you're logging in to, enter the 6-digit verification code.
    
    You're logged in to your account.