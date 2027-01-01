---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba2541dc9582d12b049e0a578752d41bed0a6329a1e62543277a26ac0b1b80cd
title: Manage Redirections to External URLs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_external_redirects.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_external_redirects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ebbd5f4b8ac346a326bdb92dcace899f0ef161bbf4363bdc44ba44834f5366d
description: Protect your users from untrusted external redirections away from Salesforce. First, review which kinds of redirections are automatically restricted and your options for restricting hyperlinks in Salesforce. Add the external URLs that you trust to an allowlist. Then specify what happens when a user clicks a hyperlink that takes them outside your Salesforce org.
products:
  - Security
release: "264"
---
# Manage Redirections to External URLs

Protect your users from untrusted external redirections away from Salesforce. First, review which kinds of redirections are automatically restricted and your options for restricting hyperlinks in Salesforce. Add the external URLs that you trust to an allowlist. Then specify what happens when a user clicks a hyperlink that takes them outside your Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

- **[External Redirection Restrictions in Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_external_redirections_understand.htm&release=264.0.0&type=5)**  
    Learn what qualifies as a redirection in Salesforce, when those redirections are blocked, and your options for allowing and restricting redirections.
- **[Identify Cross-Org Urls to Allow for Redirections](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_external_redirections_orgs.htm&release=264.0.0&type=5)**  
    To protect your users from potential attacks, users aren’t redirected to a different Salesforce org from your Salesforce org unless the URL is trusted. This limitation includes redirections to the second org’s publicly served pages and content. To allow a link, action, or process to redirect the user to a different Salesforce org that you own, add the target URL to the Trusted URLs for Redirects allowlist.
- **[Specify Trusted URLs for Redirections](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_external_redirections_specify.htm&release=264.0.0&type=5)**  
    Help your users access ‌external and cross-org URLs via redirections. Add your trusted URLs to the Trusted URLs for Redirects allowlist. Redirections from Salesforce to URLs in that allowlist are always allowed without a warning.
- **[Secure External Redirections from Hyperlinks in Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_external_redirections_secure.htm&release=264.0.0&type=5)**  
    After you populate the Trusted URLs for Redirects allowlist, protect your users from redirections to untrusted URLs. You can warn block redirections that originate from a hyperlink in Salesforce or warn users during those redirections.
- **[Test External Redirections](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_external_redirections_test.htm&release=264.0.0&type=5)**  
    After you update your Trusted URLs for Redirects allowlist, verify that the corresponding redirections are allowed.

#### See Also

- [Limit Interactions with External URLs and Origins](https://help.salesforce.com/s/articleView?id=xcloud.security_external_interactions.htm&release=264.0.0&type=5 "In our connected world, interaction with external websites and origins is a necessity. To protect your network and data, configure allowlists and enable settings that limit how Salesforce and external origins interact. And limit redirections that originate in Salesforce to URLs that you trust.")