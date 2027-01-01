---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae7741cef8e417cd3373d9e916a1add9709b71a5749cc368770d2e07c5239275
title: Protect Your Org with Updated CSP Directives
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_trusted_urls_csp_directives_updated.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_csp_directives_updated.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0d10756dcd7d157117fc6ada480e99ed93134564fd1626464810876e23d2cc9
description: To help protect your org from cross-site scripting and other code-injection attacks, Salesforce updated the delivered content security policy (CSP) directives for Lightning pages in Summer ’24. If your production org was created before June 2024, enable a setting to adopt the latest directives.
products:
  - Security
release: "264"
---
# Protect Your Org with Updated CSP Directives

To help protect your org from cross-site scripting and other code-injection attacks, Salesforce updated the delivered content security policy (CSP) directives for Lightning pages in Summer ’24. If your production org was created before June 2024, enable a setting to adopt the latest directives.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110614e47">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110614e47 ">To modify session security settings:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110614e47 ">Customize Application</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110614e47 ">Access the CSP Violation event type object:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110614e47 ">
              <p>View Event Log Files and API Enabled</p>
              <p>OR</p>
              <p style="margin-bottom:0;">View All Data</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110614e47 ">To create, read, update, and delete trusted URLs:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110614e47 ">Customize Application AND Modify All Data</td>
          </tr>
        </tbody>
      </table>

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_warning.png)

Warning Before you enable this setting in production, we highly recommend that you test this change in a sandbox.

The updated CSP directives can prevent externally hosted fonts and images from loading on your Lightning pages. This change can also prevent external websites from loading within an iframe on your Lightning pages.

Although this change can affect all customers, it can have the most significant impact in orgs with a My Domain login URL that ends in .my-salesforce.com and in Government Cloud—Defense orgs.

1. To review the resource requests that are blocked with this change, use the CSP Violation event type object.
    
    That event type captures all blocked and potentially blocked resources based on your CSP settings. Resource requests impacted by this change have a DISPOSITION of is `report` in that event log. See [CSP Violation Event Type](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_eventlogfile_cspviolation.htm) in Object Reference for the Salesforce Platform.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_tip.png)
    
    Tip The CSP violation event is free for all customers with a 24-hour data retention period. The event is available in the API but not in the Event Monitoring Analytics app. To collect details for CSP violations over multiple days, schedule a daily query of the Blocked Redirect event type via REST API.
2. Enable the new CSP directives.
    
    In orgs created in Summer ’24 and later, this setting is enabled by default.
    
    1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Session Settings**.
    2. Select **Adopt updated CSP directives** and save your changes.
    
    This setting has no impact on the Trusted URLs for your org or the related CSP directives. The change occurs within delivered Salesforce code.
3. To remediate issues on your Lightning pages, update your Trusted URLs. See [Manage Trusted URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_manage.htm&release=264.0.0&type=5 "Specify the URLs that you trust to interact with your users and network. Use Content Security Policy (CSP) directives to control the types of resources that Lightning components, third-party APIs, and WebSocket connections can load from each trusted URL. If you enabled the Permissions-Policy HTTP header in Session Settings, you can also control which URLs can access browser features from Salesforce.").
    1. To allow a blocked image, add or update a Trusted URL and enable the img-src (image) CSP directive.
    2. To allow a blocked front, add or update a Trusted URL and enable the font-src (fonts) CSP directive.
    3. To allow framing of an external website, add or update a Trusted URL and enable the frame-src (iframe content) CSP directive.

#### See Also

- [Manage Trusted URL and Browser Policy Violations](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_csp_violations.htm&release=264.0.0&type=5 "To protect your users, two allowlists specify the URLs that you trust to load resources in Salesforce and the trusted URLs for redirections. Review blocked redirections and the resource requests that your content security policy (CSP) directives blocked. Then, to allow the required resources, update your trusted URLs.")
- [Manage Trusted URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_manage.htm&release=264.0.0&type=5 "Specify the URLs that you trust to interact with your users and network. Use Content Security Policy (CSP) directives to control the types of resources that Lightning components, third-party APIs, and WebSocket connections can load from each trusted URL. If you enabled the Permissions-Policy HTTP header in Session Settings, you can also control which URLs can access browser features from Salesforce.")