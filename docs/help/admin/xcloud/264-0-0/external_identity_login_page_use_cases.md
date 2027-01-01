---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9ebb1cc1f0f0b926cefeea8212012afa74c5305754010f93002039289884802
title: Customize Login, Logout, and Password Management Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/external_identity_login_page_use_cases.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.external_identity_login_page_use_cases.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0910e93331d6506f7d02f320f89932efcf9ee829cd12ab1e4a1714aab56c3f3
description: Control the look and behavior of the pages users see when they log in to your site. Depending on the type of login page, you can further customize it with Experience Builder, Apex, and Visualforce. You can also customize the pages users see when they log out and when they manage their passwords, including Reset Password and Forgot Password Pages.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Customize Login, Logout, and Password Management Pages

Control the look and behavior of the pages users see when they log in to your site. Depending on the type of login page, you can further customize it with Experience Builder, Apex, and Visualforce. You can also customize the pages users see when they log out and when they manage their passwords, including Reset Password and Forgot Password Pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- **[Login Page Types](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_login_discovery_login_types.htm&release=264.0.0&type=5)**  
    When you create an Experience Cloud site with a template, Salesforce takes care of the login process. You can choose from a few login page types to control the login experience for your site.
- **[Configure Your Login Page](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_login_pages_configure.htm&release=264.0.0&type=5)**  
    After you decide which login page you want to set up, configure your login page in the Administration workspace.
- **[Create a Custom Login Page in Visualforce](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_custom_login_page_login.htm&release=264.0.0&type=5)**  
    Create your custom login page in Visualforce, and associate it with your site from the Login & Registration page of the Administration workspace. You can also create custom Visualforce pages for password, forgot password, and self-registration. You can add these login pages to your Experience Cloud site regardless of the template you used to create the site.
- **[Extend Salesforce Customer Identity Sessions](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_manage_extend_sessions.htm&release=264.0.0&type=5)**  
    Make it easy for your customers and partners to stay in your site with longer sessions and fewer logins. Allow users to remain logged in even after they close their browser. And keep them logged in for up to seven days of inactivity. To extend sessions, modify the use profile for the customers and partners in your site. You can also add more security when customers or partners log in by enabling device activation.