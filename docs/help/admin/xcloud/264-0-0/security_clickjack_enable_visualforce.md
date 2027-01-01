---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 226f290a011a5f4f80a8b2f30736fb74d2b703cdac170d8c735f2e7ca1eb2c5d
title: Enable Clickjack Protection for Visualforce Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_clickjack_enable_visualforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_clickjack_enable_visualforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bfcfb58ac4e86884d43eb0a36abed6254f3a1991138befba16818e2a5cc4e9eb
description: To help protect against clickjack attacks, prevent external sites from loading your Visualforce pages in an inline frame (iframe). Optionally, you can allow trusted external sites to frame your Visualforce pages.
products:
  - Security
release: "264"
---
# Enable Clickjack Protection for Visualforce Pages

To help protect against clickjack attacks, prevent external sites from loading your Visualforce pages in an inline frame (iframe). Optionally, you can allow trusted external sites to frame your Visualforce pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d93836e57">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93836e57 ">To modify session security settings:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93836e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. Allowlist domains that currently frame your Visualforce pages.
    
    To preserve existing functionality, complete this steps before you enable clickjack protection for Visualforce pages.
    
    Add each domain that you trust to the Trusted Domains for Inline Frames allowlist in Session Settings. If you use custom domains or managed packages, include those domains in the allowlist as well. For more information, see [Specify Trusted Domains for Inline Frames](https://help.salesforce.com/s/articleView?id=xcloud.security_clickjack_specify_iframe_trusted_domains.htm&release=264.0.0&type=5 "To allow external sites to load your Visualforce pages or surveys in an inline frame (iframe), you must add each trusted domain to an allowlist in Session Settings. External domains that aren't on the allowlist can't frame your pages.") in Salesforce Help.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)
    
    Note Some infrastructure limits the maximum size of HTTP headers. If you allow multiple domains to frame your Visualforce pages, keep the size of the CSP header under 12 KB. Salesforce customers report issues when the header size approaches 16 KB, and third parties often add to the header during processing.
2. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Session Settings**.
    
    The two settings under Clickjack Protection for Visualforce pages refer to whether headers are enabled. The [apex:page](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_compref_page.htm) field `showHeader` indicates whether headers are enabled on a page.
3. To allow other Visualforce pages to frame Visualforce pages with headers enabled, select **Enable clickjack protection for customer Visualforce pages with standard headers**.
4. To allow other Visualforce pages to frame Visualforce pages with headers disabled, select **Enable clickjack protection for customer Visualforce pages with headers disabled**.
5. Save your changes.
    
    When you save your session settings with at least one of the options enabled, the CSP `frame-ancestors` HTTP response header for the corresponding Visualforce pages is set to `'self'`. And any trusted domains for inline frames for Visualforce pages included in the same HTTPS response header.

#### See Also

- [Configure Clickjack Protection](https://help.salesforce.com/s/articleView?id=xcloud.security_clickjack_protection_configure.htm&release=264.0.0&type=5 "Clickjacking is a type of attack that tricks users into clicking something, such as a button or link. The click sends an HTTP request that performs malicious actions that can lead to data intrusion, unauthorized emails, changed credentials, or similar results. To help protect against this kind of attack, most Salesforce pages can only be served in an inline frame by a page on the same domain. Learn which types of pages can be framed and how to configure the related clickjack settings.")
- [Salesforce Feedback Management](https://help.salesforce.com/s/articleView?id=xcloud.concept_salesforce_surveys.htm&type=5&language=en_US)
- [Apply Clickjack Protection to Less Common Browsers](https://help.salesforce.com/s/articleView?id=xcloud.security_clickjack_apply_unclear_support.htm&release=264.0.0&type=5 "To help protect your users against clickjacking attacks, Salesforce applies the Content-Security-Policy: frame-ancestors HTTP header directive to the pages that Salesforce serves when that directive is supported. To extend clickjack protection to more users, include that directive in the rare cases when Salesforce can’t identify whether the requesting app or specialized browser supports the directive.")