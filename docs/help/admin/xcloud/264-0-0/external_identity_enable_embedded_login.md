---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37e45c441fe37c91315477341ea129989ad3b4a98a85dff7d04518ff5930506b
title: Enable Embedded Login
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/external_identity_enable_embedded_login.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.external_identity_enable_embedded_login.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39679a9dfef800e33eba5ec4c7f83cca86443bb6982988d2d18fadc9e71f8150
description: Embedded Login is disabled by default on all new sites. To use Embedded Login, enable the option on your Experience Cloud site.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Enable Embedded Login

Embedded Login is disabled by default on all new sites. To use Embedded Login, enable the option on your Experience Cloud site.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_warning.png)

Warning In Summer ’24, Salesforce made Embedded Login disabled by default. We recommend that you use the [web server flow](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_web_server_flow.htm&type=5&language=en_US), the [user-agent flow](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_user_agent_flow.htm&type=5&language=en_US), or another redirect-based OAuth 2.0 flow instead of Embedded Login.

Embedded Login relies on third-party cookies, which are blocked or restricted in most browsers. And Embedded Login works only on Google Chrome and only as long as third-party cookies are allowed there by default.

1. From Setup, in the Quick Find box, enter Digital Experienceas, and then select **All sites**.
2. From the Digital Experiences picklist for the site, select **Workspaces**.
3. Click the Administration tile, and then select **Login & Registration**.
4. In the Embedded Login section, select **Allow embedded login on your Experience Cloud site**.