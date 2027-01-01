---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0fb21cdd97ad85c3c800dc03c6fd895c0830adca9738ee5108ff8dcad932e6d5
title: CMS Channels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/cms_channel_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.cms_channel_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20803bdddd72f729e727a87c79305b4510f2ed617f93af81e69a2056a01fd983
description: CMS channels deliver published content from your CMS workspaces to an audience. Create a CMS channel, and then associate that channel with a CMS workspace. Channels can correspond to publishing endpoints such as a website or email message. Or create custom endpoint integration with third-party sites by using Salesforce headless APIs.
products:
  - Salesforce CMS
  - Cross Cloud
release: "264"
---
# CMS Channels

CMS channels deliver published content from your CMS workspaces to an audience. Create a CMS channel, and then associate that channel with a CMS workspace. Channels can correspond to publishing endpoints such as a website or email message. Or create custom endpoint integration with third-party sites by using Salesforce headless APIs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

In the Digital Experiences app, you create channels and add those channels to CMS workspaces. Salesforce supports unlimited Experience Cloud site channels and up to 300 other channels. To view all CMS Channels on the CMS Channels tab, click the down arrow on the tab menu ![down arrow image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/communities_managed_content/images/cms_down_arrow.png) (1), and select **CMS Channels** (2).

![The Digital Experience Home tab is highlighted. First select the down arrow to show the menu, then select CMS Channels.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/communities_managed_content/images/cms_channels_tab.png)

## Decide on a Connection Type

All CMS channels have a connection type. The connection type determines which audience can access the CMS content delivered in the channel. When you create a CMS channel in the Digital Experiences app, choose from public, restricted, or the B2C Commerce Page Designer connection types. When you create a CMS channel outside of the app, the connection types can be Experience Cloud sites, Account Engagement emails (which are public connections), or external channels.

To publish content intended for a public audience or to connect content to custom apps, create a public connection type. Public connections are ideal for marketing emails, websites, and custom apps. Only public channels can have an assigned domain.

