---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74db970ac2c161e09893c24bd1b25665a9472bbe849b5536bb6ab46332c55af0
title: Enable Single Sign-On with Marketing Cloud Engagement and the Salesforce Platform
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_single_sign_on_salesforce_platform.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_single_sign_on_salesforce_platform.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e2f1c23109ba9e09e6c5c70e9bdcd316ea3cdd4c9d1d052de914c72b43178c4
description: Unify the login experience for your users by implementing single sign-on (SSO) for Marketing Cloud Engagement and Salesforce Platform applications, such as Data 360, Sales Cloud, and Service Cloud. For example, if your organization uses Data 360 with Marketing Cloud Engagement, you can configure both platforms so that your users log in only one time to use both applications.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Enable Single Sign-On with Marketing Cloud Engagement and the Salesforce Platform

Unify the login experience for your users by implementing single sign-on (SSO) for Marketing Cloud Engagement and Salesforce Platform applications, such as Data 360, Sales Cloud, and Service Cloud. For example, if your organization uses Data 360 with Marketing Cloud Engagement, you can configure both platforms so that your users log in only one time to use both applications.

Implementing SSO can increase the productivity of your users by enabling them to easily switch between Marketing Cloud Engagement and other Salesforce Platform applications without logging in to each application separately. Because your users only have a single password to remember, SSO can reduce IT calls related to lost or forgotten passwords. SSO also provides security benefits for your enterprise. When you use SSO, you can enforce access controls, password strength requirements, and password expiration policies from a single source. You can also disable account access quickly if a password is compromised.

## Configure Your Identity Provider

Marketing Cloud Engagement and the Salesforce Platform are compatible with SSO products from several identity providers (IdPs), including Salesforce, Okta®, OneLogin™, and Microsoft® Entra ID (formerly Azure™ Active Directory).

1. Configure your IdP to connect to Salesforce. The steps for configuring your IdP vary depending on which provider you use. Consult the documentation for your IdP.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_tip.png)
    
    Tip
    
    You can use Salesforce as an IdP. See [Salesforce as a SAML Identity Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_sfdc_idp_saml_parent.htm&language=en_US).
2. During the configuration process, your IdP displays an option to download a metadata file and an authentication certificate. Download these files to your computer.

## Configure SSO in Salesforce

To configure SSO for the Salesforce Platform, load the metadata from your IdP into Salesforce. When you complete that process, create a user with SSO enabled. You can use this user account later to test your configuration.

1. Enable SSO for your Salesforce account. See [Salesforce as a Service Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_sfdc_sp_rp_parent.htm&language=en_US).
2. In Salesforce Setup, in the Quick Find box, enter users, and then select **Users**.
3. Click **Create**.
4. Under Single Sign-On Information, for Federation ID, enter the username that the user logs in with.
    
    The federation ID is usually the user’s email address.
5. Complete the remaining fields, and save the new user account.
6. Log out of Salesforce.

## Configure SSO in Marketing Cloud Engagement

The Marketing Cloud Engagement platform is separate from the Salesforce Platform, so you must enable SSO for it separately and create an SSO user.

1. Enable SSO for your Marketing Cloud Engagement account. See [Enable SAML 2.0 Single Sign-On Authentication](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_enable_saml_task.htm&release=264.0.0&type=5 "To enable single sign-on (SSO), you must have an identity provider, a Security Assertion Markup Language (SAML) key, and a completed Marketing Cloud Engagement service provider configuration.").
2. Sign in to Marketing Cloud Engagement Setup as an admin.
3. In Marketing Cloud Engagement Setup, in the Quick Find box, enter users, and then select **Users**.
4. Click **Create**.
5. Select **Enable SSO**, and then enter the federation ID for the user.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_important.png)
    
    Important The federation ID that you enter must exactly match the federation ID that you provided in Salesforce Setup.
6. Complete the remaining fields, and save the new user account.
7. Log out of Marketing Cloud Engagement.

## Test the SSO Configuration

After you’ve configured both Salesforce and Marketing Cloud Engagement to use SSO, test the process by logging in to both applications.

1. On the login page for your IdP, log in as the user that you configured to use SSO.
2. Verify that the links to log in to Salesforce and Marketing Cloud Engagement work as expected.

After you confirm that SSO works as expected, you’re ready to deploy SSO to the rest of your organization. You can enable SSO for existing users or create users with SSO enabled. For each user, specify the same federation ID in both the Salesforce Platform and in Marketing Cloud Engagement.