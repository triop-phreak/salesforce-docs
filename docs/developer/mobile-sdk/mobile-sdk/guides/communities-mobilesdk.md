---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f6e1a65373a06e2ab52d158fdbc8f7cdf63d0c6967c42850c8d0c2b78dea117
title: Experience Cloud Sites and Mobile SDK Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/communities-mobilesdk.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/communities-mobilesdk.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d777209fd8e78fc285c0a1607cecc1ffcfb7e8115fc819056d36482dec3fc1c
products:
  - Mobile App
---
# Experience Cloud Sites and Mobile SDK Apps

To enable Experience Cloud site members to log into your Mobile SDK app, set the appropriate permissions in Salesforce, and change your app’s login server configuration to recognize your site URL.

With Experience Cloud sites, members that you designate can use your Mobile SDK app to access Salesforce. You define your own Experience Cloud site login endpoint, and Salesforce builds a branded site login page according to your specifications. It also lets you choose authentication providers and SAML identity providers from a list of popular choices.

Experience Cloud site membership is determined by profiles and permission sets. To enable site members to use your Mobile SDK app, configure the following:

- Make sure that each Experience Cloud site member has the API Enabled permission. You can set this permission through profiles or permission sets.
- Configure your Experience Cloud site to include your API-enabled profiles and permission sets.
- Configure your Mobile SDK app to use your Experience Cloud site’s login endpoint.

In addition to these high-level steps, you must take the necessary steps to configure your users properly. [Example: Configure an Experience Cloud Site For Mobile SDK App Access](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/communities-tutorial.md) walks you through the Experience Cloud site configuration process for Mobile SDK apps. For the full documentation of Experience Cloud sites, see the Salesforce Help.

**note:** Experience Cloud site login is supported for native and hybrid local Mobile SDK apps on iOS and Android. It is not currently supported for hybrid remote apps using Visualforce.
