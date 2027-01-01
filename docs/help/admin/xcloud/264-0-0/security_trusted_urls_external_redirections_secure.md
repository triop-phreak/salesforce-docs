---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a59521397b1b0f3f8fd5a902ae9d859bf3e27a9bc00dde6061438199a9859cb7
title: Secure External Redirections from Hyperlinks in Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_trusted_urls_external_redirections_secure.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_external_redirections_secure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79089bdea00916050c8de7fcff68170db73b1485e75b2dedf0a640a9650e0332
description: After you populate the Trusted URLs for Redirects allowlist, protect your users from redirections to untrusted URLs. You can warn block redirections that originate from a hyperlink in Salesforce or warn users during those redirections.
products:
  - Security
release: "264"
---
# Secure External Redirections from Hyperlinks in Salesforce

After you populate the Trusted URLs for Redirects allowlist, protect your users from redirections to untrusted URLs. You can warn block redirections that originate from a hyperlink in Salesforce or warn users during those redirections.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d103038e32">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103038e32 ">To modify session settings:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103038e32 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

These settings apply when a user clicks a hyperlink when the target URL isn’t on the Trusted URLs for Redirects allowlist. The availability and behavior of this feature varies based on whether the user accesses Salesforce via Lightning Experience or Salesforce Classic.

Regardless of these settings, if the target URL fails a syntax check, the redirection is blocked.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note Secure redirections to untrusted URLs in Lightning Experience is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written [Unified Pilot Agreement](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992) if executed by Customer, and applicable terms in the Product Terms Directory. Use of this pilot or beta service is at the Customer's sole discretion.

1. Before you enable this feature, [specify the URLs that you trust for external redirections](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_external_redirections_specify.htm&release=264.0.0&type=5 "Help your users access ‌external and cross-org URLs via redirections. Add your trusted URLs to the Trusted URLs for Redirects allowlist. Redirections from Salesforce to URLs in that allowlist are always allowed without a warning.").
2. To secure redirections for users who access Salesforce via Lightning Experience, from Setup, find and select **Trusted URLs for Redirects**. Then for Redirections to Untrusted URLs (Beta), select an option.
    - To show a warning message that requires these users to confirm that they want to leave the current page before they’re redirected, select **With user’s permission**.
        
        ![Warning message for redirections to an untrusted URL.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/session/redirection_warning.png)
    - To block redirections to untrusted external URLs for these users, select **Never**.
        
        A message informs the user that they can’t access the page because the external site isn’t trusted.
        
        ![Message for a blocked redirection.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/session/redirection_blocked.png)
3. To secure redirections for users who use Salesforce Classic, from Setup, find and select **Session Settings**. Under External Redirections, select an option in the Allow redirections to untrusted external URLs field.
    
    In Salesforce Classic, the messages open in a new browser tab.
    
    - To show a warning message that requires these users to confirm that they want to leave the current page before they’re redirected, select **With user’s permission**.
        
        For users who access Salesforce via Salesforce Classic, the warning message includes an option for the user to trust the URL in the future.
        
        ![Salesforce Classic warning message for redirections to an untrusted URL.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/session/redirection_warning_classic.png)
    - To block redirections to untrusted external URLs for these users, select **Never**.
        
        A message informs the user that they can’t access the page because the external site isn’t trusted.
        
        ![Salesforce Classic Message for a blocked redirection.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/session/redirection_blocked_classic.png)

If you select **Never** for either setting, to reduce end-user frustration and potential broken functionality, consider allowlisting all URLs for your other Salesforce orgs and custom domains. See [Identify Cross-Org Urls to Allow for Redirections](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_external_redirections_orgs.htm&release=264.0.0&type=5 "To protect your users from potential attacks, users aren’t redirected to a different Salesforce org from your Salesforce org unless the URL is trusted. This limitation includes redirections to the second org’s publicly served pages and content. To allow a link, action, or process to redirect the user to a different Salesforce org that you own, add the target URL to the Trusted URLs for Redirects allowlist.").

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_warning.png)

Warning The Always option isn’t recommended for these settings, because it allows redirections to untrusted external URLs without a warning.

#### See Also

- [Manage Redirections to External URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_external_redirects.htm&release=264.0.0&type=5 "Protect your users from untrusted external redirections away from Salesforce. First, review which kinds of redirections are automatically restricted and your options for restricting hyperlinks in Salesforce. Add the external URLs that you trust to an allowlist. Then specify what happens when a user clicks a hyperlink that takes them outside your Salesforce org.")