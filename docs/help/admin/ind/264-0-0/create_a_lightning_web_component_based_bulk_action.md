---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c82495d6e3d56c4f52e89476ad99625056970bf15d062769ad33b71d5bf030b6
title: Create a Lightning Web Component-Based Bulk Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_a_lightning_web_component_based_bulk_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_a_lightning_web_component_based_bulk_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e40eeba8e6d5ae8d800a187aa4d2f2abb43205578298835ca5a2e076bbe5fdf
description: To perform actions on multiple prospects in the Actionable List Members component, create a Lightning web component (LWC)-based bulk action.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Lightning Web Component-Based Bulk Action

To perform actions on multiple prospects in the Actionable List Members component, create a Lightning web component (LWC)-based bulk action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Starter</strong>, and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.actionable_list_members_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users access Actionable List Members in their Salesforce org through supported editions, add-ons, and permissions.">required add-ons</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6602e72">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6602e72 ">To create a LWC-based bulk action:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6602e72 ">Actionable Segmentation permission set</td>

          </tr>
        </tbody>
      </table>

To create an LWC-based action, see [Modal](https://developer.salesforce.com/docs/component-library/bundle/lightning-modal/documentation). To pass the actionable list ID and the actionable list member IDs or reference record IDs of the selected prospects to the bulk action, use @api to create the custom properties almRecordIds and referenceRecordIds in the JavaScript file.