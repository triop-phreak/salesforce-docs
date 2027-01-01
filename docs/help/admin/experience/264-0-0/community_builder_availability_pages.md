---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 053477543db5eae00f6b6a147e3652a147da4cf46ee77808b890cd40b3269633
title: Inform Customers About Your Experience Builder Site Availability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/community_builder_availability_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.community_builder_availability_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 269c31ba944633ecafd925b6e011ab1b5f0f51ae16c29f62a83189475562d74b
description: Keep your customers informed when they can’t immediately access your Experience Builder site. Customizable availability pages describe what’s happening while customers wait for your site to load. The Service Not Available page lets them know when your site is down. When your site has higher-than-usual demand, the Too Many Requests page appears.
products:
  - Experiences
release: "264"
---
# Inform Customers About Your Experience Builder Site Availability

Keep your customers informed when they can’t immediately access your Experience Builder site. Customizable availability pages describe what’s happening while customers wait for your site to load. The Service Not Available page lets them know when your site is down. When your site has higher-than-usual demand, the Too Many Requests page appears.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR and Aura sites</a></td></tr></tbody></table>

This feature is available for all sites that use the Salesforce CDN. The Salesforce CDN is enabled by default for sites that use enhanced domains. You can also configure custom domains to use the Salesforce CDN option.

## Customize Availability Pages in Experience Builder

You can customize the layout and configure the colors, fonts, images, and sizes for the pages. Use the HTML Editor and Rich Content Editor to update the content (including language) and images. The Service Not Available page has its own theme with a customizable header and footer. The Service Not Available page’s theme is shared with the Too Many Requests page. Some standard Experience Builder features aren’t available for these pages, such as SEO settings, public page settings, and progressive rendering. Custom components aren’t available for these pages.

You have different configuration options, depending on whether you’re using an Aura or LWR site. If you’re using an LWR site, you can update the page layout from a single column. If you’re using an Aura site, you can only use a single column for the layout. Audiences and Page Variations features of Aura sites aren’t available for this page.

To access the availability pages in Experience Builder:

- From Setup, enter Digital Experiences in the Quick Find box, and then select **All Sites**.
- Click **Builder** next to the site you want to access.
- Click the Pages menu, and then choose **Service Not Available** or **Too Many Requests**. To make the page available for use, click **Publish**.

- **[Use a Custom Service Not Available Page for Your Experience Builder Site](https://help.salesforce.com/s/articleView?id=experience.community_builder_sna_page.htm&release=264.0.0&type=5)**  
    Maintain business continuity with customers and enable them to log cases when your site is down using the Service Not Available page in Experience Builder.
- **[Use a Custom Too Many Requests Page for Your Experience Builder Site](https://help.salesforce.com/s/articleView?id=experience.community_builder_tmr_page.htm&release=264.0.0&type=5)**  
    When your site’s performance is impacted by high traffic, the Too Many Requests page displays a customizable message to let customers know they’ll be redirected momentarily. The page automatically refreshes to check when the site is working and redirects customers to the site when it’s available.