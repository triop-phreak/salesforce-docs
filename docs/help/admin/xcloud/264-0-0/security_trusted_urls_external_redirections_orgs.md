---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11dea7918af6ec0d671426d9939adc9b11d65c764d246b57fd5282fbee931f30
title: Identify Cross-Org Urls to Allow for Redirections
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_trusted_urls_external_redirections_orgs.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_external_redirections_orgs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b75c234787634fc313b5d4eb481fb3760046a5005794e3f2946d1696964efe5f
description: To protect your users from potential attacks, users aren’t redirected to a different Salesforce org from your Salesforce org unless the URL is trusted. This limitation includes redirections to the second org’s publicly served pages and content. To allow a link, action, or process to redirect the user to a different Salesforce org that you own, add the target URL to the Trusted URLs for Redirects allowlist.
products:
  - Security
release: "264"
---
# Identify Cross-Org Urls to Allow for Redirections

To protect your users from potential attacks, users aren’t redirected to a different Salesforce org from your Salesforce org unless the URL is trusted. This limitation includes redirections to the second org’s publicly served pages and content. To allow a link, action, or process to redirect the user to a different Salesforce org that you own, add the target URL to the Trusted URLs for Redirects allowlist.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d68989e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68989e54 ">To view, filter, and delete Trusted URL and Browser Policy violations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68989e54 ">Customize Application AND Modify All Data</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68989e54 ">Access the Blocked Redirect event type object:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68989e54 ">
              <p>View Event Log Files and API Enabled</p>
              <p>OR</p>
              <p style="margin-bottom:0;">View All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

## Review When Redirections Are Restricted

Not every URL for your other Salesforce orgs requires an entry on the Trusted URLs for Redirects allowlist. To learn where the allowlist applies, see [External Redirection Restrictions in Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_external_redirections_understand.htm&release=264.0.0&type=5 "Learn what qualifies as a redirection in Salesforce, when those redirections are blocked, and your options for allowing and restricting redirections.").

## What Qualifies as a Cross-Org Redirection

Cross-org redirections are a special type of redirection that occurs when the user is redirected from one Salesforce org to another org. For example, when the user is redirected from production to a sandbox.

Some cross-org redirections are also cross-origin redirections, meaning that they point to another domain. For example, from `MyDomainName--UAT.sandbox.lightning.force.com` to `MyDomainName.my.salesforce.com`. Others point to the same root domain, such as force.com in a redirection from `MyDomainName--UAT.lightning.force.com` to `MyDomainName--UAT.sandbox.lightning.force.com`. In all cases, the user is redirected away from the originating org to another Salesforce org.

## Determine the Specific Cross-Org URLs to Trust

Now that you understand cross-org redirections and when those redirections are blocked, find the cross-org URLs to allow for redirections from your org.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_warning.png)

Warning To protect your users, we strongly discourage adding top-level Salesforce domains, such as \*.salesforce.com, \*.force.com, or in this case, \*.file.force.com, to the Trusted URLs for Redirects allowlist.

1. To identify blocked cross-org redirections, filter the Trusted URL and Browser Policy Violation list in Setup.
    
    1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Trusted URL and Browser Policy Violations**.
    2. Filter the list.
    3. For Field, select **Untrusted URL**.
    4. For Operator, select **contains**.
    5. For Value, enter **.force.com, .forceusercontent.com, .force-user-content.com, .salesforce.com, .salesforceliveagent.com, .salesforce-experience.com, .salesforce-hub.com, .salesforce-scrt.com, .salesforce-setup.com, .salesforce-sites.com, .sfdcopens.com, .site.com, .trailhead.com**.
        
        Alternatively, you can search for each of those domains in the BLOCKED\_URI\_DOMAIN field on the Blocked Redirect event type.
    
    To understand where each of these domains is used, see [Allow the Required Domains](https://help.salesforce.com/s/articleView?id=xcloud.setup_domains.htm&release=264.0.0&type=5 "To enable your users to access Salesforce, you must add the standard Salesforce domains to your list of allowed domains.").
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)
    
    Note the Trusted URL and Brower Policy Violations list includes blocked redirections that occurred within the last seven days. To track blocked redirections over time, schedule a daily query of the Blocked Redirect event type. To understand which blocked redirections Salesforce tracks, see [External Redirection Restrictions in Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_external_redirections_understand.htm&release=264.0.0&type=5 "Learn what qualifies as a redirection in Salesforce, when those redirections are blocked, and your options for allowing and restricting redirections.").
2. To determine where the blocked redirection originated, use the ORIGIN field on the Blocked Redirect event type object.
    
    For example, if a form on an Experience Cloud Visualforce site page redirects a user to an untrusted URL via the `saveURL` parameter, ORIGIN contains the base URL of that site. This information isn’t available in the Trusted URL and Browser Policy Violations list in Setup.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_tip.png)
    
    Tip The blocked redirect event is free for all customers with a 24-hour data retention period. The event is available in the API but not in the Event Monitoring Analytics app. To collect details for blocked redirections over multiple days, schedule a daily query of the Blocked Redirect event type via REST API.
    
    See [Blocked Redirect Event Type](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_eventlogfile_blockedredirect.htm) in Object Reference for the Salesforce Platform.
3. To avoid unnecessary redirections, update incorrect links.
    
    If you use hard-coded links, that link can be copied from production to a sandbox, resulting in an incorrect URL. For example, on a Visualforce page in a sandbox, you find a link to a file that lives in production. To link to the file in the sandbox instead, update the link to use the corresponding sandbox URL. Use relative or dynamically generated URLs whenever possible.
4. If you set the Allow redirections to untrusted external URLs field in Session Settings to Never, consider allowlisting all URLs for your other Salesforce orgs.
    
    With that configuration, redirections from hyperlinks in URL and Long Text Area fields in Salesforce are blocked unless the target URL is on the Trusted URLs for Redirects allowlist. Also, those blocked redirections aren’t captured in the Trusted URL and Browser Policy Violations list. If you allowlist all the URLs for your other Salesforce orgs, you can reduce end-user frustration and potential broken functionality.
5. Include your custom domains in the list of URLs to allow.
    
    A custom domain is a domain that you own, such as https://www.example.com, that serves content from your Experience Cloud sites or Salesforce Sites. You can find your custom domains on the Domains page in Setup.
6. Collect a list of the cross-org URLs to allow.
    
    These formats are accepted in the Trusted URLs for Redirects allowlist: example.com, \*.example.com, and https://example.com.
    
    If you use a wildcard to allow redirections to your other Salesforce orgs, make sure that the value after the wildcard is unique to the org that you trust. Usually this approach requires that the trusted URL includes the My Domain name of the trusted org. For example, to trust `https://MyDomainName.file.force.com`, trust the full URL or `*.MyDomainName.file.force.com`.

#### See Also

- [Manage Redirections to External URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_external_redirects.htm&release=264.0.0&type=5 "Protect your users from untrusted external redirections away from Salesforce. First, review which kinds of redirections are automatically restricted and your options for restricting hyperlinks in Salesforce. Add the external URLs that you trust to an allowlist. Then specify what happens when a user clicks a hyperlink that takes them outside your Salesforce org.")
- [Manage Trusted URL and Browser Policy Violations](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_csp_violations.htm&release=264.0.0&type=5 "To protect your users, two allowlists specify the URLs that you trust to load resources in Salesforce and the trusted URLs for redirections. Review blocked redirections and the resource requests that your content security policy (CSP) directives blocked. Then, to allow the required resources, update your trusted URLs.")
- [Custom Domains](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt.htm&type=5&language=en_US)