---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11c8c17efa880477067c7c3e6feb2924fb07272188721b93f92b23a76a7fb898
title: Add Salesforce CMS Content to Your Experience Builder Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_cms_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_cms_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d7fa4bf6ca810e3dae9267385c87ddeec4368e2357dc0d3d4d8c2d7f626e337
description: Use the Digital Experiences App to create, manage, and publish engaging content for your Experience Builder site. Then display your Salesforce CMS content on your Aura or LWR site using Experience Builder tools. When you use Experience Builder sites together with Salesforce CMS, you can keep your brand and content consistent everywhere the content is published.
products:
  - Experiences
release: "264"
---
# Add Salesforce CMS Content to Your Experience Builder Site

Use the Digital Experiences App to create, manage, and publish engaging content for your Experience Builder site. Then display your Salesforce CMS content on your Aura or LWR site using Experience Builder tools. When you use Experience Builder sites together with Salesforce CMS, you can keep your brand and content consistent everywhere the content is published.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR and Aura sites</a></td></tr></tbody></table>

Experience Builder and site templates help you create, brand, and publish a custom site. You can choose from several templates, all of which come with components that you can use to add CMS content to your Aura and LWR site pages.

[Salesforce CMS](https://help.salesforce.com/s/articleView?id=xcloud.community_managed_content_overview.htm&type=5&language=en_US) is a hybrid content management system where you can create, manage, and publish content from CMS workspaces to multiple channels, including Experience Builder sites.

You can access your sites and Salesforce CMS workspaces from the Digital Experiences app, which is available through the App Launcher. View and manage your CMS workspaces and your Aura or LWR sites right from the Digital Experiences Home tab.

![Digital Experiences Home](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/salesforce_cms.png)

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_tip.png)

Tip Experience Cloud and Salesforce CMS have workspaces. In Experience Cloud, you use a site’s workspace to configure settings and find information about your site’s metrics and user engagement. In CMS workspaces, you create and manage CMS content and publish it to multiple channels.

Before you can use Salesforce CMS content on your Experience Builder site, ensure that your site is based on the most up-to-date Lightning template.

Connect Salesforce CMS to your Experience Builder site by adding the site as a channel to your Salesforce CMS workspace. Next, ensure that all content that you want to display on your site is published in your workspace. Content must be published before you can use it on your Aura or LWR sites.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Although the Digital Experiences app is available in sandboxes, you can't migrate CMS content to production. We recommend that you use the Digital Experiences app in production to create content that you plan to use beyond testing.

Already have a CMS? You can use content from another CMS in your Experience Builder site for consistent branding, reuse of material, and ease of maintenance. See [Connect Your External CMS to Your Experience Builder Site](https://developer.salesforce.com/docs/atlas.en-us.cms_dev.meta/cms_dev/cms_connect_intro.htm) in CMS Developer Guide to learn more.

- **[Display Salesforce CMS Content in Your LWR Site](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_build_lwr_cms_content.htm&release=264.0.0&type=5)**  
    Create content in Salesforce CMS that matches your branding and messaging, and then use the content on any Lightning Web Runtime (LWR) site. Dynamically display Salesforce CMS content in your LWR site with data binding components in Experience Builder. You can nest one component within another, add unique images, and create engaging pages with CMS content.
- **[Display Salesforce CMS Content in Your Aura Site](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_build_aura_cms_content.htm&release=264.0.0&type=5)**  
    Deliver and organize CMS content with Experience Builder and Content Management. Use Experience Builder to configure the content formatting and layout on your site pages. And use Content Management to organize your CMS content into collections and topics.

#### See Also

- [Add a Channel to a CMS Workspace](https://help.salesforce.com/s/articleView?id=xcloud.cms_channel_add.htm&type=5&language=en_US)