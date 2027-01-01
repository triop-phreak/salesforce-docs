---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ea59d22cac73d95b7e919497476a30efa8358973b59b734c491176eb7bf1956
title: Specify Trusted URLs for Redirections
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_trusted_urls_external_redirections_specify.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_external_redirections_specify.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d0204b12c121eb7fff2877efd929e73ef789c01d55fb60ef61aaf01598134ca
description: Help your users access ‌external and cross-org URLs via redirections. Add your trusted URLs to the Trusted URLs for Redirects allowlist. Redirections from Salesforce to URLs in that allowlist are always allowed without a warning.
products:
  - Security
release: "264"
---
# Specify Trusted URLs for Redirections

Help your users access ‌external and cross-org URLs via redirections. Add your trusted URLs to the Trusted URLs for Redirects allowlist. Redirections from Salesforce to URLs in that allowlist are always allowed without a warning.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46582e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46582e54 ">To set up trusted URLs for redirects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46582e54 ">Customize Application AND Modify All Data</td>

          </tr>
        </tbody>
      </table>

## Determine Valid External URLs for Redirections

To understand where and when this allowlist is used, see [External Redirection Restrictions in Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_external_redirections_understand.htm&release=264.0.0&type=5 "Learn what qualifies as a redirection in Salesforce, when those redirections are blocked, and your options for allowing and restricting redirections.").

To determine the URLs to trust, consider the sites that your users access to perform their daily work. For example, your company website, trusted partners, and tools hosted on the internet. See [Identify Cross-Org Urls to Allow for Redirections](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_external_redirections_orgs.htm&release=264.0.0&type=5 "To protect your users from potential attacks, users aren’t redirected to a different Salesforce org from your Salesforce org unless the URL is trusted. This limitation includes redirections to the second org’s publicly served pages and content. To allow a link, action, or process to redirect the user to a different Salesforce org that you own, add the target URL to the Trusted URLs for Redirects allowlist.").

To identify blocked redirections from components and pages that were built in Salesforce Classic, use the Trusted URL and Browser Policy Violations list in Setup. See [Manage Trusted URL and Browser Policy Violations](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_csp_violations.htm&release=264.0.0&type=5 "To protect your users, two allowlists specify the URLs that you trust to load resources in Salesforce and the trusted URLs for redirections. Review blocked redirections and the resource requests that your content security policy (CSP) directives blocked. Then, to allow the required resources, update your trusted URLs.").

To get details about blocked redirections, use the Blocked Redirect event type object. The blocked redirect event is free for all customers with a 24-hour data retention period. The event is available in the API but not in the Event Monitoring Analytics app. To collect details for blocked redirections over multiple days, schedule a daily query of the Blocked Redirect event type via REST API.See [Blocked Redirect Event Type](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_eventlogfile_blockedredirect.htm) in Object Reference for the Salesforce Platform.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_warning.png)

Warning To protect your users, we strongly discourage adding top-level Salesforce domains, such as \*.salesforce.com, \*.force.com or \*.file.force.com, to the Trusted URLs for Redirects allowlist.

## Update the Trusted URLs for Redirects Allowlist

Redirections from Salesforce to URLs in this allowlist are always allowed without a warning.

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Trusted URLs for Redirects**.
2. Click **New URL**.
3. Enter a valid URL, and save your changes. For example, `example.com`, `*.example.com`, and `https://example.com`. For detailed formatting rules, including how to use wildcards or add Chrome extensions, see [Manage Trusted URL and Browser Policy Violations](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_csp_violations.htm&release=264.0.0&type=5 "To protect your users, two allowlists specify the URLs that you trust to load resources in Salesforce and the trusted URLs for redirections. Review blocked redirections and the resource requests that your content security policy (CSP) directives blocked. Then, to allow the required resources, update your trusted URLs.").
    
    Don't include placeholders or invalid characters, such as `malformed^url.example.com` and `https://{subdomain}.example.com`.

#### See Also

- [Manage Redirections to External URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_external_redirects.htm&release=264.0.0&type=5 "Protect your users from untrusted external redirections away from Salesforce. First, review which kinds of redirections are automatically restricted and your options for restricting hyperlinks in Salesforce. Add the external URLs that you trust to an allowlist. Then specify what happens when a user clicks a hyperlink that takes them outside your Salesforce org.")