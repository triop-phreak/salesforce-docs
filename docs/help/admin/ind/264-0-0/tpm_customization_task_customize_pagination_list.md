---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3521a508218d5efa64b073d98176871f521963d811bd27772f18bc27eb7c7102
title: Customize the Number of Products in the Product Grid
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_customization_task_customize_pagination_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_customization_task_customize_pagination_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6deb32f8b31542272d19455bf17569f2c1b838d90b8075f153cf1cd9742befb9
description: Add a custom setting to change the page-size options available in the Records per page list on the Assortment page's Products grid.
products:
  - Consumer Goods
release: "264"
---
# Customize the Number of Products in the Product Grid

Add a custom setting to change the page-size options available in the Records per page list on the Assortment page's Products grid.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67252e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67252e69 ">To customize the number of products that appear in the Assortment page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67252e69 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

The number of products that appear in the Products grid for an assortment depends on the value you select in the Records per page list. The default value is 25.

You can customize the values that appear in the list.

1. From Setup, in the Quick Find box, enter Custom Settings.
2. Click **System Setting**.
3. Click **Manage**
4. Click **New**.
5. Enter CreateMultipleProdAssortProd\_PageSize as the name.
6. If necessary, add a brief description.
7. Enter the values by using a comma separator to appear in the drop-down list.
    
    For example, enter 10,25,50,75.