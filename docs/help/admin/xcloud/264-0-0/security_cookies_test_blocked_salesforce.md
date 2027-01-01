---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe97ecbc6b30996ecb71cd3d7cd0e1b7bf0815318cb244c8512995ba5ee69669
title: Test the Impact of Blocked Salesforce Session Cookies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_cookies_test_blocked_salesforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_cookies_test_blocked_salesforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3ee65bb5c82d3eaef61da6f897f372b780ae66f2bef8b3aeb5a40d9ebaeacae
description: To support users that block third-party cookies, test custom functionality and code that uses a Salesforce session cookie.
products:
  - Security
release: "264"
---
# Test the Impact of Blocked Salesforce Session Cookies

To support users that block third-party cookies, test custom functionality and code that uses a Salesforce session cookie.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79287e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79287e82 ">To edit My Domain settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79287e82 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note These steps only apply when you can configure the browser to allow third-party or cross-domain cookies. If the browser already blocks those cookies, no setting in Salesforce can override that behavior.

Because of regulatory and consumer pressure, major web browsers block third-party cookies by default. In some browsers, users can allow these cookies via a setting. However, that practice can introduce security risks.

Third parties can’t access Salesforce cookies directly, and enhanced domains changed the Salesforce-hosted URLs for your org to avoid other cross-domain interaction within Salesforce​​. And when your Setup pages are served on the salesforce-setup.com domain, Classic pages can be loaded in Setup without cross-domain cookies.

However, custom code or functionality that uses a Salesforce session cookie can still be affected when browsers block third-party cookies. The most common example is when a website loads an authenticated Visualforce page in an iframe. That authentication process relies on a Salesforce session cookie. Or, if you previously enabled third-party cookies to use Lightning Out (Beta) without a custom domain or token-based authentication,the Lightning components that you deployed outside of Salesforce servers can stop working. To keep that custom code or functionality working, test the behavior when third-party use of Salesforce cookies is blocked and update the code as needed.

## Disable Third-Party Use of Salesforce Cookies

To test the impact of blocked third-party cookies on functionality that requires third-party use of Salesforce cookies, enable a setting on the My Domain Setup page that requires first-party use of Salesforce Cookies. If the browser already blocks third-party cookies, you can skip this step.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)

Important This setting isn’t compatible with Service Cloud Voice with Amazon Connect or Service Cloud Voice with Partner Telephony from Amazon Connect. [Learn more](https://help.salesforce.com/s/articleView?id=004333227&type=1&language=en_US).

If the browser already blocks third-party cookies, these settings have no effect. Also, these settings only affect Salesforce cookies. To test calls from Salesforce that use a third-party cookie, including third-party applications embedded in Salesforce, disable third-party cookies in your browser.

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **My Domain**.
2. In the Routing and Policies section, click **Edit**.
3. Select **Require first-party use of Salesforce cookies**.
    
    When this setting is enabled, the `SameSite=None` attribute is removed from Salesforce cookies. Any interaction with the cookies that Salesforce serves mimics the behavior when third-party cookies are blocked, regardless of which browser you use.
    
    If Setup pages aren't served on the salesforce-setup.com domain for your org, when this setting is enabled, accessing older Setup pages that were built in Classic requires an extra step. Users see a message that directs them to open the page in Salesforce Classic.
4. Enable **Allow cross-domain use of Salesforce cookies on the preview domain** and save your changes.
    
    This setting is available and applies only when the Require first-party use of Salesforce cookies setting is enabled. This setting is enabled by default when Require first-party use of Salesforce cookies is enabled.
    
    Some delivered Salesforce features use the preview domain to load content, emails, products, and more in an iframe. For example, a user previews an email draft for a campaign in Marketing Cloud. Not all of those features work when third-party cookies are blocked. While Salesforce updates those features, this setting allows you to test the effect of blocked third-party cookies without unnecessary disruption.
    
    ![The Routing and Policies section of the My Domain Setup page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/session/my_domain_restrict_cookie_use.png)
    
    We recommend that the Allow cross-domain use of Salesforce cookies on the preview domain setting (2) is enabled whenever the Require first-party use of Salesforce cookies setting (1) is enabled. Otherwise, features that use Lightning to frame the preview domain no longer work.

## Resolve Issues

At a high level, there are two ways to resolve issues with functionality that no longer works when third-party cookies are blocked. You can change the process to access the cookie from the same domain, or you can use an alternative method to provide the information in the cookie.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note To resolve these issues, updates can be required outside of Salesforce. We can’t provide instructions or support for those changes.

If a different domain loads content from your org that you made publicly available via a site, a session cookie isn’t used. In this case, no other steps related to Salesforce session cookies are required unless your Visualforce pages were served previously on salesforce.com.

If the domain for your unmanaged Visualforce pages changed from salesforce.com to force.com, see the knowledge article [Ensure Access to Your Visualforce Pages in Summer ’24 and Winter ’25](https://help.salesforce.com/s/articleView?id=001406148&type=1&language=en_US) for details on how to update your org for that change.

To frame an authenticated Visualforce page or other authenticated site content, we recommend that you use a custom domain to serve the framed content. With a custom domain, you serve your site content on a domain that you own, such as https://www.example.com. Most importantly, you can serve your authenticated content in Salesforce on the same registrable domain as the page that frames it, allowing the required session cookie. There are two methods for configuring a custom domain to serve the authenticated content.

- Serve the authenticated content on a subdomain of the registrable domain for the site that frames the content. For example, if your website is example.com, use a custom domain to serve your authenticated site content on a subdomain such as site.example.com. This approach also works if the domain of the site that frames the content is another subdomain, such as www.example.com.
- Set up a custom domain to serve the authenticated page on the same domain that frames it. Use a third-party service or CDN to serve the custom domain, including completing the required [prerequisites](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt_enable_https.htm&type=5&language=en_US). Be careful to avoid conflicts between your chosen custom URL path prefixes and other content served on the domain.
    
    When you use this option, include the Salesforce-served URL path prefix when you frame the content. For example, if your custom domain is example.com, to serve an Experience Cloud site page with a site path of /store, frame this URL: https://example.com/store.

If you can’t use a custom domain to serve the authenticated content, there are two other options. You can stop framing the Visualforce page or site content and open the page in a new browser window or tab instead. Or you can use Lightning Out (Beta) with token-based authentication to serve the content.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note Lightning Out is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this pilot or beta service is at the Customer's sole discretion.

#### See Also

- [Custom Domains](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt.htm&type=5&language=en_US)
- [_Lightning Web Components Developer Guide_: Enable Browser Third-Party Cookies for Lightning Out](https://developer.salesforce.com/docs/platform/lwc/guide/lightning-out-third-party-cookies.html)
- [_Knowledge Article_: Visualforce Limitations in Salesforce Classic When Third-Party Cookies are Blocked](https://help.salesforce.com/s/articleView?id=003786014&type=1&language=en_US)