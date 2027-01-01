---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d77329f2a669a41e40d05701eb97ebe4e5a9a768fd129c6bbb37e4ec74d9baa
title: Implement Embedded Login
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/external_identity_login_all_steps.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.external_identity_login_all_steps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fcd0511ed19d80e28d1d416449c69086b53a28a33b050c4101cc080a9fdadb0c
description: Let’s add Embedded Login to a web page on your website. To do so, follow the steps outlined here.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Implement Embedded Login

Let’s add Embedded Login to a web page on your website. To do so, follow the steps outlined here.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_warning.png)

Warning In Summer ’24, Salesforce made Embedded Login disabled by default. We recommend that you use the [web server flow](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_web_server_flow.htm&type=5&language=en_US), the [user-agent flow](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_user_agent_flow.htm&type=5&language=en_US), or another redirect-based OAuth 2.0 flow instead of Embedded Login.

Embedded Login relies on third-party cookies, which are blocked or restricted in most browsers. And Embedded Login works only on Google Chrome and only as long as third-party cookies are allowed there by default.

- **[Prerequisites: Configure Your Experience Cloud Site and Website](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_login_prereqs.htm&release=264.0.0&type=5)**  
    Before you implement Embedded Login, you need an Experience Cloud site and your own website.
- **[Step 1: Enable Resource Sharing Across Domains](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_login_step_1.htm&release=264.0.0&type=5)**  
    Embedded Login entails making web requests outside the website boundaries, but for security reasons, web requests are restricted to the current domain. To enable a website to share resources beyond its boundaries, the Salesforce admin adds trusted website domains to Salesforce’s Cross-Origin Resource Sharing (CORS) allowlist. CORS is an industry standard that enables web browsers to make requests from origins other than their own.
- **[Step 2: Create the Embedded Login External Client App](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_login_step_2.htm&release=264.0.0&type=5)**  
    From your Salesforce community, create an Embedded Login external client app to connect your community with your website. The external client app handles communication between your web page and the Salesforce back end.
- **[Step 3: Enable Embedded Login on a Web Page](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_login_step_3.htm&release=264.0.0&type=5)**  
    On the web page where you want to add login capabilities, enter Embedded Login meta tags inside the `<head>` HTML element at the top of the page.
- **[Step 4: Write Login and Logout Functions](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_login_step_4.htm&release=264.0.0&type=5)**  
    On the web page, provide a login and optional logout JavaScript function in the body to handle `onLogin` and `onLogout` events. With these functions, you determine what happens when users log in and out successfully. You have full control over what happens.
- **[Step 5: Handle the Embedded Login Callback](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_login_step_5.htm&release=264.0.0&type=5)**  
    When a user logs in to a website, the Embedded Login callback URL receives the access token and uses it to retrieve user information. Both the access token and user information can be stored to local storage. Depending on your implementation, you can create a callback to handle the response on either the website (client) or the server.