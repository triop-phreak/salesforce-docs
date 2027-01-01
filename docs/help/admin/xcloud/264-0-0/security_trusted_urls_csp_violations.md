---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de5dcb736237b41312f0859ae1fbc4917cacac337ed0d07b648f064a261f0984
title: Manage Trusted URL and Browser Policy Violations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_trusted_urls_csp_violations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_csp_violations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a1f8dfd863eb7b94947a386f45e38e33d420206c8b11154742ce4bf9ff26ab4
description: To protect your users, two allowlists specify the URLs that you trust to load resources in Salesforce and the trusted URLs for redirections. Review blocked redirections and the resource requests that your content security policy (CSP) directives blocked. Then, to allow the required resources, update your trusted URLs.
products:
  - Security
release: "264"
---
# Manage Trusted URL and Browser Policy Violations

To protect your users, two allowlists specify the URLs that you trust to load resources in Salesforce and the trusted URLs for redirections. Review blocked redirections and the resource requests that your content security policy (CSP) directives blocked. Then, to allow the required resources, update your trusted URLs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Developer</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59756e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59756e69 ">To view, filter, and delete Trusted URL and Browser Policy violations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59756e69 ">Customize Application AND Modify All Data</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59756e69 ">To create, read, update, and delete trusted URLs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59756e69 ">Customize Application AND Modify All Data</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59756e69 ">To edit session settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59756e69 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59756e69 ">Access the Blocked Redirect or CSP Violation event type object:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59756e69 ">
              <p>View Event Log Files and API Enabled</p>
              <p>OR</p>
              <p style="margin-bottom:0;">View All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

## Work the Trusted URL and Browser Policy Violations List

To manage blocked redirections and CSP violations, use the Trusted URL and Browser Policy Violation List in Setup.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note To help preserve performance, if your org generates a high volume of CSP violations or blocked redirections over a short period, some of those events can fail to be captured on the Manage Trusted URL and Browser Policy Violations list.

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Trusted URL and Browser Policy Violations**.
    
    The Trusted URL and Browser Policy Violations list includes an entry for each unique violation that occurred within the last seven days. For example, if Salesforce blocks a redirection to https://www.example.com and then Salesforce blocks and records an attempt to load https://www.example.com in an iframe, those events each get one entry on the list. However, multiple attempts to redirect a user to https://www.example.com are logged as only one violation.
    
    ![The violations list with example violations.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/session/trusted_urls_violations_list.png)
    
    The list includes these columns.
    
    Untrusted URL
    
    The URL associated with the request. For blocked redirections, this field includes the path. For example, `https://downloads.example.com/42AX58Q91.pdf`. For CSP violations, the path isn't included. For example, if a blocked requested resource is an image with the URL https://www.example.com/images/image1.png, the URL on the CSP Violations list is https://www.example.com.
    
    Violation Type
    
    Column name: Violation Type. The violation type. Possible values are:
    
    - Blocked Redirection—At least one redirection to this URL was blocked because the blocked URL isn’t on the Trusted URLs for Redirects allowlist.
    - img-src (image)—At least one request to load an image file from the URL was blocked, because the untrusted URL isn’t on the Trusted URLs allowlist with the img-src CSP directive.
    - font-src (fonts)—At least one request to load a font from the URL was blocked, because the untrusted URL isn’t on the Trusted URLs allowlist with the font-src CSP directive.
    - frame-src (iframe content)—At least one request to load content in an iframe that originated from the URL was blocked, because the untrusted URL isn’t on the Trusted URLs allowlist with the frame-src CSP directive.
    - Malformed URL—At least one redirection to this URL was blocked because the target URL failed a syntax check. Examples of malformed URLs that fail a syntax check are https://malformed^url.example.com and https://mydomain.lightning.force.com/$test61'3.
    
    CSP Context
    
    The CSP context for the request. The context controls which pages can load content from this trusted URL.
    
    CSP violations in the list are always related to a Lightning Experience page. Those violations have a CSP context of `Lightning`. For blocked redirections, the CSP context is always `Not Applicable`.
    
    Impact
    
    Salesforce occasionally enables the `Content-Security-Policy-Report-Only` header to help you identify potential violations if you adopt stricter CSP configurations. Those conditional violations are recorded as report-only until the stricter policies are enabled.
    
    Distinguish between enforced and reported violations with the impact field.
    
    - Blocked—The policy was enforced and prevented the resource from loading. The impact of blocked redirections and malformed URLs is always Blocked.
    - Reported—The resource request is blocked only when stricter CSP settings are configured. For example, some resource requests associated with the frame-src (iframe content), font-src (fonts), and img-src (image) violation types aren’t blocked unless the Adopt updated CSP directives setting is enabled in Session Settings.
    
    In orgs created in Spring ’26 and later, the Impact field is on the list view by default. In orgs created before Spring ’26, add the field to the list view.
    
    Last Violation Date
    
    The latest recorded date of a violation for this untrusted URL, violation type, and CSP context.
    
    This field is updated daily.
