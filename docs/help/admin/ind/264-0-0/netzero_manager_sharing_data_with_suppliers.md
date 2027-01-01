---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d1110d4230f1bd33cc052e95950f711306699e19a9986381edc9c968d0b2ef6
title: Sharing Data With Suppliers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_sharing_data_with_suppliers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_sharing_data_with_suppliers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab6970681bba5075960a94737ed7d79ab2465a63b42456b7c6d5116d0944613e
description: Share supplier product data and product emissions factor data with suppliers in an Experience Cloud site by using sharing sets and a sharing rule category.
products:
  - Net Zero
release: "264"
---
# Sharing Data With Suppliers

Share supplier product data and product emissions factor data with suppliers in an Experience Cloud site by using sharing sets and a sharing rule category.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12765e70">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12765e70 "> To manage partner users:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12765e70 ">Manage External Users</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12765e70 ">To set field-level security:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12765e70 ">
            <p>Manage Profiles and Permission Sets</p>
            <p>And</p>
            <p style="margin-bottom:0;">Customize Application</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12765e70 ">To set sharing rules:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12765e70 ">Manage Sharing</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note To ensure that the Supplier Product and Product Emissions Factor objects are accessible in Experience Cloud, the Experience Cloud user account and the supplier account credentials in the objects must be the same.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_tip.png)

Tip Organization-wide defaults and field-level security control data access for suppliers in Experience Cloud sites. Set the Default External Access setting to **Private** for the Supplier Product and Product Emissions Factor objects you want to expose to supplier users in your site.

After you buy licenses for your organization, the following groups and sharing rule category are created:

 
| GROUP OR CATEGORY | DESCRIPTION |
| --- | --- |
| All Partner Portal Users group | Contains all partner users in your organization |
| All Internal Users group | Contains all Salesforce users in your organization |
| Roles and Internal Subordinates sharing rule category | Allows you to create sharing rules in which you can choose specific Salesforce users in your organization by role, including users in roles below the selected role. Partner roles are excluded. |

Use these groups and the sharing rule category to easily create sharing sets that grant all Experience Cloud site, portal, or Salesforce users access to specific data. For more information about sharing sets, see [Creating a Sharing Set](https://help.salesforce.com/s/articleView?id=platform.networks_setting_light_users.htm&language=en_US).

For more information about sharing information and collaborating with suppliers, see [Experience Cloud](https://help.salesforce.com/s/articleView?id=experience.networks_overview.htm&language=en_US).