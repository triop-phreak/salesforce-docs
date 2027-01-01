---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 384c5ea608a890b2904eb92b542fd1d447ae59b1728203ebc8d683e287c52cf8
title: Create a Button Set in Salesforce Maps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_setup_button_set_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_button_set_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9374c618cfe4ab05ad13f962adfdd0d5bbb1a1e789d3b0e94b26d94217741e06
description: A button set controls which actions users can perform in Salesforce Maps. Create a set, and then assign it to a permission group.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Create a Button Set in Salesforce Maps

A button set controls which actions users can perform in Salesforce Maps. Create a set, and then assign it to a permission group.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong> and <strong>Salesforce Classic</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d13370e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13370e74 ">To configure Maps features:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13370e74 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. From Setup, open **Installed Packages**, find Salesforce Maps, and then click **Configure**.
2. Select **Settings > Button Sets**.
3. Create a button set, or edit an existing one.
4. Add the buttons that you want to use. To remove a button, drag it to Available Buttons.
5. Assign the button set to a permission group by selecting **Permission Groups**.