---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c15998d7e83b1d853d9048b7bc118f29ab048b9e42fa5f5c9649b19a32447fa
title: Create a Redirect from a B2C Commerce URL
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_creating_a_redirect_from_a_digital_url.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_creating_a_redirect_from_a_digital_url.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5373f823986b5eb8362940783fce1e4baa303129be9b50052f9fb31f9ff1fce1
description: The URL redirects feature redirects obsolete or unavailable B2C Commerce pages to currently available pages, or to a specific URL outside B2C Commerce. You can also schedule when a redirect becomes active and when it expires.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a Redirect from a B2C Commerce URL

The URL redirects feature redirects obsolete or unavailable B2C Commerce pages to currently available pages, or to a specific URL outside B2C Commerce. You can also schedule when a redirect becomes active and when it expires.

To use this feature, you must have the correct site-level permissions.

This feature is not intended for redirects from external platforms. For more information on redirecting URLs from an external platform, see [URL Redirects](https://help.salesforce.com/s/articleView?id=cc.b2c_url_redirects.htm&release=264.0.0&type=5 "During the initial transition between an existing site and a new B2C Commerce store, consider creating 301 redirects from the old site to the new site. Over time, create redirects from one page or URL to another.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Replicate URL redirects from Staging to Production.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_tip.png)

Tip We recommend always using a single redirect from a source page to a destination page. Redirect chaining can cause search engines to deindex pages or parts of sites if used indiscriminately. A customer reaching your site can already have encountered one or more off-site redirects, which are outside of your control, so it's safer to simply use a single redirect.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note To configure the default setting, select **Merchant Tools** | **Site** | **Site Preferences** | **Storefront URLs.**

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **SEO & Discoverability** | **URL Redirects**.
2. Do one or more of the following:
    1. Click **New** to create a URL redirect.
    2. To locate an existing URL redirect, enter a search term and click **Find**.
    3. To perform a more detailed search for an existing URL redirect, click **Advanced**.
        
        In the URI Search Term box, enter one or more words that identify the URI you want to redirect. Checking that the URI doesn't already have a redirect prevents you from creating a duplicate redirect.
    4. To validate that all redirects are configured to redirect to an existing category, product, or content item, click **Find Invalid Redirects**.
    5. Click **Edit** to edit an existing URL redirect.
3. On the Edit URL Redirect page, identify the source URI directly or specify the source type and ID.
    
    We recommend that you source type and ID for two reasons. First, all your redirects stay in place if you switch from standard URLs to search-friendly URLs. Second, because you can select your source IDs directly, there's less chance of a data entry error.
4. Specify the source type; the next field changes based on your selection.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td style="vertical-align:top;" headers="d26174e167-option" id="d26174e171">URI | URI</td><td style="vertical-align:top;" headers="d26174e167-desc d26174e171">Enter the URI. Upper case <code>C[0-9]</code> pattern for source URI is not supported.</td></tr><tr class=""><td style="vertical-align:top;" headers="d26174e167-option" id="d26174e183">Category | Category ID</td><td style="vertical-align:top;" headers="d26174e167-desc d26174e183">Enter the category ID or click the browse button to select one.</td></tr><tr class=""><td style="vertical-align:top;" headers="d26174e167-option" id="d26174e192">Product | Product ID</td><td style="vertical-align:top;" headers="d26174e167-desc d26174e192">Enter the product ID or click the browse button to select one.</td></tr><tr class=""><td style="vertical-align:top;" headers="d26174e167-option" id="d26174e201">Folder | Folder ID</td><td style="vertical-align:top;" headers="d26174e167-desc d26174e201">Enter the folder ID or select one from the list.</td></tr><tr class=""><td style="vertical-align:top;" headers="d26174e167-option" id="d26174e210">Content | Content ID</td><td style="vertical-align:top;" headers="d26174e167-desc d26174e210">Enter the content ID or click the browse button to select one.</td></tr></tbody></table>
    
    For URI, remove the hostname and the site ID, and any redundant query strings. B2C Commerce automatically selects the new URL that has the most parameters in common with the old URL.
    
    For example, to redirect any products in the women's category:
    
    ```
    http://www.mystore.com/on/demandware.store/​Sites-YourShopHere-Site/​EN_US/Search-Show?_ie=iso-8859-1&cgid=womens
    ```
    
    Remove:
    
    ```
    http://www.mystore.com/on/demandware.store/​Sites-YourShopHere-Site
    ```
    
    Remove:
    
    ```
    _ie=iso-8859-1
    ```
    
    Enter:
    
    ```
    /​EN_US/Search-Show?cgid=womens
    ```
    
    Use an asterisk as a wildcard in the URI. Redirects with wildcards are processed after redirects without wildcards.
    
    See [URL Redirect Processing and Examples](https://help.salesforce.com/s/articleView?id=cc.b2c_url_redirect_processing_and_examples.htm&release=264.0.0&type=5 "Use the URL Redirect module to create redirects from existing B2C Commerce URLs to new B2C Commerce URLs.") for more examples and information about wildcards.
5. Check the **Enabled** box.
6. To schedule when the redirect is active, set the **Online From** and **Online To** dates.
    
    The redirect activates at the **Online From** date and time and expires at the **Online To** date and time. The dates use your site's time zone.
    
    If you leave both dates empty, the redirect is active as soon as you enable it, and it stays active until you disable or delete it.
7. Specify the destination type; the next field changes based on your selection.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td style="vertical-align:top;" headers="d26174e305-option" id="d26174e309">URL | URL</td><td style="vertical-align:top;" headers="d26174e305-desc d26174e309">Enter the URL.</td></tr><tr class=""><td style="vertical-align:top;" headers="d26174e305-option" id="d26174e318">Category | Category ID</td><td style="vertical-align:top;" headers="d26174e305-desc d26174e318">Enter the category ID or click the browse button to select one.</td></tr><tr class=""><td style="vertical-align:top;" headers="d26174e305-option" id="d26174e327">Product | Product ID</td><td style="vertical-align:top;" headers="d26174e305-desc d26174e327">Enter the product ID or click the browse button to select one.</td></tr><tr class=""><td style="vertical-align:top;" headers="d26174e305-option" id="d26174e336">Folder | Folder ID</td><td style="vertical-align:top;" headers="d26174e305-desc d26174e336">Enter the folder ID or select one from the list.</td></tr><tr class=""><td style="vertical-align:top;" headers="d26174e305-option" id="d26174e345">Content | Content ID</td><td style="vertical-align:top;" headers="d26174e305-desc d26174e345">Enter the content ID or click the browse button to select one.</td></tr></tbody></table>
8. You specify the URL you want to redirect to as an absolute or relative URL:
    - Absolute URL: The URL begin with a protocol, for example, `http://www.example.com.`
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
        
        Note Only the HTTP and HTTPS protocols are supported. Specify additional parameters in the Additional Parameters field, not in this field.
    - Relative URL: Similar to the URLs entered for the URI field, enter only the portion of the URL after the host name and before the query string. Additional Specify additional parameters in the **Additional Parameters** field, not in this field.
9. Control if the Source URL parameters are copied to the Destination URL. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <td style="vertical-align:top;" headers="d26174e386-option" id="d26174e390">Default</td>

            <td style="vertical-align:top;" headers="d26174e386-desc d26174e390">The site preference is used. See Business Manager: <span class="menucascade"><strong class="uicontrol">
                  <var>site</var>
                </strong> | <strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Site Preferences</strong> | <strong class="uicontrol">Storefront URLs.</strong> | <strong class="uicontrol">Copy Source Parameters</strong></span>.</td>

          </tr>
          <tr class="">
            <td style="vertical-align:top;" headers="d26174e386-option" id="d26174e420">No</td>

            <td style="vertical-align:top;" headers="d26174e386-desc d26174e420">This overrides the site preference.<p>Source URL parameters are not copied
                to the destination URL. The destination URL parameters are used as
                specified.</p>
            </td>

          </tr>
          <tr class="">
            <td style="vertical-align:top;" headers="d26174e386-option" id="d26174e432">Yes</td>

            <td style="vertical-align:top;" headers="d26174e386-desc d26174e432">
              <p>This overrides the site preference.</p>
              <p>Parameters from the request are added to the destination URL. For example,
                when the source URL is <code>/mens/shoes?affiliate_code=123,</code> and
                the destination URL is <code>/gents/shoes,</code> and the Copy source
                URL parameters setting is enabled for the redirect, then the actual
                destination URL is <code>/gents/shoes?affiliate_code=123.</code>
              </p>
              <p>Request parameters can't already be in the destination.</p>
              <p>The ID identifier must correspond. For example, if <code>Product</code>
                is configured as source and <code>Category</code> is configured as
                destination, then <code>pid</code> and <code>cgid</code> are not
                copied from the original request. The Destination URL parameters are used
                instead.</p>
              <p>See <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_storefront_url_preferences.htm&amp;release=264.0.0&amp;type=5" title="Enable your SEO URL rules for a B2C Commerce site.">Enabling
                  Storefront URL Preferences</a>. </p>
            </td>

          </tr>
        </tbody></table>
10. Select whether you want the redirect to be temporary or permanent.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td style="vertical-align:top;" headers="d26174e489-option" id="d26174e493">Permanent (301) redirects</td><td style="vertical-align:top;" headers="d26174e489-desc d26174e493">Retains the SEO trust and ranking of the source of the redirect. Although it can take some time for search engines to recognize the redirect, any dip in rank is typically quickly reversed. Permanent redirects are never removed.</td></tr><tr class=""><td style="vertical-align:top;" headers="d26174e489-option" id="d26174e502">Found/Temporary (302) redirects</td><td style="vertical-align:top;" headers="d26174e489-desc d26174e502">302 redirects are used to retain SEO rankings for content that has permanently moved to a new URL. A 302 redirect does not retain the SEO trust and ranking of the source of the redirect. Expect your SEO ranking for the page to drop until the new page has time to accumulate the same rankings and trust. A 302 redirect is temporary, because it's removed when the new URL has accumulated the same rankings and trust as the original URL. There’s no expectation that the old URL is ever used to access content again. For example, 302 redirects are used if you change the name of a category. B2C Commerce caches temporary redirects, but the browser does not.</td></tr><tr class=""><td style="vertical-align:top;" headers="d26174e489-option" id="d26174e511">Temporary (307) redirects</td><td style="vertical-align:top;" headers="d26174e489-desc d26174e511">07 redirects are used as a truly temporary redirect for a URL that is undergoing maintenance and is shortly available again. A 307 redirect doesn't retain the SEO trust and ranking of the source of the redirect. Expect your SEO ranking for the page to drop until the new page has time to accumulate the same rankings and trust. Temporary redirects are intended to be removed. B2C Commerce caches temporary redirects, but the browser does not. Use 307 redirects if the original content is temporarily removed and returns to the old URL. For example, if an article or microsite is removed for editing or updating and is shortly available again.</td></tr></tbody></table>
11. For Additional URL Parameters (if you select a URL destination type): enter parameters you want added to the end of the URL exactly as you want to see them. For example:
    
    `&cgid=womens-accessories-scarves&prefn1=displaySiz`
    
    Special characters are encoded before they’re appended to the URL. Don't add the `?` or `&` characters to the beginning of the entry; they’re added automatically.
12. Click **Apply**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note We recommend that you check periodically for redirects that no longer have a valid destination. To do this, click **Find Invalid URLs** in the advanced search on the URL Redirects page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The URL Redirects list shows **Online From** and **Online To** columns so that you can review scheduling at a glance. To find redirects by schedule, use the **Schedule Status** filter in the advanced search to show scheduled, active, or expired redirects. For example, filter for expired redirects to clean them up.