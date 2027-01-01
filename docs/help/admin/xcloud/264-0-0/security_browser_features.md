---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29449c583812ed81366b8c1dfe0e24d2df2b967b7e387b8c509a61f985b12b59
title: Control Access to Browser Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_browser_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_browser_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee61679fdd133f5063ed50e4328a7131730a218e377b33cb4682838c7d18af31
description: To control whether requests to an external (non-Salesforce) server or URL can access the user’s camera and microphone, enable the Permissions-Policy HTTP header. Then select when to allow access to each of these browser features.
products:
  - Security
release: "264"
---
# Control Access to Browser Features

To control whether requests to an external (non-Salesforce) server or URL can access the user’s camera and microphone, enable the Permissions-Policy HTTP header. Then select when to allow access to each of these browser features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24938e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24938e57 ">To modify session security settings:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24938e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Session Settings**.
2. In the Browser Feature Permissions section, select **Include Permissions-Policy HTTP header**.
    
    When this setting is disabled, all external apps and websites loaded from Salesforce can access the user’s camera and microphone.
3. For Camera and Microphone, select when requests from Salesforce can access the browser feature.
    1. For the most granular control over access to this browser feature, select **Trusted URLs Only**.
        
        After you select this recommended setting, specify trusted URLs and the browser features that they can access from the Trusted URLs Setup page.
    2. To grant access to this browser feature for all external apps and websites loaded from Salesforce, select **Always**.
    3. To block access to the browser feature for all external apps and websites loaded from Salesforce, select **Never**.
        
        If you select Never, even scripts from Salesforce domains can’t access the browser feature.
4. Save your changes.

#### See Also

- [Manage Trusted URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_manage.htm&release=264.0.0&type=5 "Specify the URLs that you trust to interact with your users and network. Use Content Security Policy (CSP) directives to control the types of resources that Lightning components, third-party APIs, and WebSocket connections can load from each trusted URL. If you enabled the Permissions-Policy HTTP header in Session Settings, you can also control which URLs can access browser features from Salesforce.")