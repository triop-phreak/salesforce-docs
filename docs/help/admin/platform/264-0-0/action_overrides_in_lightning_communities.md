---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e058bfeed120df82f3a9405cef89f93fe5198dfadf53155fa45f187f5658e8b3
title: Action Overrides in Aura Experience Builder Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/action_overrides_in_lightning_communities.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.action_overrides_in_lightning_communities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99af1788d6f89784615bb299325e0134ab599600d2074851fe8c682c93e458f6
description: Personalize your site users’ experience in Aura Experience Builder sites by adding a custom Lightning component to replace standard forms when users click the New or Edit button. Use action overrides when your site and portal users require a more customized user experience than the Salesforce standard page provides.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Action Overrides in Aura Experience Builder Sites

Personalize your site users’ experience in Aura Experience Builder sites by adding a custom Lightning component to replace standard forms when users click the New or Edit button. Use action overrides when your site and portal users require a more customized user experience than the Salesforce standard page provides.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d181665e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d181665e81 ">To override standard buttons:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d181665e81 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

To override actions in an Aura Experience Builder site:

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. Next to the site that you want to override, click **Workspaces**.
3. Click **Administration**.
4. In the Preferences section, under Experience Management, select **Override standard actions with the Lightning component**.
    
    The action that you choose in Lightning Experience is the same action that you use to override actions in Experience Builder sites.
5. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Action overrides aren’t available in Visualforce sites or Lightning Web Runtime (LWR) sites.