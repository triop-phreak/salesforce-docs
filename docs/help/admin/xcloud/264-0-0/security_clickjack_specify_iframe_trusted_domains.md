---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7051e109f746d4149f2cfc494bdb96351d7c0838250594e1e1fc9c2d4eade2f
title: Specify Trusted Domains for Inline Frames
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_clickjack_specify_iframe_trusted_domains.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_clickjack_specify_iframe_trusted_domains.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: beebb33e1e99342d1002908a1c89fd500d0a609a678c59f03476c42d18f73431
description: To allow external sites to load your Visualforce pages or surveys in an inline frame (iframe), you must add each trusted domain to an allowlist in Session Settings. External domains that aren't on the allowlist can't frame your pages.
products:
  - Security
release: "264"
---
# Specify Trusted Domains for Inline Frames

To allow external sites to load your Visualforce pages or surveys in an inline frame (iframe), you must add each trusted domain to an allowlist in Session Settings. External domains that aren't on the allowlist can't frame your pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45304e57">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45304e57 ">To modify session security settings:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45304e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

This topic covers inline framing for Visualforce pages. To specify trusted domains for Experience Cloud sites and Salesforce Sites, see [Enable Clickjack Protection for Experience Builder Sites](https://help.salesforce.com/s/articleView?id=experience.networks_clickjack_protection.htm&type=5&language=en_US) and [Enable Clickjack Protection in Site.com](https://help.salesforce.com/s/articleView?id=platform.siteforce_clickjacking_enable.htm&type=5&language=en_US) in Salesforce Help

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note Some infrastructure limits the maximum size of HTTP headers. If you allow multiple domains to frame content served by your org, keep the size of the CSP header under 12 KB. Salesforce customers report issues when the header size approaches 16 KB, and third parties often add to the header during processing.

1. Determine the domains that you trust to frame your Visualforce pages.
    
    External domains can't frame your Visualforce pages unless they're on the allowlist. If a site that loads your Visualforce page in an iframe isn't working, add that domain in this section of Session Settings. When you determine the external domains to allowlist, remember to include these domain types.
    
    1. Custom domains—Domains that you own, such as https://www.example.com that serve your site content.
        
        You can find your custom domains on the Domains page in Setup. For more information, see [View Your Custom Domain Details](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt_view.htm&type=5&language=en_US) in Salesforce Help.
    2. Visualforce pages delivered by a managed package.
        
        These pages use the URL format `MyDomainName--PackageName.vf.force.com` in production and `MyDomainName--SandboxName--PackageName.sandbox.vf.force.com` in a sandbox. To find the URL formats for other non-production orgs, see [Sandbox Domain URL Patterns](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_partitioned_domains_sandbox.htm&type=5&language=en_US) in Salesforce Help.
        
        To get the package names for the package-delivered Visualforce pages for your org, use the Namespace Prefix column on the Visualforce Pages page in Setup.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)
        
        Note Visualforce pages in Salesforce-delivered packages use `c` as the package name and aren’t treated as external sites.
2. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Session Settings**.
3. In the Trusted Domains for Inline Frames section of the Session Settings Setup page, click **Add Domain**.
4. Enter the domain.
    
    Acceptable formats are example.com, https://example.com, and \*.example.com.
5. Select the allowed IFrame Type for this domain.
    1. To allow the specified domain to load Visualforce pages in an iframe, select **Visualforce Pages** and save your changes.
        
        When clickjack protection is enabled for the Visualforce page, the domain is added to the Content Security Policy (CSP) `frame-ancestors` HTTP response header for the corresponding Visualforce pages. For example, `'self' abc.com *.my.site.com`. For more information, see [Enable Clickjack Protection for Visualforce Pages](https://help.salesforce.com/s/articleView?id=xcloud.security_clickjack_enable_visualforce.htm&release=264.0.0&type=5 "To help protect against clickjack attacks, prevent external sites from loading your Visualforce pages in an inline frame (iframe). Optionally, you can allow trusted external sites to frame your Visualforce pages.") in Salesforce Help.
        
        If clickjack protection isn’t enabled for the Visualforce page, then all external websites can load the Visualforce page in an iframe. For more information, see [Configure Clickjack Protection](https://help.salesforce.com/s/articleView?id=xcloud.security_clickjack_protection_configure.htm&release=264.0.0&type=5 "Clickjacking is a type of attack that tricks users into clicking something, such as a button or link. The click sends an HTTP request that performs malicious actions that can lead to data intrusion, unauthorized emails, changed credentials, or similar results. To help protect against this kind of attack, most Salesforce pages can only be served in an inline frame by a page on the same domain. Learn which types of pages can be framed and how to configure the related clickjack settings.") in Salesforce Help.
    2. To allow the specified domain to load surveys in an iframe, select **Surveys** and save your changes.
        
        The domain is added to the CSP `frame-ancestors` HTTP response header for Survey pages. For example, `'self' abc.com *.my.site.com`.
    3. To allow the specified domain to load disclosures in an iframe, select **Disclosure and Compliance Hub Connector** and save your changes.
6. To edit a domain in your Trusted Domains for Inline Frames list, click **Edit** for that domain.
7. To delete a domain in your Trusted Domains for Inline Frames list, click **Del** for that domain.

To load authenticated Visualforce pages in an iframe, additional steps are required. See [Put Visualforce Pages on External Domains](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_quick_start_external_iframe.htm) in the Visualforce Developer Guide.

#### See Also

- [Configure Clickjack Protection](https://help.salesforce.com/s/articleView?id=xcloud.security_clickjack_protection_configure.htm&release=264.0.0&type=5 "Clickjacking is a type of attack that tricks users into clicking something, such as a button or link. The click sends an HTTP request that performs malicious actions that can lead to data intrusion, unauthorized emails, changed credentials, or similar results. To help protect against this kind of attack, most Salesforce pages can only be served in an inline frame by a page on the same domain. Learn which types of pages can be framed and how to configure the related clickjack settings.")
- [Apply Clickjack Protection to Less Common Browsers](https://help.salesforce.com/s/articleView?id=xcloud.security_clickjack_apply_unclear_support.htm&release=264.0.0&type=5 "To help protect your users against clickjacking attacks, Salesforce applies the Content-Security-Policy: frame-ancestors HTTP header directive to the pages that Salesforce serves when that directive is supported. To extend clickjack protection to more users, include that directive in the rare cases when Salesforce can’t identify whether the requesting app or specialized browser supports the directive.")