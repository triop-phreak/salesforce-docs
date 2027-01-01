---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0eb079e68aa478af2c76426ab8288c05d4a0e9a8b38f18c22fd9ab391db28846
title: Change Single Sign-On Information
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_change_saml.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_change_saml.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f8e15bf6ee4290af81b1687fb580b10590a20cc8dca81d00d0811c42e5c04de
description: When you renew your security certificate or change your identity provider, update the single sign-on (SSO) settings in Marketing Cloud Engagement.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Change Single Sign-On Information

When you renew your security certificate or change your identity provider, update the single sign-on (SSO) settings in Marketing Cloud Engagement.

1. Create a user with administrator-level permissions in your Marketing Cloud Engagement account. Configure the account to use password authentication (not SSO).
2. Reset the password for the new admin user.
3. Log in to the new admin user account.
4. From Setup, go to **Data Management | Key Management**, and select your existing SSO Metadata key.
    
    You can either copy new SAML metadata into the field or use the guided configuration.
5. Click **Save**.
6. Log out of the admin account.
7. Log in to your usual admin account to test the SSO authentication configuration.
    
    If you can log in, your SSO configuration is updated correctly. If you can’t log in, log in using the new admin account that you created. Change the SSO configuration, and test again.
8. After you change the SSO settings, deactivate the admin account that you created, but don’t delete it. You can reactivate the account the next time you update these settings.