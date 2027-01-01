---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f3e3fddd5e064357dc8ebc14b0e3835a5a9b118adafcdd55097b9b0921e3923
title: Test External Redirections
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_trusted_urls_external_redirections_test.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_external_redirections_test.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff1c5f2ddd615baf4a61e7898020628ef3592b9ae68b223d6cc1b6c6a7b7fb73
description: After you update your Trusted URLs for Redirects allowlist, verify that the corresponding redirections are allowed.
products:
  - Security
release: "264"
---
# Test External Redirections

After you update your Trusted URLs for Redirects allowlist, verify that the corresponding redirections are allowed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

To understand where and when Salesforce restricts redirections based on the Trusted URLs for Redirects allowlist, see [External Redirection Restrictions in Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_external_redirections_understand.htm&release=264.0.0&type=5 "Learn what qualifies as a redirection in Salesforce, when those redirections are blocked, and your options for allowing and restricting redirections.")

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_tip.png)

Tip If a redirection fails after you add the base URL to the Trusted URLs for Redirects allowlist, check the blocked URL string for malformation or other issues, such as a typo in the string.

1. If you know the action or link that redirects users to an allowed URL, initiate the redirection from within Salesforce.
2. To test multiple URLs in succession, you can test the redirection from your browser.
    
    1. Log in to Salesforce.
    2. In the browser address bar, delete the URL path: the characters after the first forward slash (/).
    3. Replace the path by entering this string: `?startURL=targetUrl`.
    
    If the redirection is allowed, you’re redirected to targetUrl. If the redirection is blocked, you get an Invalid Page Redirection error.
    
    Here’s an example of an Invalid Page Redirection error.
    
    ![Invalid page redirection error](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/session/invalid_page_redirection.png)

![Testing Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_example.png)

Testing Example

To allow redirections from production to sites in your sandbox, you added https://mycompany--uat.sandbox.my.site.com to your Trusted URLs for Redirects allowlist in production. You also decided not to allow redirections from your production org to files in that sandbox, which are hosted on this URL: https://mycompany--uat.sandbox.file.force.com

After you log in to your production org, the browser address bar contains this URL: https://mycompany.lightning.force.com/lightning/page/home.

To test redirections to the allowed sandbox site URL, you delete lightning/page/home from the URL in the browser bar and replace it with ?startURL=https://mycompany--uat.sandbox.my.site.com. The new URL is https://mycompany.lightning.force.com/?startURL=https://mycompany--uat.sandbox.my.site.com. Because the target URL is on the allowlist, when you press Enter, you’re redirected to the sandbox site.

To test redirections to the blocked sandbox content URL, you modify the URL in the browser address bar to https://mycompany.lightning.force.com/?startURL=https://mycompany--uat.sandbox.file.force.com. Because the target URL isn’t on the allowlist, when you hit Enter, you get an Invalid Page Redirection error.

#### See Also

- [Manage Redirections to External URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_external_redirects.htm&release=264.0.0&type=5 "Protect your users from untrusted external redirections away from Salesforce. First, review which kinds of redirections are automatically restricted and your options for restricting hyperlinks in Salesforce. Add the external URLs that you trust to an allowlist. Then specify what happens when a user clicks a hyperlink that takes them outside your Salesforce org.")
- [Manage Trusted URL and Browser Policy Violations](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_csp_violations.htm&release=264.0.0&type=5 "To protect your users, two allowlists specify the URLs that you trust to load resources in Salesforce and the trusted URLs for redirections. Review blocked redirections and the resource requests that your content security policy (CSP) directives blocked. Then, to allow the required resources, update your trusted URLs.")