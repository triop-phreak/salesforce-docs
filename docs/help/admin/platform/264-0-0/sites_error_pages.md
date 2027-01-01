---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14a6c477d3b7df8a6749981a48cd46829f416b9c1c2ff95383b3887d2bfd9e82
title: Assign Salesforce Site Error Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/sites_error_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.sites_error_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 858a41c744a6344f900f773f4a7bf1bfd2999fe698c5b459134b1381f06ce1bc
description: Salesforce sites use Visualforce pages for site and error pages. Sample error pages use the SiteSamples static resource for their style sheet and images.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Assign Salesforce Site Error Pages

Salesforce sites use Visualforce pages for site and error pages. Sample error pages use the SiteSamples static resource for their style sheet and images.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d127585e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d127585e72 ">To create and edit Salesforce Sites:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d127585e72 ">
              <p>Customize Application</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Create and Set Up
                Experiences</p>
            </td>

          </tr>
        </tbody>
      </table>

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_warning.png)

Warning To avoid errors, don't rename or delete SiteSamples.

To set the error pages for your site:

1. From Setup, enter Sites in the Quick Find box, then select **Sites**.
2. Click the name of the site you want to modify.
3. Click **Page Assignment** on the Error Pages related list.
4. Using the lookup fields, assign a Visualforce page or static resource for each of the standard error conditions listed:
    
    - Authorization Required Page—The page users see when trying to access pages for which they don’t have authorization.
    - Limit Exceeded Page—The page users see when your site has exceeded its bandwidth limits.
    - Maintenance Page—The page users see when your site is down for maintenance.
    - Service Not Available—No longer applicable. This custom page was previously used when Salesforce servers were unavailable for HTTP-only requests, which are no longer supported. When Salesforce servers are unavailable for a Salesforce Site, the Maintenance page is displayed.
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_tip.png)
        
        Tip To display a custom page when Salesforce servers are unavailable, use Experience Cloud sites.
    - Page Not Found Page—The page users see when trying to access a page that can’t be found. You can use the action attribute on an `<apex:page>` component to redirect the Page Not Found error page. Using this kind of redirect on any other error pages will redirect users to the Maintenance page.
    - Generic Error Page—The page users see when encountering generic exceptions.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note When using static resources in a custom error page—such as a large image file or a large CSS file contained in a static resource .zip file—each individual resource must be no larger than 50 KB. Otherwise, a 404 not found error is returned for that resource.
5. Save your changes.
6. To view the associated page as it appears in a browser, on the Site Details page, click **Preview**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_tip.png)
    
    Tip Add the `<site:previewAsAdmin />` component right before the closing `</apex:page>` tag in your custom Visualforce error pages to view detailed site error messages in [administrator preview mode](https://help.salesforce.com/s/articleView?id=platform.sites_admin_preview.htm&release=264.0.0&type=5 "If you see errors on site pages and you can't determine the cause, use administrator preview mode to look at them in context and in greater detail.").
    
    For inactive sites, the default error page is the Under Construction page, and can’t be overridden using page assignments. You can override the default error page by assigning a simple HTML custom Visualforce page in the Inactive Site Home Page field.

What Happened to My Custom Error Page?

In certain circumstances, when you configure your site to display a custom error page, your site displays the standard Service Not Available page instead. This change happens by design when you switch to using the Salesforce content delivery network (CDN). This change also happens for sites that switch to using enhanced domains, because the Salesforce CDN is enabled by default for enhanced domains.

If you want to use a custom-branded error page, you have two options.

- Use Experience Builder to [customize the standard Service Not Available page](https://help.salesforce.com/s/articleView?id=experience.community_builder_sna_page.htm&type=5&language=en_US) to fit your brand (recommended).
- Use your [custom Visualforce error page](https://help.salesforce.com/s/articleView?id=experience.networks_custom_sna_page.htm&type=5&language=en_US) by uploading it as a static resource. Make sure that the static resource contains all the resources your custom error page requires, and then select it under **Workspaces** | **Administration** | **Pages** | **Service Not Available**.

Interested in the technical details? When you enable the Salesforce CDN, your site traffic goes through our CDN partner. When our CDN partner receives 500, 502, 503, or 504 response codes from Salesforce, it responds with a 503 error code and displays the default Service Not Available page.