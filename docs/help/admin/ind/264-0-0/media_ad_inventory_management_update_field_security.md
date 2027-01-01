---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e732fd8fcf2a187872b89c69ade6903c0ae5495040433154d162f07b429d009b
title: Set Field-Level Security for Profiles (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_inventory_management_update_field_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_inventory_management_update_field_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 102611b285be64092b227198a1c19f31d4dcd805527a7514bd968c3449f7a014
description: Configure the field-level security on the Ad Space, Ad Space Capacity, and the Ad Space Capacity Allocation objects for user profiles on managed packages. For the platform users, this configuration is done automatically.
products:
  - Media
release: "264"
---
# Set Field-Level Security for Profiles (Managed Package)

Configure the field-level security on the Ad Space, Ad Space Capacity, and the Ad Space Capacity Allocation objects for user profiles on managed packages. For the platform users, this configuration is done automatically.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Growth or Media Cloud- Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d99306e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99306e62 ">To set field-level security:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99306e62 ">
              <p>Manage Profiles and Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Profiles, and then select it.
2. Select a profile, and then click **View** that corresponds to the Ad Space object.
3. In the Ad Space Field-Level Security page, click **Edit** and provide edit access to all the fields.
4. Save your changes.
5. Similarly, edit the security settings of the Ad Space Capacity, and the Ad Space Capacity Allocation object fields.