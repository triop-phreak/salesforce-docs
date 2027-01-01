---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0b2b153a0a54764de9235d06d2431ce3be42dfe14993194e67844430d83abeb
title: Depot Repair Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_depotrepair_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_depotrepair_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eeffbbbb50cea1aae2053375ee84f6c4ae99ba5ed2674b3eb3c53594d2e76883
description: Salesforce admins and depot managers require permissions to create and manage depot repair work order requests.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Depot Repair Permissions

Salesforce admins and depot managers require permissions to create and manage depot repair work order requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Energy and Utilities Cloud, Manufacturing Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

Here are the permission sets that each persona must have to set up and use Depot Repair.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39050e65">Persona</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39050e68">Permission Set</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d39050e65 ">Admin</td>

          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d39050e68 "><a name="aslm_depotrepair_permission_sets__ul_qgb_4mf_ffc"><!-- --></a>
            <ul id="aslm_depotrepair_permission_sets__ul_qgb_4mf_ffc">
              <li>Service Part Return Management</li>

              <li>Stage Management Design User</li>

              <li>Manage Users</li>

              <li>Manage Profiles and Permission Sets</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d39050e65 ">Depot Manager</td>

          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d39050e68 "><a name="aslm_depotrepair_permission_sets__ul_rgb_4mf_ffc"><!-- --></a>
            <ul id="aslm_depotrepair_permission_sets__ul_rgb_4mf_ffc">
              <li>Service Part Return Management</li>

              <li>Context Service Runtime</li>

              <li>Stage Management User</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)

Note

An admin needs the Context Service Admin permission if they intend to make changes to the context service.