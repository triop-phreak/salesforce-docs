---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 786c98dc7f54c4bc25fa2883e33b6855b321aec4825b4191d0da9cccad0cff3d
title: Configure MFA Verification for Marketing Cloud Engagement Logins
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_mfa_enable_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_mfa_enable_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 310c6ad477c0d3d1a9fed8a46522b24e9abb74c786fdd9ec5cafd0040b5ee7dc
description: Configure a multi-factor authentication (MFA) method to provide an additional layer of security for your Marketing Cloud Engagement account. MFA is required for all users and can’t be turned off. The first time you log in to your account, you must register an MFA verification method. On all subsequent logins, you must log in using MFA.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Configure MFA Verification for Marketing Cloud Engagement Logins

Configure a multi-factor authentication (MFA) method to provide an additional layer of security for your Marketing Cloud Engagement account. MFA is required for all users and can’t be turned off. The first time you log in to your account, you must register an MFA verification method. On all subsequent logins, you must log in using MFA.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_important.png)

Important The admin that creates your account must provide a valid email address. To set up MFA, you retrieve a code that Salesforce sends to your email address. If your email address isn’t valid, you can’t retrieve this code.

1. Log in to your Marketing Cloud Engagement account.
2. At the MFA prompt, click **Get Started**. Marketing Cloud Engagement sends a verification code to the email address associated with your account.
3. Paste the code from the email into the field, and then click **Verify**.
4. Select an authentication method to use.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note
    
    Standard users can select any MFA method, but admins must select a phishing-resistant MFA (PR-MFA) method.
5. Save your changes.

#### See Also

- [Manage Your MFA Verification Methods for Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_mfa_manage.htm&release=264.0.0&type=5 "Follow these steps to manage the multi-factor authentication (MFA) verification methods for Marketing Cloud Engagement.")