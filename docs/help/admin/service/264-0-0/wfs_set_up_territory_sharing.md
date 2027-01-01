---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed633af2b4861acd14870fbde6f8c77222608c885f83114e2e74a814ec6d1f74
title: Set Up Territory Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_set_up_territory_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_set_up_territory_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e2183b415f4c12d3d014e8aac1de44d555d7be9e513243f279e419077a3c400
description: Share scheduling records with every user who works in the same service territory through public groups that Workforce Scheduling manages for you.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Set Up Territory Sharing

Share scheduling records with every user who works in the same service territory through public groups that Workforce Scheduling manages for you.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9831e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9831e64 ">To set up territory sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9831e64 ">Workforce Scheduling Admin</td>

          </tr>
        </tbody>
      </table>

Territory sharing serves the people who see a whole territory's work, not only their own—dispatchers, supervisors, and anyone covering for someone else.

Workforce Scheduling creates and maintains a public group for each territory, so you don't build sharing rules manually, and you don't update them when someone joins or leaves a territory.

1. From Setup, in the Quick Find box, enter Workforce Scheduling, and then select **Sharing**.
2. Click the **Territory Management Sharing** tab and enable **Territory Sharing**.
3. Under What to Share, select the objects to share with users. For example, service appointments and service resources.
4. Click **Save Changes**.