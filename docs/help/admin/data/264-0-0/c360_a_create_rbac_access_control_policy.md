---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43b8ed79d92b063446b39f46fa932e43140ed654169be7b7d06ead43631a0469
title: Create a Role-Based Access Control Policy in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_rbac_access_control_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_rbac_access_control_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4689a1280d1948aab6685ed4e2a767f2ce89c84cc94996de7d025c1d6856ae54
description: Manage object permissions for users asigned to a data space.
products:
  - Data 360
release: "264"
---
# Create a Role-Based Access Control Policy in Data 360

Manage object permissions for users asigned to a data space.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d176932e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d176932e71 ">To manage objects and field permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d176932e71 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find Box, enter Permission Sets, and then select **Permission Sets**.
2. Select a permission set.
3. Select **Data Space Management**.
4. Select a data space.
5. To manage access to the objects and fields in that data space, select **Manage Objects and Fields Access**.
6. Select the objects that the users can access with this permission set.
7. Click **Save**.