Serve public channel content with high-performance delivery when you use a content delivery network (CDN), which you can configure in Salesforce Setup. You can assign a CDN to a public channel from within the Digital Experiences app. An easy way to get started is to use Salesforce’s CDN for Digital Experiences and a default domain hosted by our CDN partner (requires a [custom domain](https://help.salesforce.com/s/articleView?id=domain_mgmt.htm&language=en_US)). Or use a CDN of your choice to deliver Salesforce CMS content to your Experience Cloud site. Then, edit the channel to configure the domain.

To publish content intended for specific users such as an employee intranet, partner portal, Lightning app, or connected Salesforce app, create a restricted channel. Define a permission set and apply it to the restricted channel for the users that you want to access the content through APIs. You can’t serve restricted channel content from a CDN.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/images/icon_note.png)

Note As of Spring ’25, all public and restricted channels are enhanced channels by default. When you create an enhanced channel, you can use non-enhanced [CMS Managed Content Resources](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_managed_content_resources.htm) to get content from enhanced CMS workspaces and to enable search. Enable the setting Use non-enhanced APIs.

Keep in mind that these Managed Content resources (non-enhanced APIs) can’t retrieve all available content types from enhanced CMS workspaces, including:

- Content types installed from packages
- Complex custom content types that use enhanced CMS features, such as repeatable or block elements
- Block-based content types in Marketing workspaces, such as emails or landing pages

If you’re already using [Enhanced CMS Workspaces Resources](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_managed_content_enhanced_resources.htm), it’s not necessary or recommended to enable the non-enhanced APIs setting. If you enable this setting for enhanced channels that use enhanced APIs, there’s a small performance impact.

If you have a public or restricted channel that was non-enhanced before Spring ’25, that channel already has the Use non-enhanced APIs setting enabled.

## Create a Public Channel for Orgs Hosted on Hyperforce

To deliver content with high performance and low latency, orgs hosted on Hyperforce can use the Dedicated Content Delivery setting. This setting is on by default for all new public channels in an enhanced CMS workspace.

To enable Dedicated Content Delivery for existing public channels on Hyperforce, edit the channel settings. When you enable this setting, newly published content is served through Hyperforce. Existing published content is served through Hyperforce when it’s next published.

## Create a Commerce Cloud Channel

To develop rich, content-driven shopping experiences for your customers by using your Salesforce CMS content and the B2C commerce page designer, create a Commerce Cloud channel.

To establish a trust relationship between Salesforce CMS and your B2C Commerce instance, contact Salesforce Customer Support or your success manager. To use your CMS content in the B2C Commerce Page Designer, your Business Manager admin must configure the connected Commerce Cloud instance in the Business Manager.

## Create an Experience Cloud Site Channel

You can create a site connection by adding the site channel to your CMS workspace. First [create an Experience Cloud site](https://help.salesforce.com/s/articleView?id=networks_creating.htm&language=en_US), then add the Experience Cloud site channel to a CMS workspace. When you publish content from a CMS workspace to an Aura or LWR Experience Cloud site channel, the content is automatically available to use in Experience Builder. To curate, organize, and publish content from a CMS workspace to Aura and LWR sites use the Digital Experiences app. When you create an Experience Builder site, make sure that it’s based on the most up-to-date Lightning template.

You can use Salesforce CMS content in sites created with all Experience Builder templates. To publish content to enhanced LWR sites with the Microsite or Build Your Own (LWR) templates, use an enhanced CMS workspace. Control user access to published content with the site settings.

Publish content to Aura site channels from CMS workspaces. To publish to Aura sites from an enhanced CMS workspace, make sure that non-enhanced APIs are enabled. This setting is enabled by default for Aura site channels as of Spring ’25.

To share and organize Salesforce CMS content with the B2B Commerce managed package or in other Salesforce Tabs + Visualforce sites, use the API. See the [Connect REST API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_managed_content_delivery.htm) and [Apex Reference Guide](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_ConnectAPI_ManagedContent_static_methods.htm#apex_ConnectAPI_ManagedContent_static_methods).

## Create an Account Engagement Email Channel

To share Salesforce CMS content with your Account Engagement email design materials, create a public connection type and use Salesforce’s CDN for Digital Experiences as the domain for that CMS channel. See the [Configure Salesforce CMS for Account Engagement Email](https://help.salesforce.com/articleView?id=pardot_eilex_setup_cms.htm&language=en_US) help.

## Create an External Channel

Deliver your Salesforce CMS content across all the places your customers consume it. Use our headless APIs to connect to external third-party sites. See the [Connect REST API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_managed_content_delivery.htm) and the [Apex Reference Guide](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_ConnectAPI_ManagedContent_static_methods.htm#apex_ConnectAPI_ManagedContent_static_methods).

- **[Create and Manage CMS Channels](https://help.salesforce.com/s/articleView?id=xcloud.cms_channel_create.htm&release=264.0.0&type=5)**  
    To deliver content from Salesforce CMS workspaces to your audience, create a CMS channel in the Digital Experience app. Select a channel type, and configure the channel’s settings, depending on your use case. Edit channel settings at any time, and when you no longer need the channel, you can delete it from your org.
- **[Configure the Salesforce CDN for Salesforce CMS](https://help.salesforce.com/s/articleView?id=xcloud.cms_channel_enable_cdn.htm&release=264.0.0&type=5)**  
    Use the Salesforce content delivery network (CDN) to serve Salesforce CMS content on your sites, send enhanced emails, and serve custom applications. Set a cache duration for CMS content served in Salesforce CDN channels and configure a domain that links content from your public channel to the CDN.
- **[Preview Salesforce CMS Content on Your Site](https://help.salesforce.com/s/articleView?id=xcloud.cms_preview_content.htm&release=264.0.0&type=5)**  
    See how your CMS content looks on your Aura, LWR, or enhanced LWR site on a desktop or mobile device. You can preview image, document, news, or custom content types in any status on site channels connected to the CMS workspace.
- **[Collections in Enhanced CMS Workspaces](https://help.salesforce.com/s/articleView?id=xcloud.cms_content_collections.htm&release=264.0.0&type=5)**  
    A collection is a set of CMS content items. Collections keep content items grouped and ready to use in your channels. You can create collections right from your enhanced CMS workspace.
- **[Enable Search for Content in CMS Channels](https://help.salesforce.com/s/articleView?id=xcloud.community_managed_content_search_content.htm&release=264.0.0&type=5)**  
    Make finding CMS content easier for your users. Configure search within all your channels, including Experience Cloud sites, Commerce Cloud, Marketing Cloud Engagement, Heroku, LEX apps, and more.

#### See Also

- [Serve Your Experience Cloud Site with the Salesforce Content Delivery Network (CDN)](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt_salesforce_cdn.htm&type=5&language=en_US)
- [The Build Your Own Template (LWR)](https://help.salesforce.com/s/articleView?id=experience.rss_build_your_own_lwr.htm&type=5&language=en_US)
- [_LWR Sites for Experience Cloud:_ Create an LWR Site](https://developer.salesforce.com/docs/atlas.en-us.exp_cloud_lwr.meta/exp_cloud_lwr/get_started_create.htm)