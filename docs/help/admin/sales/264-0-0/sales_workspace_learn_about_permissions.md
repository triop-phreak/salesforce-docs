---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17780ded4b7a7c1bafa26561bc3f2c8f53094355e6683a970b22eb7a32be2dc2
title: Learn About Sales Workspace Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_workspace_learn_about_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_workspace_learn_about_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70a6a0f09e65e09c23ed74f05123f78f40b8d39cfa90420be749337a9070eb0b
description: Understand the permissions you need to set up Sales Workspace and the permissions your sales users need to access it.
products:
  - Sales Cloud
release: "264"
---
# Learn About Sales Workspace Permissions

Understand the permissions you need to set up Sales Workspace and the permissions your sales users need to access it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Sales</strong> editions with the Sales Foundation add-on.</td></tr></tbody></table>

## Admin Permissions

Make sure that you have these permission sets assigned to you.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d33125e70">Permission Set</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d33125e73">Use</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d33125e70 ">Customize Application</td>

            <td data-label="Use" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d33125e73 ">Modify application settings.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d33125e70 ">Data Cloud Architect</td>

            <td data-label="Use" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d33125e73 ">Manage data governance.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d33125e70 ">Tableau Next Admin</td>

            <td data-label="Use" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d33125e73 ">
              <p>Access the Tableau Next Administration page and enable Tableau Next in your
                org.</p>
              <div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This permission set is assigned to you when you turn on Sales
                      Workspace.</div>
                  </div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d33125e70 ">View Setup</td>

            <td data-label="Use" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d33125e73 ">View setup pages in Salesforce.</td>

          </tr>
        </tbody>
      </table>

## Seller Permission Set Group

The Sales Workspace permission set group includes these permissions sets.

 
| Permission Set | Use |
| --- | --- |
| Data Cloud User | Gives sales users view access to Data Cloud. |
| Pipeline Inspection User | Allows sales users to access Pipeline Inspection. |
| Sales Workspace User | Access sales metrics, recommended actions, and agent activity in Sales Workspace. |
| Tableau Next Limited Consumer | Provides user read-only access to freemium Tableau Next Intel Apps. |