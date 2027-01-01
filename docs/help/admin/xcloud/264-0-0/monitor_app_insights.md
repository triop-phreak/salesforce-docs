---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44f1b189934a4b2baa5bbbfb0b10c195fd4eef2408dcdf30c89f3dca6ec0146e
title: Monitor App Security on the Insights Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/monitor_app_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.monitor_app_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1dfb5e3293bf9c1d38a0a4e4fc6ebbf74fb88c16dd3dc333d1cd44b50105746
description: Use the Insights page to check whether your org's connected apps and external client apps comply with Salesforce's required OAuth and proof-of-possession controls. For apps that you develop, turn on the missing controls to come into compliance with Salesforce requirements. For apps developed elsewhere, contact the app developer and consider disabling the app until the developer updates the security controls. These controls are critical to protecting your org and data from known cyber threats.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Monitor App Security on the Insights Page

Use the Insights page to check whether your org's connected apps and external client apps comply with Salesforce's required OAuth and proof-of-possession controls. For apps that you develop, turn on the missing controls to come into compliance with Salesforce requirements. For apps developed elsewhere, contact the app developer and consider disabling the app until the developer updates the security controls. These controls are critical to protecting your org and data from known cyber threats.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5431e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5431e74 ">To edit local external client apps</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5431e74 ">Create, edit, and delete External Client Apps</td>

          </tr>
        </tbody>
      </table>

The Insights page checks each app against two groups of Salesforce-required controls. An app complies when it meets all three OAuth controls and at least one proof-of-possession control.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_note.png)

Note Apps that are created and controlled by Salesforce don't show up in the Insights page.

**OAuth Controls** All required.

- [Refresh Token Rotation](https://help.salesforce.com/s/articleView?id=005316711&type=1&language=en_US)
- [Proof Key for Code Exchange](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_pkce.htm&language=en_US) (PKCE)
- [Refresh Token Time to Live (TTL)](https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-ac-eca.html)

**Proof of Possession Controls** At least one required.

- [Refresh Token IP Allowlist](https://help.salesforce.com/s/articleView?id=xcloud.set_ip_allowlist_for_refresh_tokens.htm&language=en_US)
- [Demonstrating Proof-of-Possession](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_dpop_guide.htm&language=en_US) (DPoP)

The Insights page shows apps that are local to your org (Local) and apps that were developed elsewhere (Packaged). Apps in your org that you didn't develop show the status of their security controls, but only the app developer can manage them.

1. From Setup, in the Quick Find box, enter Insights, and then select **Insights**.
    
    ![The App Insights page shows security status for a list of external client apps and connected apps.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/identity/images/app_insights.png)
2. To narrow the list, select an **App Type**, or search by name.
3. In the Security Controls column, find apps with failing controls.
4. From that app's actions menu, select **Configure Security Posture**.
5. Review the controls listed in the Security Posture window.
    - If the app's Distribution State is Local, click **Manage App** and turn on the missing controls.
    - If the Distribution State is Packaged, contact the app developer at the address listed in the Security Posture window. To turn off the app until the developer updates it, click **Disable**.