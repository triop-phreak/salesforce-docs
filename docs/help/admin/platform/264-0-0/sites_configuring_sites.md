---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe6eeb7d616fd1e7db9307fe3c4ddb18bd13dab9e6c9cb8d7d1169aa2e439d8c
title: Configure Salesforce Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/sites_configuring_sites.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.sites_configuring_sites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 308b8399c62bc8eac08f1f23d06b0579b5dd98fdab75a6549813f365dce2f905
description: After you create your site, configure public access and login settings, then activate the site. Optionally, you can also create a syndication feed for your site, and assign error pages for standard errors.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Configure Salesforce Sites

After you create your site, configure public access and login settings, then activate the site. Optionally, you can also create a syndication feed for your site, and assign error pages for standard errors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53752e72">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53752e72 ">To create and edit Salesforce Sites:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53752e72 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53752e72 ">To edit public access settings for Salesforce Sites:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53752e72 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

To access this page, from Setup, enter Sites in the Quick Find box, then select **Sites**, and then in the Sites list, click the site name. You can do the following:

1. From Setup, in the Quick Find box, enter Sites, and then select **Sites**.
2. In the Sites list, click the site name.
3. To update the site, click **Edit**.
4. To select the pages available for your site, click **Edit** in the Site Visualforce Pages or Site Standard Pages related lists.
    
    All pages associated with the site must be enabled.
5. To assign error pages for standard errors, such as “Authorization Required (401)” and “Page Not Found (404),” click **Page Assignment**. You can override or edit the default pages that are provided.
6. To view or edit the site’s security settings, click **Public Access Settings**. Security settings include permissions, page layouts, and more
7. To configure the login and registration settings for your site, click **Login Settings**.
    
    Built-in login and registration logic allows users to quickly register for and log in to your portal from your public site.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note For Experience Cloud sites, this link opens the Experience Cloud site’s Login Page.
8. Optionally, to allow your users to access your site content through a third-party reader, create a syndication feed for your site.
    1. To enable this option, click **Enable Feeds** in the Site Detail list.
        
        Feeds are added as a related list for your site.
    2. In the Feeds related list, click **New**.
9. To view your site in administrator preview mode, click **Preview as Admin**.
    
    To help you troubleshoot site issues, administrator preview mode shows the errors on each site page in context and in greater detail.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note This feature doesn’t appear for community organizations.
10. To see existing page redirects for your site, click **URL Redirects**.
11. To activate your site, click **Activate**.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_warning.png)
    
    Warning Be careful not to expose any information that you don’t want to make public.
12. To deactivate an active site, click **Deactivate**
13. To see current bandwidth and service request time usage, the daily limits, and the percentage used, view the 24-Hour Usage History related list.
14. To see the configuration changes that have been tracked for your site, view the Site History related list.

- **[Define Syndication Feeds](https://help.salesforce.com/s/articleView?id=platform.feeds_creating.htm&release=264.0.0&type=5)**  
    Syndication feeds give users the ability to subscribe to changes within Salesforce Sites and receive updates in external news readers. Simply by defining a SOQL query and mapping, you can syndicate changes to public data to your end users. You can create one or more syndication feeds for your organization's public sites or any Visualforce page. The syndication feed displays the records specified by a SOQL query. Users can subscribe to the feed and view the feed when they visit the site or page.
- **[Manage Salesforce Sites Login and Registration Settings](https://help.salesforce.com/s/articleView?id=platform.sites_login_and_registration_settings.htm&release=264.0.0&type=5)**  
    Let users register for and log in to your portal from your public Salesforce Site. For example, users browsing through an ideas site can register and login directly from that site. Then, as authenticated users, those users can vote, add comments, and participate in the ideas community. When users successfully log in, they leave the public site and enter the associated portal seamlessly.
- **[Public Access Settings for Salesforce Sites](https://help.salesforce.com/s/articleView?id=platform.sites_public_access_settings.htm&release=264.0.0&type=5)**  
    Control what public users can do on each Salesforce Sites site.
- **[Salesforce Sites URL Redirects](https://help.salesforce.com/s/articleView?id=platform.sites_redirects.htm&release=264.0.0&type=5)**  
    If you move or reorganize pages on your Salesforce Site, search engines can have trouble finding the new page locations. To avoid this issue, set up site URL redirects to inform users and search engines that site content has moved.
- **[Associate a Portal with Salesforce Sites](https://help.salesforce.com/s/articleView?id=platform.sites_customer_portal_setup.htm&release=264.0.0&type=5)**  
    Allow your users to register for or log into an associated portal from your site
- **[Manage Salesforce Site Visualforce Pages](https://help.salesforce.com/s/articleView?id=platform.sites_site_pages.htm&release=264.0.0&type=5)**  
    Salesforce Sites use Visualforce pages for all site and error pages. To expose a Visualforce page on your site, enable that page for your site.
- **[Manage Salesforce Sites Standard Pages](https://help.salesforce.com/s/articleView?id=platform.sites_standard_pages.htm&release=264.0.0&type=5)**  
    Control the standard pages users see for your site. Salesforce Sites uses Visualforce pages for all site and error pages. Lightning Platform also provides some standard pages that you can use. Before you can use a page for your site, enable the page for the site. If a page isn’t listed under Site Standard Pages, Salesforce displays an authorization required error.
- **[Assign Salesforce Site Error Pages](https://help.salesforce.com/s/articleView?id=platform.sites_error_pages.htm&release=264.0.0&type=5)**  
    Salesforce sites use Visualforce pages for site and error pages. Sample error pages use the SiteSamples static resource for their style sheet and images.

#### See Also

- [Manage Salesforce Sites Login and Registration Settings](https://help.salesforce.com/s/articleView?id=platform.sites_login_and_registration_settings.htm&release=264.0.0&type=5 "Let users register for and log in to your portal from your public Salesforce Site. For example, users browsing through an ideas site can register and login directly from that site. Then, as authenticated users, those users can vote, add comments, and participate in the ideas community. When users successfully log in, they leave the public site and enter the associated portal seamlessly.")