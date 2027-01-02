---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e0695bd5aa7ffb1c979b38a336ec7ee9e5c6eb6ee508ce0801be1a9919889d24
title: External Client Apps and Connected Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/connected-apps.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/connected-apps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af7e3ef164a51e7425609898e6311c161ea3a24d5f5d1948b787aa1eeb8b3da9
products:
  - Mobile App
---
# External Client Apps and Connected Apps

An external client app or connected app integrates an application with Salesforce using APIs. External client apps and connected apps use standard SAML and OAuth protocols to authenticate, provide single sign-on, and provide tokens for use with Salesforce APIs. In addition to standard OAuth capabilities, external client apps and connected apps allow Salesforce admins to set various security policies and have explicit control over who can use the corresponding apps. External client apps are the new generation, designed to improve security and solve packaging and distribution issues that affect connected apps.

**note:** Connected apps creation is restricted as of Spring ‘26. You can continue to use existing connected apps during and after Spring ‘26. However, we recommend using [external client apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm) instead. If you must continue creating connected apps, contact Salesforce Support. See [New connected apps can no longer be created in Spring ‘26](https://help.salesforce.com/s/articleView?id=005228017&type=1) for more details.

Here’s a general list of information that you provide when you create an external client app or connected app.

- Name, description, logo, and contact information
- URL where Salesforce can locate the app for authorization or identification
- Authorization protocol: OAuth, SAML, or both
- IP ranges from where users can log in to the external client app or connected app (optional)
- Information about mobile policies that the external client app or connected app can enforce (optional)

On the most basic level, Salesforce Mobile SDK apps use external client apps or connected apps to access Salesforce OAuth services, which enable access to Salesforce REST APIs.
