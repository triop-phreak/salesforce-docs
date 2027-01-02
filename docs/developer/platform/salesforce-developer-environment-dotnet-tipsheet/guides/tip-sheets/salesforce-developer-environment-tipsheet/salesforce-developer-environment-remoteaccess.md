---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e36391b9b3689971b3d94f9423c76a5f8583bc2b7916a46609508c752e1c8484
title: Setting Up External Client App Access (REST-Based APIs)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-developer-environment-dotnet-tipsheet/guides/tip-sheets/salesforce-developer-environment-tipsheet/salesforce-developer-environment-remoteaccess.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-developer-environment-tipsheet/guide/salesforce-developer-environment-remoteaccess.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2cb10b79f409c6fc09e416dc1dae1e91ad4babe2f13140f80fb29e1ccbcdf666
products:
  - Salesforce Platform
---

# Setting Up External Client App Access (REST-Based APIs)

Because Salesforce REST APIs use OAuth authentication, create an external client app to integrate your application with Salesforce.

An external client app integrates an application with Salesforce using APIs. External client apps use standard SAML and OAuth protocols to authenticate, provide single sign-on, and provide tokens for use with Salesforce APIs. In addition to standard OAuth capabilities, exernal client apps allow Salesforce admins to set various security policies and have explicit control over who can use the corresponding apps.

Specify basic information about your app. See [Configure Basic Connected App Settings ](https://help.salesforce.com/articleView?id=connected_app_create_basics.htm)in *Salesforce Help*.

Next, provide OAuth settings. See [Enable OAuth Settings for API Integration](https://help.salesforce.com/s/articleView?id=xcloud.external_integrations.htm) in *Salesforce Help*.

For more information, see [Create a Connected App](https://help.salesforce.com/articleView?id=connected_app_create.htm) in *Salesforce Help*.