2. To remove an item from the Trusted URLs and Browser Policy Violations list, click ![The dropdown arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/resources-global/_corporate/images/dropdown.png), and then select **Delete**.
    
    When you remove an item from the Trusted URLs and Browser Policy Violations list, no change is made to your trusted URL allowlists. Only the logged event is removed. If your allowlists still block those requests or redirections, a new entry appears on the violations list the next time a matching request occurs.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)
    
    Note To help you manage the list, a daily process deletes violations that haven’t occurred within the last seven days. To track violations over time, schedule daily queries of the Blocked Redirect and CSP Violations event types.
3. To clear the logged violations for all URLs, click **Clear Violations Log**, and then confirm your decision.

## Manage CSP Violations

Content Security Policy (CSP) directives control the types of resources that Lightning components, third-party APIs, and WebSocket connections can load from each trusted URL. A CSP violation occurs when a resource request from a Lightning Experience page is blocked based on the CSP directives for your Trusted URLs.

1. To view only content security policy (CSP) violations, filter the list on the violation type.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_tip.png)
    
    Tip For quick access, create a custom list view with this filter.
    
    1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Trusted URL and Browser Policy Violations**.
    2. Filter the list.
    3. For Field, select **Violation Type**.
    4. For Operator, select **equals**.
    5. In the Value field, select **img-src (image)**, **frame-src (iframe content)**, and **font-src (fonts)**.
    6. Click **Done**, then save the filter.
2. To get information about all blocked resource requests from Lightning Experience pages based on your content security policy, use the CSP Violation event type object.
    
    The CSP Violation event type captures all blocked and potentially blocked resources based on your CSP settings. That event type also captures violations of CSP directives that don’t appear in the Trusted URL and Browser Policy Violation list. For example, violations of the `media-src` (audio and video) and the `style-src` (style sheets) directives.
    
    See [CSP Violation Event Type](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_eventlogfile_cspviolation.htm) in Object Reference for the Salesforce Platform.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_tip.png)
    
    Tip The CSP Violation event is available at no extra cost for all customers with a 24-hour data retention period. The event is available in the API but not in the Event Monitoring Analytics app. To collect details for CSP violations over multiple days, schedule a daily query of the CSP Violation event type via REST API.
3. To allow a CSP directive for a URL, add the untrusted URL to the Trusted URLs allowlist.
    1. On the Trusted URL and Browser Policy Violations list, note the untrusted URL, violation type, and CSP context.
        
        The violation type is the CSP directive.
    2. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Trusted URLs**.
    3. On the Trusted URLs Setup page, check for an existing entry for the URL and context.
    4. Either edit the existing trusted URL or add a new trusted URL and select the CSP directives to allow.
        
        See [Manage Trusted URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_manage.htm&release=264.0.0&type=5 "Specify the URLs that you trust to interact with your users and network. Use Content Security Policy (CSP) directives to control the types of resources that Lightning components, third-party APIs, and WebSocket connections can load from each trusted URL. If you enabled the Permissions-Policy HTTP header in Session Settings, you can also control which URLs can access browser features from Salesforce.").
    5. To verify the change, test the Lightning page that loads the font, image, or framed content. Or set up a test Lightning page that loads the previously blocked resource from the newly trusted URL.
4. To use the latest CSP directives delivered in Salesforce-authored code, enable a session setting.
    
    Some of the resource requests associated with trusted URL violations with a type of frame-src (iframe content), font-src (fonts), or img-src (image) aren’t blocked unless a session setting is enabled.
    
    If your org was created in Summer ’24 or later, this setting is enabled by default.
    
    1. To review the resource requests that are blocked with this change, look for violations with an Impact of Reported.
        
        If you scheduled a query of the CSP Violations Event Type to collect details about violations over multiple days, then resource requests impacted by this change have a DISPOSITION of `report` in that event log. See [CSP Violation Event Type](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_eventlogfile_cspviolation.htm) in Object Reference for the Salesforce Platform.
    2. To block the resource requests associated with these violations, in Setup, find and select **Session Settings**. Then select **Adopt updated CSP directives** and save your changes.

## Manage Blocked Redirections

The violations list captures blocked redirections from Salesforce to untrusted URLs and malformed URLs. However, not every blocked redirection is logged. To understand which redirections are blocked and logged, see [External Redirection Restrictions in Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_external_redirections_understand.htm&release=264.0.0&type=5 "Learn what qualifies as a redirection in Salesforce, when those redirections are blocked, and your options for allowing and restricting redirections.").

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_tip.png)

Tip For quick access, create custom list views for the suggested filters.

1. To view only blocked redirections to valid URLs, filter the list view.
    1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Trusted URL and Browser Policy Violations**.
    2. Filter the list.
    3. For Field, select **Violation Type**.
    4. For Operator, select **equals**.
    5. For Value, select **Blocked Redirection**.
2. To view only blocked redirections to malformed URLs, filter the list view.
    
    Examples of malformed URLs that fail a syntax check are https://malformed^url.example.com and https://mydomain.lightning.force.com/$test61'3.
    
    1. Filter the list.
    2. For Field, select **Violation Type**.
    3. For Operator, select **equals**.
    4. For Value, select **Malformed URL**.
