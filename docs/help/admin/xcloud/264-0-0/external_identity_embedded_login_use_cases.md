---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b8c75e937ca9078cea3bf580dcf55829f6b085b676bb6fe4d591d1c0dc244ce
title: Embedded Login
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/external_identity_embedded_login_use_cases.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.external_identity_embedded_login_use_cases.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9075bb7a0ff98e488f6a13731cdca392fb9e5917c975c18bbdd7411307a3b00f
description: With Salesforce Identity Embedded Login, you can integrate Salesforce login capabilities into your own external website. When customers access your external website, they see a login form that prompts them to enter a username and password. Depending on the use case, you can use Embedded Login as a single sign-on (SSO) alternative for your external webpages. Or use Embedded Login to add a layer of authentication to purchases by requiring customers to log in first.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Embedded Login

With Salesforce Identity Embedded Login, you can integrate Salesforce login capabilities into your own external website. When customers access your external website, they see a login form that prompts them to enter a username and password. Depending on the use case, you can use Embedded Login as a single sign-on (SSO) alternative for your external webpages. Or use Embedded Login to add a layer of authentication to purchases by requiring customers to log in first.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_warning.png)

Warning In Summer ’24, Salesforce made Embedded Login disabled by default. We recommend that you use the [web server flow](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_web_server_flow.htm&type=5&language=en_US), the [user-agent flow](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_user_agent_flow.htm&type=5&language=en_US), or another redirect-based OAuth 2.0 flow instead of Embedded Login.

Embedded Login relies on third-party cookies, which are blocked or restricted in most browsers. And Embedded Login works only on Google Chrome and only as long as third-party cookies are allowed there by default.

Configure embedded login for these use cases.

## Require Authentication to Access Your Site

If your external website doesn’t support SSO, use embedded login to require customers to log in before accessing your external website. For example, when customers visit your external website, they see a login button embedded on the webpage. The customer enters their Salesforce credentials in the login form. Salesforce authenticates them, allowing them to access your webpage.

## Require Authentication for Purchases

Similarly, you can use embedded login to add a login button to the page with your shopping cart. Customers are then required to authenticate before they can make a purchase. For example, they add items to their shopping cart. Before they make a purchase, they enter a username and password, adding a layer of authentication to your external shop.

- **[Embedded Login in Action](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_login_in_action.htm&release=264.0.0&type=5)**  
    Let’s see what website visitors experience when you add login capabilities to a web page with Embedded Login.
- **[How to Implement Embedded Login](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_login_how_it_works.htm&release=264.0.0&type=5)**  
    Adding Embedded Login to a web page requires coordination between the Salesforce admin who manages the Experience Cloud site and the web developer who builds the web page.
- **[Implement Embedded Login](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_login_all_steps.htm&release=264.0.0&type=5)**  
    Let’s add Embedded Login to a web page on your website. To do so, follow the steps outlined here.
- **[Embedded Login Advanced Features](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_login_advanced_topics.htm&release=264.0.0&type=5)**  
    Embedded Login takes care of authenticating users so that you can add login capabilities to a web page without worrying about the details. You can also take advantage of the advanced features that Salesforce offers.
- **[Embedded Login Considerations](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_login_considerations.htm&release=264.0.0&type=5)**  
    When implementing Embedded Login, be aware of these considerations.
- **[Embedded Login Meta Tag Reference](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_login_reference.htm&release=264.0.0&type=5)**  
    You use these Embedded Login meta tags when adding login capabilities to your website.