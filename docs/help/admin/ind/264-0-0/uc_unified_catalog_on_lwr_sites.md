---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9114f96792edd89864a55baa024df0335654cf815141080c43bb5f3469efa62
title: Use Unified Catalog on LWR Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/uc_unified_catalog_on_lwr_sites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.uc_unified_catalog_on_lwr_sites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8dc80b9eae1badfa8c39bc0b94cd4d19d3428bad6c36f08556e2973b73ed3a18
description: Add the Unified Catalog component to your Lightning Web Runtime (LWR) Experience Cloud sites to provide self-service catalog experiences.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Use Unified Catalog on LWR Sites

Add the Unified Catalog component to your Lightning Web Runtime (LWR) Experience Cloud sites to provide self-service catalog experiences.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with IT Services Management and Unified Catalog</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.uc_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the required permissions for Unified Catalog and learn how to assign them based on user roles.">Unified Catalog Editions and Permissions.</a></td></tr></tbody></table>

Enable and configure IT Services Management and Unified Catalog in your org.

Unified Catalog works on Lightning Web Runtime (LWR) Experience Cloud sites through the Unified Catalog component. Use Experience Builder to add the component to your LWR site pages.

Considerations for URL Paths: When you configure Unified Catalog components to link to records or pages, construct URLs that work correctly across different site templates. Experience Cloud handles relative paths by appending relative URLs (starting with `/`) to the site's base URL, keeping users within the site. LWR sites support custom URL paths without the `/s/` prefix. For example, `/contact-us` resolves to `https://yourdomain.com/contact-us`. Understanding these differences helps you avoid broken links when configuring components like the Navigation Menu or Link Widget.

URL Paths in Flows: To update URLs in a flow, first deactivate the flow. Click the flow element that contains the URL. In the **Properties** panel, update the **Link URL** field with the custom URL path and save your changes. Activate the flow.

See [Update Your LWR Site URL to Remove /s](https://help.salesforce.com/s/articleView?id=experience.networks_lwr_url_remove_s.htm&type=5&language=en_US) and [Navigation Menu](https://help.salesforce.com/s/articleView?id=experience.community_builder_navigation_menu.htm&type=5&language=en_US).

1. From the Digital Experiences app, find your LWR site.
    
    Alternatively, from Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. Next to your LWR site, click **Builder**.
3. In the Components panel, expand **Support Resources** and drag the **Unified Catalog** component to your page.
4. Configure the component properties.
5. Click **Publish**.