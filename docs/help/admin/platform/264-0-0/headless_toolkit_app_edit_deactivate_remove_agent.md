---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e42a80f4148ff7e39b1cf52fd198206118a908336fcfb27d523541635102371a
title: Edit, Deactivate, or Remove an Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/headless_toolkit_app_edit_deactivate_remove_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_edit_deactivate_remove_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 120a8e5018ee9014f9c1d9deec0a129205a1a1c5cd7d706ea9834de0bf37cd35
description: Keep each registered agent's identity accurate as its job, owner, and users change. Deactivate an agent to pause it while you make changes, or remove agents that your company no longer uses.
products:
  - Salesforce Platform
release: "264"
---
# Edit, Deactivate, or Remove an Agent

Keep each registered agent's identity accurate as its job, owner, and users change. Deactivate an agent to pause it while you make changes, or remove agents that your company no longer uses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter Suite</strong>, <strong>Pro Suite</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Core</strong>, <strong>Advanced</strong>, and <strong>Max</strong> Editions. Also available with an upgrade in <strong>Professional</strong> and <strong>Performance</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d321e90">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d321e90 ">To edit, deactivate, or remove an agent</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d321e90 "><code>ManageAgenticIdentity</code></td>

          </tr>
        </tbody>
      </table>

An agent's registration reflects the agent's job when you register it, but jobs change. A team lead moves to another role, a different group of users starts working with the agent, or your company moves to an identity provider. Edit the agent's registration so that its accountable user, its users, and how it authenticates stay current.

When your company stops using an agent, remove its registration so that it no longer acts for your users. To turn off an agent for a while without removing it, deactivate it instead.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless_toolkit_app-264-0-0-production-enus/28d5643e-d4f6-41fe-93dd-afc89dcd203f/images/icon_note.png)

Note Deactivation temporarily stops an agent from acting, and deregistering deletes the agent’s registration permanently. When you deregister an agent, you can’t restore it’s registration. You’ll need to register the agent again.

## Edit an Agent's Registration

Update a registered agent's settings, such as its accountable user or the users who work with it, when the agent's job changes.

1. In the Headless Toolkit App, open Agent Identity under Secure.
2. In the agent's row, click the actions menu (⋯), and then select Edit Registration. Or open the agent, and then click Edit.
3. Change the agent's settings.
4. Save your changes.

## Deactivate an Agent

If you need to stop an agent while editing its settings, deactivate the registered agent.

1. In the Headless Toolkit App, open Agent Identity under Secure.
2. Deactivate the agent.
    - In the agent's row, click the actions menu (⋯), and then select **Deactivate Registration** and confirm deactivation.
    - Open the agent, and then click **Deactivate** and confirm deactivation.

## Remove an Agent

When your company no longer uses a third-party agent, deregister it in the Headless Toolkit App so that it stops acting for your users.

1. In the Headless Toolkit App, open Agent Identity under Secure.
2. Deregister the agent.
    - In the agent's row, click the actions menu (⋯), and then select **Deregister Agent** and confirm deregistration.
    - Open the agent, and then click **Deregister Agent** and confirm deregistration.