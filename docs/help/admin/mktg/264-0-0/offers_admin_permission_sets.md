---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d628daa9da8544f764448a1957c041212f16f153a4b6aeb44990b32dfd7066f4
title: Assign Permissions to System Administrators for Offer Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/offers_admin_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.offers_admin_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5704267f969e27ea80bb4a64e83219c5dbb3f07cc8ed33e2034333a19ccdf16
description: Assign administrators the permission sets that they require to use Data Cloud segments and manage offer lifecycle.
products:
  - Marketing
release: "264"
---
# Assign Permissions to System Administrators for Offer Management

Assign administrators the permission sets that they require to use Data Cloud segments and manage offer lifecycle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d17037e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17037e69 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17037e69 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

Required Permission Sets for Admins   
| Name | Usage | Business Requirement |
| --- | --- | --- |
| Data Cloud Architect | Provides access to manage Data Cloud objects and segments used for offer targeting. | Create segments from demographic and behavioral data to target high-intent groups. |
| Offer Designer | Provides access to create, edit, and manage offers and offer treatments. | Set up the core offer structure and oversee record access for the team. |