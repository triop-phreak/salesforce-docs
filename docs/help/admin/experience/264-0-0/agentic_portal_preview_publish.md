---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9742a52a00e0bb076f452201a4a7a543731f3398fc93d49ba1bd6fe6f70bb47a
title: Preview and Publish
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/agentic_portal_preview_publish.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.agentic_portal_preview_publish.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8943269d3f8e587c057b42cc1014697e59a0c1c2aec6db8c3a1deca98b93c22
description: Check how your Agentic Portal looks, and then publish it so customers can use it.
products:
  - Experiences
release: "264"
---
# Preview and Publish

Check how your Agentic Portal looks, and then publish it so customers can use it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Aura and LWR Experience Cloud Sites</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Chat with the Einstein for Service, Einstein Platform, Community, Community Plus, or Agentforce for Service add-on</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Access to some standard agent actions requires additional add-on licenses.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14172e70">User Permissions Needed</th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14172e76">Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14172e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d14172e70 d14172e76 ">Publish the portal and create the site, Enhanced Chat channel, and orchestrator</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14172e70 d14172e79 ">Manage Experience Cloud Sites AND Manage Messaging</td>

          </tr>
        </tbody>
      </table>

The preview is on the Review and Publish step, next to the sidebar. It's a visual check only. You need an agent selected to publish. When you publish, the wizard creates the records that the portal needs.

1. Check the preview.
    
    To switch between a desktop and a mobile view, use the toggles at the top right.
2. Click Publish, and in the "Ready to publish your portal?" dialog, click Publish. To make more changes first, click **Keep Editing**.
3. When the "Your site is live!" screen appears, click **Go to Builder** to customize the portal. To see the live portal, click **Check on your website**.

The wizard shows build progress, and then creates the Experience Cloud site, the Enhanced Chat channel, and the orchestrator. It creates the agent earlier only if you chose to create a new one.