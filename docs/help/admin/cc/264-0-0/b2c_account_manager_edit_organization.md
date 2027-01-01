---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e73036d165c45689e40073c194c5f6b7b9695106f6a836865e2a0ea565fe92d0
title: Edit an Organization in Account Manager for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_edit_organization.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_edit_organization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2607f2995baf10a9c627eb41b8bb51b8a0b5e12bea7ce9cd231aec7c6d0f574c
description: As an account administrator, edit an organization to set its password policy, identity federation with Salesforce, and the multifactor authentication (MFA) verification methods available to its users.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Edit an Organization in Account Manager for B2C Commerce

As an account administrator, edit an organization to set its password policy, identity federation with Salesforce, and the multifactor authentication (MFA) verification methods available to its users.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

MFA is required for all Account Manager users to improve security and reduce the risk of unauthorized access and account compromise.

In addition to the password policy settings, local user passwords must include three of the following: a number, a symbol, a lowercase letter, or an uppercase letter. After six failed login attempts, the account is locked for 30 minutes.

1. Log in to Account Manager.
    
    See [Log In to Account Manager in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_login.htm&release=264.0.0&type=5 "Log in to Account Manager with single sign-on (SSO) or with your username.").
2. Click **Organization**.
3. Click the organization you want to edit.
    
    The organization detail page opens.
4. In the **Organization Name** field, modify the name.
5. (Optional) Contact users. See [Select Security Notification Contacts in Account Manager](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_maintain_security_contact_email.htm&release=264.0.0&type=5 "Select up to five contact users to receive security email alerts about changes in B2C Commerce Account Manager.").
6. (Optional) In the **Password Policy** section, set the values for the following fields:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d198141e108-option" id="d198141e112"><strong class="uicontrol">Minimum Password Length</strong></th><td style="vertical-align:top;" headers="d198141e108-desc d198141e112">Specifies the minimum length allowed for passwords. In general, the longer the password, the more secure it is.</td></tr><tr class=""><th style="vertical-align:top;" headers="d198141e108-option" id="d198141e122"><strong class="uicontrol">Length of Password History</strong></th><td style="vertical-align:top;" headers="d198141e108-desc d198141e122">Specifies the length of the password history. Passwords that have been used already aren't allowed, and the password history determines how many past passwords Account Manager remembers.</td></tr><tr class=""><th style="vertical-align:top;" headers="d198141e108-option" id="d198141e132"><strong class="uicontrol">Days Until Password Expires</strong></th><td style="vertical-align:top;" headers="d198141e108-desc d198141e132">Specifies how long passwords are retained before they expire and require a reset.</td></tr></tbody></table>
    
    This password policy applies only to local users in Account Manager. It doesn't apply to single sign-on users.
7. (Optional) Configure **Automatically Disable Inactive Users**, and select the number of days before a user is disabled. The default is 90 days.
    
    As of Account Manager version 3.1, this setting is on by default. When you change the activated or deactivated settings, or the days before deletion settings, Account Manager sends an email notification to the address listed for **Contact Users**. The email is sent 10 days and 1 day before their account is deactivated. To keep an account active, users can log in to any B2C Commerce application.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note Account Manager purges users who stay in the Disabled state for 180 days.
8. (Optional) Under Identity Federation with Salesforce Identity, set identity federation and the `My Domain` subdomain of your Salesforce org. See [Configure Account Manager for Identity Federation in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_configure_account_manager_for_identity_federation.htm&release=264.0.0&type=5 "With identity federation, users access multiple applications or systems with a single set of credentials. When you combine identity federation with a Salesforce My Domain, users can link their Salesforce Identity credentials, or third-party Identity and Access Management (IAM) credentials through Salesforce Identity, with Account Manager.").
9. In the **MFA Verification Method Settings** section, define which multifactor authentication methods your users can choose: Salesforce Authenticator, time-based one-time password (TOTP) authenticator apps, or Fast Identity Online (FIDO) U2F/WebAuthn (FIDO2) compatible security keys.
10. Click **Save**.