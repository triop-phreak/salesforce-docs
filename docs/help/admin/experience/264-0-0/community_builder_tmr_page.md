---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd1af184cc799e5b334f1177de3385b1349b6bb905b58cf1adc42b5b57305ff6
title: Use a Custom Too Many Requests Page for Your Experience Builder Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/community_builder_tmr_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.community_builder_tmr_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae957258dd7765b86543bf83d611af5aca7364d3923bc50c01bb1024564d6cdd
description: When your site’s performance is impacted by high traffic, the Too Many Requests page displays a customizable message to let customers know they’ll be redirected momentarily. The page automatically refreshes to check when the site is working and redirects customers to the site when it’s available.
products:
  - Experiences
release: "264"
---
# Use a Custom Too Many Requests Page for Your Experience Builder Site

When your site’s performance is impacted by high traffic, the Too Many Requests page displays a customizable message to let customers know they’ll be redirected momentarily. The page automatically refreshes to check when the site is working and redirects customers to the site when it’s available.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR and Aura sites</a></td></tr></tbody></table>

This feature is available for most sites that use Salesforce’s CDN for Digital Experiences. The Salesforce CDN is enabled by default for sites that use enhanced domains. You can also configure custom domains to use the Salesforce CDN option.

The Too Many Requests page shares a theme layout with the Service Not Available page. Use the HTML Editor and Rich Content Editor components to customize the page.

![Experience Builder Too Many Requests page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_tmr_page.png)

The Page Refresh component automatically refreshes the page for your customers. This component is built into the page by default.

#### See Also

- [Edit Pages and Components in Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_builder_edit_pages.htm&release=264.0.0&type=5 "Each page contains a collection of components that are organized around a task or function, whether it’s opening a case or searching for an article. The pages in each Experience Builder template are ready for you to use with little configuration. Add new components to your site’s pages, edit the properties of existing components, or delete components that you don’t require.")
- [HTML Editor](https://help.salesforce.com/s/articleView?id=experience.rss_html_editor.htm&release=264.0.0&type=5 "The HTML Editor component lets you create and edit custom content in HTML.")
- [Rich Content Editor](https://help.salesforce.com/s/articleView?id=experience.community_builder_rich_text_component.htm&release=264.0.0&type=5 "The Rich Content Editor component lets you add formatted custom text to your Aura site pages, along with images and videos.")
- [Page Refresh](https://help.salesforce.com/s/articleView?id=experience.community_builder_page_refresh_component.htm&release=264.0.0&type=5 "The Page Refresh component automatically refreshes the page for your customers.")
- [Use a Custom Service Not Available Page for Your Experience Builder Site](https://help.salesforce.com/s/articleView?id=experience.community_builder_sna_page.htm&release=264.0.0&type=5 "Maintain business continuity with customers and enable them to log cases when your site is down using the Service Not Available page in Experience Builder.")