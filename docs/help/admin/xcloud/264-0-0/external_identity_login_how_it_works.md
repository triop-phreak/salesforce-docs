---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b2c1efb18d394d7f0a3ad86ef3714d52861c09a36dd0e30b369de913c214ee6
title: How to Implement Embedded Login
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/external_identity_login_how_it_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.external_identity_login_how_it_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a44f22e8b650b9b60c5359ed1009514bfa27be355726d63bbd347491b6fd65d
description: Adding Embedded Login to a web page requires coordination between the Salesforce admin who manages the Experience Cloud site and the web developer who builds the web page.
products:
  - Security
  - Cross Cloud
release: "264"
---
# How to Implement Embedded Login

Adding Embedded Login to a web page requires coordination between the Salesforce admin who manages the Experience Cloud site and the web developer who builds the web page.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_warning.png)

Warning In Summer ’24, Salesforce made Embedded Login disabled by default. We recommend that you use the [web server flow](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_web_server_flow.htm&type=5&language=en_US), the [user-agent flow](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_user_agent_flow.htm&type=5&language=en_US), or another redirect-based OAuth 2.0 flow instead of Embedded Login.

Embedded Login relies on third-party cookies, which are blocked or restricted in most browsers. And Embedded Login works only on Google Chrome and only as long as third-party cookies are allowed there by default.

![Overview of the Embedded Login process](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/identity/images/external_identity_who_does_what_process_diagram.jpg)

## Who Does What

- The Salesforce admin:
    - Configures the authentication providers, creates a site, applies a login page type, and brands the login page (1).
    - Adds the website domain to the Cross Origin Resource Sharing (CORS) allowlist (1).
    - Creates an Embedded Login connected app. The connected app handles the interaction between Salesforce and the website (2).
- The web developer:
    - Adds Embedded Login meta tags to the web page to display the login form (3).
    - Supplies JavaScript functions and the `onlogin` and `onlogout` specifications to determine what happens when the user logs in and out. The logout function is optional. (4).
    - Adds the connected app’s callback URL to handle the authorization response, specifying specific meta tags (5).

The result is a web page with login capabilities (6).

## What’s Happening Behind the Scenes

- When a user clicks the Log In button and enters credentials in the login form, Salesforce authenticates the user. Then Salesforce checks the connected app to determine the permissions to grant with the access token.
- Salesforce sends the access token with its associated permissions and custom attributes to the callback URL.
- The callback URL uses the access token and permissions to determine what data the user can access. It also pulls the user’s information from Salesforce and caches it locally.
- The `onlogin` function determines which information to display to the user.
- If the website requires ongoing interaction with Salesforce after authentication and authorization, the connected app maintains a connection between the web page and the Salesforce site.