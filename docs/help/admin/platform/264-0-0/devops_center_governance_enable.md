---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe5955f729a2020d31a7169938f6f942d02205e47fe6da160d6784989d805a22
title: Enable Lifecycle Center Governance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_governance_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_governance_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8780e593ab065592fb6d4a6c60d7999b976786377a09b50c936145538a296f32
description: Enable Lifecycle Center Governance to unlock policy controls in your org and start enforcing policies across coding agents.
products:
  - Salesforce Platform
release: "264"
---
# Enable Lifecycle Center Governance

Enable Lifecycle Center Governance to unlock policy controls in your org and start enforcing policies across coding agents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5286e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5286e71 ">To enable Governance:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5286e71 ">Lifecycle Center Admin</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_important.png)

Important Turn on and configure Governance from your hub org. Sandbox orgs can connect to the production hub org to import governance policies.

1. From the App Launcher, find and select **Lifecycle Center**.
2. On the Lifecycle Center home page, click **Manage Features**.
3. Find **Governance** in the list, and turn it on.

Policies are now available in the **Governance** tab.

When you first activate Governance, all policies are active and all rules are enabled by default. You can review and manage them in the **Policies** tab.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note If the **Governance** tab isn't visible by default in existing orgs, go to **Setup**, search for **Tabs**, find the **Governance** tab, and set its visibility to **Default On**.

#### See Also

- [Access Policy Controls](https://help.salesforce.com/s/articleView?id=platform.devops_center_governance_access_policy_controls.htm&release=264.0.0&type=5 "Policy controls is your central workspace for reviewing and managing the governance policies and rules active in your org.")