3. To get more information about a blocked redirection, including where the redirection originated, use the Blocked Redirect event type object.
    
    1. To locate where the blocked redirection originated, use the ORIGIN field.
        
        For example, if a form on an Experience Cloud Visualforce site page redirects a user to an untrusted URL via the `saveURL` parameter, then ORIGIN contains the base URL of that site.
    
    See [Blocked Redirect Event Type](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_eventlogfile_blockedredirect.htm) in Object Reference for the Salesforce Platform
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_tip.png)
    
    Tip The Blocked Redirect event is available at no extra cost for all customers with a 24-hour data retention period. The event is available in the API but not in the Event Monitoring Analytics app. To collect details for blocked redirections over multiple days, schedule a daily query of the Blocked Redirect event type via REST API.
4. To search for blocked redirections to other Salesforce orgs, filter the list on the Untrusted URL field with the contains operator and a comma-delimited list of these top-level domains.
    
    An example of a blocked redirection to another Salesforce org is when a user clicks a link in a sandbox that includes a redirection to a production URL.
    
    1. Filter the list.
    2. For Field, select **Untrusted URL**.
    3. For Operator, select **contains**.
    4. For Value, enter **.force.com, .forceusercontent.com, .force-user-content.com, .salesforce.com, .salesforceliveagent.com, .salesforce-experience.com, .salesforce-hub.com, .salesforce-scrt.com, .salesforce-setup.com, .salesforce-sites.com, .sfdcopens.com, .site.com, .trailhead.com**.
    
    To understand where each of these domains is used, see [Allow the Required Domains](https://help.salesforce.com/s/articleView?id=xcloud.setup_domains.htm&release=264.0.0&type=5 "To enable your users to access Salesforce, you must add the standard Salesforce domains to your list of allowed domains.").
5. To search for redirections to legacy Salesforce host names, apply a filter on the Untrusted URL field with the contains operator and a comma-delimited list of these top-level domains.
    
    Legacy host names were used in orgs without enhanced domains. If your org was created in July 2022 or later, your org had enhanced domains by default. For more information, see [Prepare for the End of Redirections for Non-Enhanced Domains](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_redirections_non_enhanced.htm&language=en_US).
    
    1. Filter the list.
    2. For Field, select **Untrusted URL**.
    3. For Operator, select **contains**.
    4. For Value, enter **.documentforce.com, .lightning.com, .salesforce-communities.com, .sfdc.sh.visualforce.com**.
    
    To understand where each of these domains is used, see [Allow the Required Domains](https://help.salesforce.com/s/articleView?id=xcloud.setup_domains.htm&release=264.0.0&type=5 "To enable your users to access Salesforce, you must add the standard Salesforce domains to your list of allowed domains.").
6. To allow a blocked redirection, add the untrusted URL to the Trusted URLs for Redirects allowlist.
    1. Before you allow a blocked redirection, review and validate the URL.
        
        The Blocked Redirection violation type includes attempted redirections to malformed URLs. Examples of malformed URLs include https://mydomain.lightning.force.com/&/'"teste-efx-15, which contains invalid characters in the path, and Set-Cookie:cookie1=cookie1, which isn’t a valid method to set a cookie as part of a redirection.
    2. On the Trusted URL and Browser Policy Violations list, note the untrusted URL.
    3. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Trusted URLs for External Redirects**.
    4. Click **New URL**.
    5. Enter the URL, and save your changes.
    6. Test your changes. See [Test External Redirections](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_external_redirections_test.htm&release=264.0.0&type=5 "After you update your Trusted URLs for Redirects allowlist, verify that the corresponding redirections are allowed.").

#### See Also

- [Edit List View Filters](https://help.salesforce.com/s/articleView?id=xcloud.customviews_edit_filters_parent.htm&type=5&language=en_US)
- [Manage Trusted URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_manage.htm&release=264.0.0&type=5 "Specify the URLs that you trust to interact with your users and network. Use Content Security Policy (CSP) directives to control the types of resources that Lightning components, third-party APIs, and WebSocket connections can load from each trusted URL. If you enabled the Permissions-Policy HTTP header in Session Settings, you can also control which URLs can access browser features from Salesforce.")
- [Manage Redirections to External URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_external_redirects.htm&release=264.0.0&type=5 "Protect your users from untrusted external redirections away from Salesforce. First, review which kinds of redirections are automatically restricted and your options for restricting hyperlinks in Salesforce. Add the external URLs that you trust to an allowlist. Then specify what happens when a user clicks a hyperlink that takes them outside your Salesforce org.")
- [Identify Cross-Org Urls to Allow for Redirections](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_external_redirections_orgs.htm&release=264.0.0&type=5 "To protect your users from potential attacks, users aren’t redirected to a different Salesforce org from your Salesforce org unless the URL is trusted. This limitation includes redirections to the second org’s publicly served pages and content. To allow a link, action, or process to redirect the user to a different Salesforce org that you own, add the target URL to the Trusted URLs for Redirects allowlist.")